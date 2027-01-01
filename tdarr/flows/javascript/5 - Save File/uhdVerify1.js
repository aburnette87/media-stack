/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: UHD - Verify copied video before any Save File writes
 * Node ID: uhdVerify1
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

// No copied UHD result can reach review, the marker or staging without verification.
module.exports = async (args) => {
  const fs = require('fs');
  const fsp = fs.promises;
  const path = require('path');
  const { createHash } = require('crypto');
  const child = require('child_process');
  const exec = require('util').promisify(child.execFile);
  const user = (args.variables.user = args.variables.user || {});
  const lib = args.userVariables?.library || {};
  const probe = String(lib.tdarr_ffprobe_path || 'ffprobe');
  const source = String(args.originalLibraryFile?._id || '');
  const candidate = String(args.inputFileObj?._id || '');
  const result = (n) => ({
    outputFileObj: args.inputFileObj,
    outputNumber: n,
    variables: args.variables,
  });
  if (!source.startsWith('/sanitized/tdarr/media/movies/uhd/'))
    return result(1);
  const check = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const fingerprint = (stat) =>
    [stat.dev, stat.ino, stat.size, stat.mtimeMs, stat.ctimeMs].join(':');

  const probeVideo = async (file) => {
    const options = { timeout: 120000, maxBuffer: 4 * 1024 * 1024 };
    const { stdout } = await exec(
      probe,
      [
        '-v',
        'error',
        '-show_streams',
        '-show_data',
        '-show_data_hash',
        'sha256',
        '-of',
        'json',
        file,
      ],
      options,
    );
    const videos = JSON.parse(stdout).streams.filter(
      (s) => s.codec_type === 'video' && !s.disposition?.attached_pic,
    );
    check(
      videos.length === 1 &&
        videos[0].codec_name === 'hevc' &&
        videos[0].extradata_hash,
      'Expected one HEVC program stream with codec parameters',
    );
    return videos[0];
  };

  const readCodecPrivate = (video) => {
    const chunks = [];
    let offset = 0;
    for (const line of String(video.extradata || '')
      .trim()
      .split('\n')) {
      const match =
        /^([a-f0-9]+):\s+((?:[a-f0-9]{2,4} )*[a-f0-9]{2,4})(?:\s{2,}|$)/i.exec(
          line,
        );
      check(
        match && Number.parseInt(match[1], 16) === offset,
        'Unexpected HEVC codec-private hex dump',
      );
      const bytes = Buffer.from(match[2].replace(/ /g, ''), 'hex');
      chunks.push(bytes);
      offset += bytes.length;
    }
    const data = Buffer.concat(chunks);
    const hash = 'SHA256:' + createHash('sha256').update(data).digest('hex');
    check(
      data.length === video.extradata_size &&
        video.extradata_hash.toLowerCase() === hash.toLowerCase(),
      'HEVC codec-private dump does not match the probe hash',
    );
    return data;
  };

  const verifyCodecPrivate = (before, after) => {
    if (before.extradata_hash === after.extradata_hash) return;
    check(
      /\.mkv$/i.test(source) && /\.mkv$/i.test(candidate),
      'Copied HEVC codec data differs',
    );
    const original = readCodecPrivate(before);
    const output = readCodecPrivate(after);
    check(
      original.length >= 23 &&
        original[0] === 1 &&
        original.length === output.length,
      'Expected matching HEVC configuration record sizes',
    );
    let offset = 23;
    for (let array = 0; array < original[22]; array++) {
      check(offset + 3 <= original.length, 'Truncated HEVC parameter array');
      const type = original[offset] & 63;
      const incomplete = original[offset] & 127;
      // Matroska remuxing can clear array_completeness. Keep every NAL byte and all other flags.
      if ([32, 33, 34, 39, 40].includes(type) && output[offset] === incomplete)
        original[offset] = incomplete;
      const count = original.readUInt16BE(offset + 1);
      offset += 3;
      for (let nal = 0; nal < count; nal++) {
        check(offset + 2 <= original.length, 'Truncated HEVC NAL size');
        const size = original.readUInt16BE(offset);
        check(
          size >= 2 && offset + 2 + size <= original.length,
          'Invalid HEVC configuration NAL size',
        );
        offset += 2 + size;
      }
    }
    check(
      offset === original.length && original.equals(output),
      'Copied HEVC codec data differs beyond array completeness flags',
    );
  };

  const packetSnapshot = async (file, streamIndex, size, label) => {
    // The packet walk reads the whole file, including interleaved tracks.
    const timeout = Math.min(
      2 * 60 * 60 * 1000,
      Math.max(
        15 * 60 * 1000,
        120000 + Math.ceil(size / (16 * 1024 * 1024)) * 1000,
      ),
    );
    const content = createHash('sha256');
    const timing = createHash('sha256');
    let start;
    let count = 0;
    const process = child.spawn(
      probe,
      [
        '-v',
        'error',
        '-select_streams',
        String(streamIndex),
        '-show_packets',
        '-show_entries',
        'packet=pts_time,duration_time,data_hash:packet_side_data=',
        '-show_data_hash',
        'sha256',
        '-of',
        'compact',
        file,
      ],
      { stdio: ['ignore', 'pipe', 'ignore'], timeout, killSignal: 'SIGKILL' },
    );
    const done = new Promise((resolve) => {
      process.once('error', (error) => resolve(error.code || 'spawn error'));
      process.once('close', (code, signal) => resolve(signal || code));
    });
    try {
      for await (const line of require('readline').createInterface({
        input: process.stdout,
        crlfDelay: Infinity,
      })) {
        if (!line) continue;
        const parts = line.split('|');
        check(
          parts.shift() === 'packet',
          'Unexpected video packet probe output',
        );
        const data = Object.fromEntries(parts.map((part) => part.split('=')));
        const pts = Number(data.pts_time);
        const duration = Number(data.duration_time);
        check(
          Number.isFinite(pts) &&
            Number.isFinite(duration) &&
            /^SHA256:[a-f0-9]{64}$/i.test(data.data_hash || ''),
          'Missing video packet timestamp, duration or hash',
        );
        if (start === undefined) start = pts;
        content.update(data.data_hash);
        timing.update(
          [
            Math.round((pts - start) * 1000000),
            Math.round(duration * 1000000),
          ].join(':') + '\n',
        );
        count++;
      }
      const status = await done;
      check(
        status !== 'SIGKILL',
        label +
          ' video packet probe killed (deadline ' +
          timeout / 1000 +
          ' seconds)',
      );
      check(
        status === 0,
        label + ' video packet probe failed (' + status + ')',
      );
      check(count > 0, label + ' video packet probe returned no packets');
    } finally {
      if (process.exitCode === null) process.kill();
    }
    return {
      count,
      content: content.digest('hex'),
      timing: timing.digest('hex'),
    };
  };

  try {
    const policy = user.uhd_video_policy;
    check(
      policy?.source === source && ['copy', 'encode'].includes(policy.mode),
      'Missing UHD video decision',
    );
    const sourceStat = await fsp.lstat(source);
    check(
      fingerprint(sourceStat) === policy.fingerprint,
      'Original changed after classification',
    );
    if (policy.mode === 'encode') return result(1);
    const before = await fsp.lstat(candidate);
    const real = await fsp.realpath(candidate);
    check(
      path.isAbsolute(candidate) &&
        real === candidate &&
        before.isFile() &&
        before.nlink === 1 &&
        before.size > 0 &&
        /\.mkv$/i.test(candidate) &&
        !real.startsWith('/sanitized/tdarr/media/movies/'),
      'Expected an independent MKV copy outside the movie source tree',
    );
    const originalVideo = await probeVideo(source);
    const copiedVideo = await probeVideo(candidate);
    const fields = [
      'width',
      'height',
      'sample_aspect_ratio',
      'pix_fmt',
      'field_order',
      'color_range',
      'color_space',
      'color_transfer',
      'color_primaries',
      'chroma_location',
      'r_frame_rate',
      'side_data_list',
    ];
    const changed = fields.filter(
      (key) =>
        JSON.stringify(originalVideo[key]) !== JSON.stringify(copiedVideo[key]),
    );
    check(
      changed.length === 0,
      'Copied video stream parameters differ: ' + changed.join(', '),
    );
    verifyCodecPrivate(originalVideo, copiedVideo);
    const original = await packetSnapshot(
      source,
      originalVideo.index,
      sourceStat.size,
      'Source',
    );
    const output = await packetSnapshot(
      candidate,
      copiedVideo.index,
      before.size,
      'Working file',
    );
    check(original.count === output.count, 'Copied video packet count differs');
    check(
      original.content === output.content,
      'Copied video packet bytes differ',
    );
    check(
      original.timing === output.timing,
      'Copied video relative timestamps or packet durations differ',
    );
    const hash = createHash('sha256');
    for await (const chunk of fs.createReadStream(candidate))
      hash.update(chunk);
    check(
      fingerprint(await fsp.lstat(candidate)) === fingerprint(before) &&
        fingerprint(await fsp.lstat(source)) === policy.fingerprint,
      'File changed during video verification',
    );
    user.uhd_verified_copy = {
      source,
      fingerprint: policy.fingerprint,
      sha256: hash.digest('hex'),
    };
    args.jobLog(
      '[UHD] Verified ' +
        output.count +
        ' copied video packets, relative timing and stream parameters.',
    );
    return result(1);
  } catch (error) {
    args.jobLog(
      '[UHD] HOLD: ' + (error.cmd ? 'ffprobe failed' : error.message),
    );
    return result(2);
  }
};

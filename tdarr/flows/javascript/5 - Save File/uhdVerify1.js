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

  const snapshot = async (file) => {
    const options = { timeout: 120000, maxBuffer: 4 * 1024 * 1024 };
    const { stdout } = await exec(
      probe,
      [
        '-v',
        'error',
        '-show_streams',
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
    const video = videos[0];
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
      'extradata_hash',
    ];
    const metadata = JSON.stringify(fields.map((key) => video[key]));
    const packets = createHash('sha256');
    let start;
    let count = 0;
    const process = child.spawn(
      probe,
      [
        '-v',
        'error',
        '-select_streams',
        String(video.index),
        '-show_packets',
        '-show_entries',
        'packet=pts_time,duration_time,data_hash:packet_side_data=',
        '-show_data_hash',
        'sha256',
        '-of',
        'compact',
        file,
      ],
      { stdio: ['ignore', 'pipe', 'ignore'], timeout: 900000 },
    );
    const done = new Promise((resolve) => {
      process.once('error', () => resolve(false));
      process.once('close', (code) => resolve(code === 0));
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
        packets.update(
          [
            Math.round((pts - start) * 1000000),
            Math.round(duration * 1000000),
            data.data_hash,
          ].join(':') + '\n',
        );
        count++;
      }
      check((await done) && count > 0, 'Video packet probe failed');
    } finally {
      if (process.exitCode === null) process.kill();
    }
    return { metadata, count, digest: packets.digest('hex') };
  };

  try {
    const policy = user.uhd_video_policy;
    check(
      policy?.source === source && ['copy', 'encode'].includes(policy.mode),
      'Missing UHD video decision',
    );
    check(
      fingerprint(await fsp.lstat(source)) === policy.fingerprint,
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
    const original = await snapshot(source);
    const output = await snapshot(candidate);
    check(
      JSON.stringify(original) === JSON.stringify(output),
      'Copied video parameters, packets or relative timing differ from the original',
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

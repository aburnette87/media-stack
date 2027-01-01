/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 1 - Input
 * Node: UHD - Classify program video before Prep
 * Node ID: uhdProbe01
 * Source: tdarr/flows/baseline/1 - Input.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

// Identify UHD before Prep, independent of the container extension.
module.exports = async (args) => {
  const fs = require('fs').promises;
  const path = require('path');
  const exec = require('util').promisify(require('child_process').execFile);
  const user = (args.variables.user = args.variables.user || {});
  const lib = args.userVariables?.library || {};
  const original = args.originalLibraryFile || args.inputFileObj;
  const source = String(original?._id || '');
  const result = (n) => ({
    outputFileObj: args.inputFileObj,
    outputNumber: n,
    variables: args.variables,
  });
  const uhdRoot = '/sanitized/tdarr/media/movies/uhd/';
  if (!source.startsWith(uhdRoot)) return result(1);
  const check = (condition, message) => {
    if (!condition) throw new Error(message);
  };
  const identity = (stat) =>
    [stat.dev, stat.ino, stat.size, stat.mtimeMs, stat.ctimeMs].join(':');
  let tool = 'source inspection';
  let timeout = 120000;
  try {
    check(
      path.normalize(source) === source &&
        (await fs.realpath(source)) === source,
      'UHD source must resolve directly inside the library',
    );
    const before = await fs.lstat(source);
    check(before.isFile() && before.size > 0, 'Expected a regular UHD source');
    const fingerprint = identity(before);
    if (user.uhd_video_policy) {
      check(
        user.uhd_video_policy.source === source &&
          user.uhd_video_policy.fingerprint === fingerprint,
        'UHD source changed during this job',
      );
      check(
        user.uhd_video_policy.mode !== 'copy',
        'UHD video-copy Prep failed; stop before the fallback remux ladder',
      );
      return result(1);
    }

    tool = 'ffprobe';
    const { stdout } = await exec(
      String(lib.tdarr_ffprobe_path || 'ffprobe'),
      ['-v', 'error', '-show_streams', '-of', 'json', source],
      { timeout, maxBuffer: 4 * 1024 * 1024 },
    );
    const videos = JSON.parse(stdout).streams.filter(
      (s) => s.codec_type === 'video' && !s.disposition?.attached_pic,
    );
    check(videos.length === 1, 'Expected exactly one program video stream');
    const video = videos[0];
    check(
      video.width >= 3800 || video.height >= 2100,
      'Expected UHD program video',
    );
    check(
      ['hevc', 'h264'].includes(video.codec_name),
      'Unsupported UHD video codec',
    );
    const sideData = (video.side_data_list || []).map((s) =>
      String(s.side_data_type || ''),
    );
    const streamHdr10Plus = 'HDR Dynamic Metadata SMPTE2094-40 (HDR10+)';
    check(
      !sideData.some(
        (type) =>
          type !== streamHdr10Plus &&
          /dovi|dolby|dynamic hdr|hdr dynamic|hdr10\+/i.test(type),
      ) && !/^(dvhe|dvh1|dvav|dva1)$/i.test(video.codec_tag_string || ''),
      'Dolby Vision or unsupported dynamic HDR requires review',
    );

    // Examine metadata NAL units throughout the file without decoding the picture.
    // Allow standard GA94 captions and recognized HDR10+ only.
    tool = 'ffmpeg metadata inspection';
    const hevc = video.codec_name === 'hevc';
    const format = hevc ? 'hevc' : 'h264';
    const filter =
      format +
      '_mp4toannexb,filter_units=pass_types=' +
      (hevc ? '39-40|62-63' : '6|25');
    // Allow time to read large sources from shared storage at 16 MiB/s.
    timeout = Math.min(
      2 * 60 * 60 * 1000,
      Math.max(
        15 * 60 * 1000,
        120000 + Math.ceil(before.size / (16 * 1024 * 1024)) * 1000,
      ),
    );
    const metadata = (
      await exec(
        String(args.ffmpegPath || 'ffmpeg'),
        [
          '-v',
          'error',
          '-xerror',
          '-nostdin',
          '-i',
          source,
          '-map',
          '0:' + video.index,
          '-c:v',
          'copy',
          '-bsf:v',
          filter,
          '-f',
          format,
          'pipe:1',
        ],
        {
          encoding: 'buffer',
          timeout,
          killSignal: 'SIGKILL',
          maxBuffer: 32 * 1024 * 1024,
        },
      )
    ).stdout;
    const annexB = metadata.toString('latin1').split(/\x00\x00(?:\x00)?\x01/);
    check(
      annexB[0] === '' && (!metadata.length || annexB.length > 1),
      'Expected Annex B video metadata',
    );
    let mastering = (video.side_data_list || []).some(
      (s) => s.side_data_type === 'Mastering display metadata',
    );
    let hdrMetadata =
      mastering ||
      (video.side_data_list || []).some(
        (s) => s.side_data_type === 'Content light level metadata',
      );
    // CTA-861 HDR10+: country B5, provider 003C, oriented code 0001, application 4, version 1.
    const hdr10PlusHeader = '\xb5\x00\x3c\x00\x01\x04\x01';
    let hdr10Plus = false;
    for (const nal of annexB.slice(1)) {
      const headerSize = hevc ? 2 : 1;
      check(nal.length > headerSize, 'Malformed video metadata NAL unit');
      const type = hevc
        ? (nal.charCodeAt(0) >> 1) & 63
        : nal.charCodeAt(0) & 31;
      check(
        hevc
          ? (type === 39 || type === 40) &&
              !(nal.charCodeAt(0) & 1) &&
              !(nal.charCodeAt(1) & 248)
          : type === 6,
        'Dolby Vision or layered video requires review',
      );
      const rbsp = nal.slice(headerSize).replace(/\x00\x00\x03/g, '\x00\x00');
      let offset = 0;
      const lengthValue = () => {
        let value = 0;
        while (rbsp.charCodeAt(offset) === 255) {
          value += 255;
          offset++;
        }
        check(offset < rbsp.length, 'Malformed video metadata payload length');
        return value + rbsp.charCodeAt(offset++);
      };
      while (offset < rbsp.length && !/^\x80\x00*$/.test(rbsp.slice(offset))) {
        const payloadType = lengthValue();
        const size = lengthValue();
        check(offset + size <= rbsp.length, 'Truncated video metadata payload');
        const payload = rbsp.slice(offset, offset + size);
        offset += size;
        if (payloadType === 4 && !payload.startsWith('\xb5\x00\x31GA94\x03')) {
          const header = Buffer.from(payload.slice(0, 7), 'latin1').toString(
            'hex',
          );
          check(
            hevc && payload.startsWith(hdr10PlusHeader),
            'Unsupported ITU-T T.35 header: ' + header,
          );
          check(
            payload.length >= 22 && payload.charCodeAt(7) >> 6 > 0,
            'Truncated or invalid HDR10+ payload',
          );
          hdr10Plus = true;
        }
        check(
          payloadType !== 147,
          'Alternative transfer signaling requires review',
        );
        if (payloadType === 137) mastering = true;
        if (payloadType === 137 || payloadType === 144) hdrMetadata = true;
      }
    }

    const hdr10 =
      hevc &&
      video.color_transfer === 'smpte2084' &&
      video.color_primaries === 'bt2020' &&
      video.color_space === 'bt2020nc' &&
      video.pix_fmt === 'yuv420p10le' &&
      mastering;
    check(
      !sideData.includes(streamHdr10Plus) || hdr10Plus,
      'Expected in-band HDR10+ payload',
    );
    check(!hdr10Plus || hdr10, 'HDR10+ requires a supported HDR10 base layer');
    const sdr =
      !hdrMetadata &&
      ['bt709', 'smpte170m', 'bt470bg', 'iec61966-2-1'].includes(
        video.color_transfer,
      ) &&
      ['bt709', 'smpte170m', 'bt470bg'].includes(video.color_primaries) &&
      ['bt709', 'smpte170m', 'bt470bg'].includes(video.color_space) &&
      ['yuv420p', 'yuv420p10le'].includes(video.pix_fmt);
    check(hdr10 || sdr, 'Unknown or unsupported UHD color signaling');
    check(
      identity(await fs.lstat(source)) === fingerprint,
      'UHD source changed during classification',
    );
    const mode = hevc ? 'copy' : 'encode';
    user.uhd_video_policy = {
      source,
      fingerprint,
      mode,
      classification: hdr10Plus ? 'HDR10+' : hdr10 ? 'HDR10' : 'SDR',
    };
    user.uhd_video_copy = String(mode === 'copy');
    args.jobLog(
      '[UHD] ' +
        user.uhd_video_policy.classification +
        ' ' +
        video.codec_name +
        ': ' +
        mode,
    );
    return result(1);
  } catch (error) {
    const reason =
      error.killed && error.signal
        ? tool + ' timed out after ' + timeout / 1000 + ' seconds'
        : error.cmd
          ? tool +
            ' failed (' +
            (error.code ?? error.signal ?? 'unknown error') +
            ')'
          : error.message;
    args.jobLog('[UHD] HOLD: ' + reason);
    return result(2);
  }
};

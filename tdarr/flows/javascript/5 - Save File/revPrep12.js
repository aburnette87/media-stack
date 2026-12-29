/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - Prepare content approval
 * Node ID: revPrep12
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Save File - Prepare content approval
 */

module.exports = async (args) => {
  const fs = require('fs');
  const fsp = fs.promises;
  const path = require('path').posix;
  const hash = (p) =>
    new Promise((resolve, reject) => {
      const h = require('crypto').createHash('sha256');
      const s = fs.createReadStream(p);
      s.on('error', reject);
      s.on('data', (b) => h.update(b));
      s.on('end', () => resolve(h.digest('hex')));
    });
  const check = (ok, msg) => {
    if (!ok) throw new Error(msg);
  };
  args.variables = args.variables || {};
  const u = (args.variables.user = args.variables.user || {});
  const flags = () =>
    Object.fromEntries(
      [
        'audio_review',
        'error_duration',
        'error_too_small',
        'low_bitrate_skip',
        'force_timescale',
      ].map((k) => [k, String(u[k]).toLowerCase() === 'true']),
    );
  const result = (n, file = args.inputFileObj) => ({
    outputFileObj: file,
    outputNumber: n,
    variables: args.variables,
  });

  const source = String((args.originalLibraryFile || {})._id || '');
  if (!source.startsWith('/sanitized/tdarr/media/movies/')) return result(2);
  const reviewed = args.inputFileObj._id;
  check(
    reviewed.startsWith('/sanitized/tdarr/media/transcoded_review/movies/') &&
      path.normalize(reviewed) === reviewed,
    'Unexpected review path',
  );
  check(
    args.variables.healthCheck === 'Success',
    'Successful health check required before content review',
  );
  const capture = async (args) => {
    const fs = require('fs').promises;
    args.variables = args.variables || {};
    const user = (args.variables.user = args.variables.user || {});
    const source = String((args.originalLibraryFile || {})._id || '');
    if (!source.startsWith('/sanitized/tdarr/media/movies/'))
      return {
        outputFileObj: args.inputFileObj,
        outputNumber: 1,
        variables: args.variables,
      };
    const videoOf = (f) => {
      const streams = ((f || {}).ffProbeData || {}).streams || [];
      const video = streams.filter(
        (s) =>
          s.codec_type === 'video' &&
          !Number((s.disposition || {}).attached_pic),
      );
      // Some cover images are exposed as MJPEG video without attached_pic.
      const motionVideo = video.filter((s) => s.codec_name !== 'mjpeg');
      const program = motionVideo.length ? motionVideo : video;
      if (program.length !== 1)
        throw new Error(
          'Import context requires exactly one program video stream',
        );
      const [stream] = program;
      return {
        codec: stream.codec_name,
        width: Number(stream.width),
        height: Number(stream.height),
      };
    };
    // Use audio stream tags, not the movie original language, to describe the output.
    const languageIds = {
      eng: 1,
      en: 1,
      fra: 2,
      fre: 2,
      fr: 2,
      spa: 3,
      es: 3,
      deu: 4,
      ger: 4,
      de: 4,
      ita: 5,
      it: 5,
      dan: 6,
      da: 6,
      nld: 7,
      dut: 7,
      nl: 7,
      jpn: 8,
      ja: 8,
      isl: 9,
      ice: 9,
      is: 9,
      zho: 10,
      chi: 10,
      zh: 10,
      rus: 11,
      ru: 11,
      pol: 12,
      pl: 12,
      vie: 13,
      vi: 13,
      swe: 14,
      sv: 14,
      nor: 15,
      no: 15,
      fin: 16,
      fi: 16,
      tur: 17,
      tr: 17,
      por: 18,
      pt: 18,
      ell: 20,
      gre: 20,
      el: 20,
      kor: 21,
      ko: 21,
      hun: 22,
      hu: 22,
      heb: 23,
      he: 23,
      lit: 24,
      lt: 24,
      ces: 25,
      cze: 25,
      cs: 25,
      hin: 26,
      hi: 26,
      ron: 27,
      rum: 27,
      ro: 27,
      tha: 28,
      th: 28,
      bul: 29,
      bg: 29,
      ara: 31,
      ar: 31,
      ukr: 32,
      uk: 32,
      fas: 33,
      per: 33,
      fa: 33,
      ben: 34,
      bn: 34,
      slk: 35,
      slo: 35,
      sk: 35,
      lav: 36,
      lv: 36,
      cat: 38,
      ca: 38,
      hrv: 39,
      hr: 39,
      srp: 40,
      sr: 40,
      bos: 41,
      bs: 41,
      est: 42,
      et: 42,
      tam: 43,
      ta: 43,
      ind: 44,
      id: 44,
      tel: 45,
      te: 45,
      mkd: 46,
      mac: 46,
      mk: 46,
      slv: 47,
      sl: 47,
      mal: 48,
      ml: 48,
      kan: 49,
      kn: 49,
      sqi: 50,
      alb: 50,
      sq: 50,
      afr: 51,
      af: 51,
      mar: 52,
      mr: 52,
      tgl: 53,
      tl: 53,
      urd: 54,
      ur: 54,
      roh: 55,
      rm: 55,
      mon: 56,
      mn: 56,
      kat: 57,
      geo: 57,
      ka: 57,
    };
    const names = [
      'Unknown',
      'English',
      'French',
      'Spanish',
      'German',
      'Italian',
      'Danish',
      'Dutch',
      'Japanese',
      'Icelandic',
      'Chinese',
      'Russian',
      'Polish',
      'Vietnamese',
      'Swedish',
      'Norwegian',
      'Finnish',
      'Turkish',
      'Portuguese',
      'Flemish',
      'Greek',
      'Korean',
      'Hungarian',
      'Hebrew',
      'Lithuanian',
      'Czech',
      'Hindi',
      'Romanian',
      'Thai',
      'Bulgarian',
      'Portuguese (Brazil)',
      'Arabic',
      'Ukrainian',
      'Persian',
      'Bengali',
      'Slovak',
      'Latvian',
      'Spanish (Latino)',
      'Catalan',
      'Croatian',
      'Serbian',
      'Bosnian',
      'Estonian',
      'Tamil',
      'Indonesian',
      'Telugu',
      'Macedonian',
      'Slovenian',
      'Malayalam',
      'Kannada',
      'Albanian',
      'Afrikaans',
      'Marathi',
      'Tagalog',
      'Urdu',
      'Romansh',
      'Mongolian',
      'Georgian',
    ];
    const streams = ((args.inputFileObj || {}).ffProbeData || {}).streams || [];
    const audios = streams.filter((s) => s.codec_type === 'audio');
    const ids = audios.map(
      (s) => languageIds[String((s.tags || {}).language || '').toLowerCase()],
    );
    if (!ids.length || ids.some((id) => !id))
      throw new Error(
        'Unknown audio language tag; review before automatic import',
      );
    const originalVideo = videoOf(args.originalLibraryFile);
    const video = videoOf(args.inputFileObj);
    // Execute leaves init=false and retains the command arguments after success.
    const command = args.variables.ffmpegCommand || {};
    const outputArgs = (command.overallOuputArguments || []).join(' ');
    const selections = [
      ...outputArgs.matchAll(/(?:^|\s)-(?:c|codec):v(?::0)?\s+(\S+)/g),
    ];
    const lastEncoder = selections.length
      ? selections[selections.length - 1][1]
      : '';
    const encoded =
      command.init === false &&
      /^(?:libx26[45]|hevc_(?:qsv|nvenc|vaapi|amf)|h264_(?:qsv|nvenc|vaapi|amf))$/.test(
        lastEncoder,
      );
    user.radarr_import_context = {
      source,
      size: (await fs.stat(args.inputFileObj._id)).size,
      video,
      originalVideo,
      videoEncodingConfirmed: originalVideo.codec !== video.codec || encoded,
      languages: [...new Set(ids)].map((id) => ({ id, name: names[id] })),
    };
    return {
      outputFileObj: args.inputFileObj,
      outputNumber: 1,
      variables: args.variables,
    };
  };

  await capture(args);
  u.radarr_review_approval = null;
  u.radarr_review_pending = {
    source,
    reviewed,
    size: (await fsp.stat(reviewed)).size,
    sha256: await hash(reviewed),
    flags: flags(),
  };
  args.jobLog(
    '[Radarr review] Content review prepared. Reviewed will approve these file bytes and route to import.',
  );
  return result(1);
};

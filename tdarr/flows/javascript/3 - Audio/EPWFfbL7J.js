/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 3 - Audio
 * Node: Audio - Build command and check encoder support 🧮
 * Node ID: EPWFfbL7J
 * Source: tdarr/flows/baseline/3 - Audio.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Audio - Build command and check encoder support 🧮
 * Tdarr Custom JS Function 1.0.0. PREVIEW ONLY.
 * Requires step 3 inventory and step 4 plan for the current working file.
 * Runs FFmpeg help/version queries only. No source decoding or media writes.
 * Does NOT populate variables.ffmpegCommand or set audio_review.
 * Output 1 = preflight passed; 2 = blocked; error = invalid state/query failure.
 */

module.exports = async (args) => {
  const { execFile } = require('child_process');
  const user = (args.variables || {}).user || {};
  const p = user.audio_plan;
  const inv = user.audio_inventory;
  const file = args.inputFileObj;

  const text = (v) => (v == null ? '' : String(v).trim());
  const flag = (v) => v === true || v === 1 || v === '1';
  const log = (v) => (args.jobLog ? args.jobLog(v) : console.log(v));
  const streams = file && file.ffProbeData && file.ffProbeData.streams;

  const sourceFile =
    text(args.originalLibraryFile && args.originalLibraryFile._id) ||
    text(file && file._id);

  if (
    !p ||
    !inv ||
    p.schemaVersion !== 1 ||
    inv.schemaVersion !== 1 ||
    !Array.isArray(streams) ||
    !Array.isArray(p.audio) ||
    !Array.isArray(p.subtitles) ||
    p.currentFile !== file._id ||
    inv.currentFile !== file._id ||
    p.sourceFile !== sourceFile ||
    inv.sourceFile !== sourceFile
  ) {
    throw new Error(
      'Missing/stale audio plan. Run steps 3 and 4 on this file first.',
    );
  }

  const binary = text(args.ffmpegPath);
  if (!binary) {
    throw new Error('Tdarr did not supply args.ffmpegPath.');
  }

  const blocked = [...(p.blockingIssues || [])];

  if (!p.selectionComplete || !p.audio.length || p.audio.length > 3) {
    blocked.push('incomplete_audio_plan');
  }

  if (typeof p.audioReview !== 'boolean') {
    blocked.push('audio_review_unresolved');
  }

  const notes = [
    'Help-query preflight only; no source decoding or encoding has been tested on this worker.',
  ];

  const workingFileIdentity = (filename) => {
    const { dev, ino, size, mtimeNs, ctimeNs } = require('fs').statSync(
      filename,
      { bigint: true },
    );
    return [dev, ino, size, mtimeNs, ctimeNs].join(':');
  };
  if (
    inv.dtsProbeFileIdentity &&
    workingFileIdentity(file._id) !== inv.dtsProbeFileIdentity
  ) {
    throw new Error(
      'Working file changed since the DTS probe. Run inventory again.',
    );
  }

  const byIndex = new Map(streams.map((s) => [s.index, s]));
  const records = [...inv.audio, ...inv.subtitles];

  if (
    records.length !==
    streams.filter((s) => ['audio', 'subtitle'].includes(s.codec_type)).length
  ) {
    throw new Error('Stream count changed since inventory.');
  }

  for (const r of records) {
    let s = byIndex.get(r.inputStreamIndex);
    if (r.verifiedDts && s) {
      const probe = r.verifiedDts;
      const conflict = Object.entries(probe).some(([field, value]) => {
        const observed = s[field];
        const present =
          field === 'bits_per_raw_sample'
            ? Number(observed) > 0
            : text(observed) !== '';
        return present && text(observed) !== text(value);
      });
      if (
        !inv.dtsProbeFileIdentity ||
        conflict ||
        Number(s.sample_rate) !== r.sampleRate
      ) {
        throw new Error(
          `DTS probe metadata changed at stream ${r.inputStreamIndex}. Run inventory again.`,
        );
      }
      // A fresh Tdarr scan can omit fields that the longer probe verified.
      s = { ...s, ...probe };
    }
    if (r.verifiedDts && s) byIndex.set(r.inputStreamIndex, s);
    const tags = Object.fromEntries(
      Object.entries((s || {}).tags || {}).map(([k, v]) => [
        k.toLowerCase(),
        text(v),
      ]),
    );

    if (
      !s ||
      s.codec_type !== (inv.audio.includes(r) ? 'audio' : 'subtitle') ||
      s.codec_name !== r.codec ||
      text(tags.language) !== r.taggedLanguage ||
      text(tags.title) !== r.title ||
      (s.codec_type === 'audio' &&
        (Number(s.channels) !== r.channels ||
          text(s.channel_layout) !== text(r.channelLayout) ||
          text(s.profile) !== r.profile))
    ) {
      throw new Error('Stream inventory changed. Run step 3 again.');
    }
  }

  const query = (argv) =>
    new Promise((resolve, reject) => {
      execFile(
        binary,
        argv,
        {
          timeout: 15000,
          maxBuffer: 2 * 1024 * 1024,
          windowsHide: true,
          env: { ...process.env, LC_ALL: 'C', LANG: 'C' },
        },
        (error, stdout, stderr) => {
          if (error) {
            reject(
              new Error(
                `FFmpeg query failed (${argv.join(' ')}): ${error.message}`,
              ),
            );
          } else {
            resolve(`${stdout}\n${stderr}`);
          }
        },
      );
    });

  const version = (await query(['-version'])).trim().split('\n')[0];

  const dispositions = (await query(['-hide_banner', '-dispositions'])).split(
    /\s+/,
  );

  const muxer = await query(['-hide_banner', '-h', 'muxer=matroska']);

  if (!/^Muxer matroska\b/m.test(muxer)) {
    blocked.push('matroska_muxer_unavailable');
  }

  const encoderInfo = {};
  const decoderInfo = {};

  const line = (help, label) => {
    const m = help.match(new RegExp(`^\\s*${label}:\\s*(.*)$`, 'm'));
    return m ? m[1].trim() : '';
  };

  const needed = p.audio.filter((a) => a.action === 'encode');

  for (const codec of [...new Set(needed.map((a) => a.codec))]) {
    if (!['eac3', 'aac', 'truehd'].includes(codec)) {
      blocked.push(`unapproved_encoder_${codec}`);
      continue;
    }

    const help = await query(['-hide_banner', '-h', `encoder=${codec}`]);

    encoderInfo[codec] = {
      available: new RegExp(`^Encoder ${codec}\\b`, 'm').test(help),

      sampleRates: line(help, 'Supported sample rates')
        .split(/\s+/)
        .map(Number)
        .filter(Boolean),

      sampleFormats: line(help, 'Supported sample formats')
        .split(/\s+/)
        .filter(Boolean),

      channelLayouts: line(help, 'Supported channel layouts'),

      experimental: /\bexp\b/.test(line(help, 'General capabilities')),
    };

    if (!encoderInfo[codec].available) {
      blocked.push(`encoder_unavailable_${codec}`);
    }
  }

  for (const codec of [...new Set(needed.map((a) => a.sourceCodec))]) {
    if (!/^[a-z0-9_]+$/.test(codec)) {
      throw new Error('Invalid source codec.');
    }

    const help = await query(['-hide_banner', '-h', `decoder=${codec}`]);

    decoderInfo[codec] = /^Decoder \S+\s*\[/m.test(help);

    if (!decoderInfo[codec]) {
      blocked.push(`decoder_unavailable_${codec}`);
    }
  }

  const entries = [];

  const outputArguments = [
    '-map_metadata',
    '0',
    '-map_chapters',
    '0',
    '-f',
    'matroska',
  ];

  const append = (s, planned) => {
    const index = entries.length;
    const type = s.codec_type;
    const action = planned ? planned.action : 'copy';

    const out = [
      `-c:${index}`,
      type === 'subtitle' && s.codec_name === 'mov_text'
        ? 'srt'
        : action === 'copy'
          ? 'copy'
          : planned.codec,
      `-map_metadata:s:${index}`,
      `0:s:${s.index}`,
    ];

    if (planned) {
      out.push(`-metadata:s:${index}`, `language=${planned.language}`);

      const enabled = Object.entries(planned.disposition || {})
        .filter(([, v]) => flag(v))
        .map(([k]) => k);

      for (const d of enabled) {
        if (!dispositions.includes(d)) {
          blocked.push(`unsupported_disposition_${d}`);
        }
      }

      out.push(`-disposition:${index}`, enabled.join('+') || '0');
    }

    if (action === 'encode') {
      const e = encoderInfo[planned.codec];
      const r = inv.audio.find((a) => a.inputStreamIndex === s.index);

      let rate = Number(s.sample_rate);
      let format = 'fltp';

      if (!e || !e.available) return;

      if (
        !planned.channelLayout ||
        !Number.isInteger(planned.channels) ||
        planned.channels < 1 ||
        planned.channels > Number(s.channels)
      ) {
        blocked.push(`invalid_channels_output_${index}`);
      }

      if (
        e.channelLayouts &&
        !e.channelLayouts.split(/\s+/).includes(planned.channelLayout)
      ) {
        blocked.push(
          `unsupported_layout_${planned.codec}_${planned.channelLayout}`,
        );
      }

      if (planned.codec === 'truehd') {
        const bits =
          Number(s.bits_per_raw_sample) ||
          Number(s.bits_per_sample) ||
          (/^s16p?$/.test(s.sample_fmt) ? 16 : 0);

        if (
          !r.eligibleLosslessSource ||
          !/^s(16|32)p?$/.test(s.sample_fmt) ||
          !bits ||
          bits > 24 ||
          planned.channels !== Number(s.channels) ||
          planned.channelLayout !== s.channel_layout
        ) {
          blocked.push(
            `truehd_lossless_input_requires_review_stream_${s.index}`,
          );
        }

        format = bits <= 16 ? 's16p' : 's32p';

        if (!e.sampleRates.includes(rate)) {
          blocked.push(`truehd_sample_rate_unsupported_${rate}`);
        }
      } else {
        if (!e.sampleRates.includes(rate)) {
          rate = 48000;
          notes.push(`Output ${index}: resample lossy encode to 48000 Hz.`);
        }

        if (!e.sampleRates.includes(rate)) {
          blocked.push(`sample_rate_unsupported_${planned.codec}`);
        }

        if (!Number.isFinite(planned.bitRate) || planned.bitRate <= 0) {
          blocked.push(`invalid_bitrate_${index}`);
        }

        out.push(`-b:${index}`, String(planned.bitRate));

        if (planned.codec === 'aac') {
          out.push(`-profile:${index}`, 'aac_low');
        }
      }

      if (!e.sampleFormats.includes(format)) {
        blocked.push(`sample_format_unsupported_${planned.codec}_${format}`);
      }

      out.push(
        `-ac:${index}`,
        String(planned.channels),
        `-channel_layout:${index}`,
        String(planned.channelLayout),
        `-ar:${index}`,
        String(rate),
        `-sample_fmt:${index}`,
        format,
      );

      if (e.experimental) {
        out.push(`-strict:${index}`, '-2');
      }

      // Replace titles that might advertise the old codec/layout.
      out.push(
        `-metadata:s:${index}`,
        `title=${planned.language} ${planned.codec.toUpperCase()} ${planned.channelLayout}`,
      );

      // Remove statistics belonging to the pre-encode audio stream.
      for (const key of Object.keys(s.tags || {})) {
        if (
          /^(BPS|NUMBER_OF_BYTES|NUMBER_OF_FRAMES|DURATION|_STATISTICS_)/i.test(
            key,
          )
        ) {
          out.push(`-metadata:s:${index}`, `${key}=`);
        }
      }
    }

    entries.push({
      ...s,
      index,
      codec_type: type,
      removed: false,
      mapArgs: ['-map', `0:${s.index}`],
      inputArgs: [],
      outputArgs: out,
    });
  };

  streams.filter((s) => s.codec_type === 'video').forEach((s) => append(s));

  for (const [i, a] of p.audio.entries()) {
    const s = byIndex.get(a.sourceStreamIndex);

    if (
      !s ||
      s.codec_type !== 'audio' ||
      a.outputAudioIndex !== i ||
      !['copy', 'encode'].includes(a.action) ||
      a.sourceCodec !== s.codec_name ||
      (a.action === 'copy' &&
        (a.codec !== s.codec_name || a.channels !== Number(s.channels)))
    ) {
      throw new Error('Invalid planned audio mapping.');
    }

    append(s, a);
  }

  for (const [i, sub] of p.subtitles.entries()) {
    const s = byIndex.get(sub.sourceStreamIndex);

    if (
      !s ||
      s.codec_type !== 'subtitle' ||
      sub.outputSubtitleIndex !== i ||
      sub.action !== 'copy' ||
      sub.codec !== s.codec_name
    ) {
      throw new Error('Invalid subtitle mapping.');
    }

    append(s, sub);
  }

  for (const s of streams.filter(
    (s) => !['video', 'audio', 'subtitle'].includes(s.codec_type),
  )) {
    if (s.codec_type !== 'attachment') {
      blocked.push(
        `matroska_stream_requires_review_${s.index}_${s.codec_type}`,
      );
    }

    append(s);
  }

  const issues = [...new Set(blocked)];

  const proposedTdarrCommand = {
    init: true,
    inputFiles: [],
    streams: entries,
    container: 'mkv',
    hardwareDecoding: false,
    shouldProcess: true,
    overallInputArguments: [],
    overallOuputArguments: outputArguments,
  };

  const previewArgs = [
    '-hide_banner',
    '-nostdin',
    '-n',
    '-i',
    file._id,
    ...entries.flatMap((s) => [...s.mapArgs, ...s.outputArgs]),
    ...outputArguments,
    '<TDARR_CACHE_OUTPUT>.mkv',
  ];

  const result = {
    schemaVersion: 1,
    stage: 'command_preview_only',
    sourceFile,
    currentFile: file._id,
    ffmpegPath: binary,
    ffmpegVersion: version,
    preflightPassed: issues.length === 0,
    readyForExecution: false,
    audioReview: p.audioReview,
    blockingIssues: issues,
    notes,
    encoderInfo,
    decoderInfo,
    previewArgs,
    proposedTdarrCommand,
  };

  log(
    `AUDIO COMMAND PREVIEW\n${JSON.stringify(
      { ...result, proposedTdarrCommand: undefined },
      null,
      2,
    )}`,
  );

  return {
    outputFileObj: file,
    outputNumber: issues.length ? 2 : 1,
    variables: {
      ...(args.variables || {}),
      user: { ...user, audio_command_preview: result },
    },
  };
};

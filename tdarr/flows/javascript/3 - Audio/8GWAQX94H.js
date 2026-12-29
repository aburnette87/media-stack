/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 3 - Audio
 * Node: Audio - JS Build audio plan 🧮
 * Node ID: 8GWAQX94H
 * Source: tdarr/flows/baseline/3 - Audio.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Audio - JS Build audio plan 🧮
 * Tdarr Custom JS Function 1.0.0 — audio planner v2 — English-focused Sonarr-Anime.
 * Input: variables.user.audio_inventory from step 3, immediately upstream.
 * Output 1: complete plan without language review.
 * Output 2: language review or a blocked plan; inspect blockingIssues.
 * Error: invalid/stale inventory; connect to failFlow.
 * Planning only: no media writes, FFmpeg commands, or audio_review changes.
 */

module.exports = async (args) => {
  const CONFIG = {
    // Encoding targets only. Suitable existing tracks keep their bitrate.
    eac3Bitrates: {
      1: 128000,
      2: 256000,
      3: 384000,
      4: 448000,
      5: 576000,
      6: 640000,
    },
    aacBitrates: { 1: 128000, 2: 256000 },
  };

  const user = (args.variables || {}).user || {};
  const inv = user.audio_inventory;
  const file = args.inputFileObj;
  const streams = file && file.ffProbeData && file.ffProbeData.streams;
  const text = (v) => (v == null ? '' : String(v).trim());
  const flag = (v) => v === true || v === 1 || v === '1';

  if (
    !inv ||
    inv.schemaVersion !== 1 ||
    inv.readyForPlanning !== true ||
    !Array.isArray(inv.audio) ||
    !Array.isArray(inv.subtitles) ||
    !inv.originalLanguage ||
    !Array.isArray(streams)
  ) {
    throw new Error('Audio planner requires a ready step-3 inventory.');
  }

  const sourceFile =
    text(args.originalLibraryFile && args.originalLibraryFile._id) ||
    text(file._id);

  if (inv.currentFile !== file._id || inv.sourceFile !== sourceFile) {
    throw new Error(
      'Audio inventory belongs to a different file. Run step 3 again.',
    );
  }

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

  const indexed = new Map(streams.map((s) => [s.index, s]));
  const recorded = [...inv.audio, ...inv.subtitles];

  if (
    recorded.length !==
      streams.filter((s) => ['audio', 'subtitle'].includes(s.codec_type))
        .length ||
    new Set(recorded.map((s) => s.inputStreamIndex)).size !== recorded.length
  ) {
    throw new Error(
      'Stream inventory changed or contains duplicate indices. Run step 3 again.',
    );
  }

  for (const s of recorded) {
    let actual = indexed.get(s.inputStreamIndex);
    if (s.verifiedDts && actual) {
      const probe = s.verifiedDts;
      const conflict = Object.entries(probe).some(([field, value]) => {
        const observed = actual[field];
        const present =
          field === 'bits_per_raw_sample'
            ? Number(observed) > 0
            : text(observed) !== '';
        return present && text(observed) !== text(value);
      });
      if (
        !inv.dtsProbeFileIdentity ||
        conflict ||
        Number(actual.sample_rate) !== s.sampleRate
      ) {
        throw new Error(
          `DTS probe metadata changed at stream ${s.inputStreamIndex}. Run inventory again.`,
        );
      }
      // A fresh Tdarr scan can omit fields that the longer probe verified.
      actual = { ...actual, ...probe };
    }
    const tags = Object.fromEntries(
      Object.entries((actual || {}).tags || {}).map(([k, v]) => [
        k.toLowerCase(),
        text(v),
      ]),
    );
    const isAudio = inv.audio.includes(s);

    if (
      !actual ||
      actual.codec_type !== (isAudio ? 'audio' : 'subtitle') ||
      actual.codec_name !== s.codec ||
      text(tags.language) !== s.taggedLanguage ||
      text(tags.title) !== s.title ||
      (isAudio &&
        (Number(actual.channels) !== s.channels ||
          text(actual.profile) !== s.profile ||
          text(actual.channel_layout) !== text(s.channelLayout)))
    ) {
      throw new Error(
        `Stale inventory at stream ${s.inputStreamIndex}. Run step 3 again.`,
      );
    }
  }

  const blockingIssues = [];
  const notes = [];
  const audio = [];

  // Commentary, descriptive narration and effects-only tracks do not fill
  // ordinary program-audio roles. They remain documented in step 3.
  const candidates = inv.audio.filter(
    (s) =>
      s.isProgramCandidate &&
      !s.isCommentary &&
      !s.isAudioDescription &&
      !flag((s.disposition || {}).clean_effects),
  );

  if (
    candidates.some(
      (s) => !s.language || !Number.isInteger(s.channels) || s.channels < 1,
    )
  ) {
    throw new Error('Candidate language or channel count is unresolved.');
  }

  // Prefer channels, then lossless, then TrueHD, then bitrate.
  // Stream index provides a deterministic tie-break.
  const rank = (a, b) =>
    b.channels - a.channels ||
    Number(b.eligibleLosslessSource) - Number(a.eligibleLosslessSource) ||
    Number(b.codec === 'truehd') - Number(a.codec === 'truehd') ||
    (Number(b.bitRate) || 0) - (Number(a.bitRate) || 0) ||
    a.inputStreamIndex - b.inputStreamIndex;

  const best = (list) => [...list].sort(rank)[0];

  const original = candidates.filter(
    (s) => s.language === inv.originalLanguage,
  );
  const english = candidates.filter((s) => s.language === 'eng');
  // Use the resolver's provider, not the title or animation genre.
  const animeEnglishFirst =
    (inv.originalLanguageResolution || {}).provider === 'sonarr-anime';
  const preferEnglish = animeEnglishFirst && english.length > 0;
  const main = preferEnglish ? english : original.length ? original : english;
  const primaryLanguage = preferEnglish
    ? 'eng'
    : original.length
      ? inv.originalLanguage
      : english.length
        ? 'eng'
        : null;
  if (animeEnglishFirst) {
    notes.push(
      preferEnglish
        ? 'anime_english_preferred'
        : 'anime_english_absent_using_original',
    );
  }

  if (!main.length) {
    blockingIssues.push('no_original_or_english_program_audio');
  }

  if (!original.length && english.length) {
    notes.push('original_audio_absent_using_english');
  }

  const add = (source, codec, channels, action, role) => {
    const copy = action === 'copy';

    const disposition = {
      ...(source.disposition || {}),
      default: audio.length === 0 ? 1 : 0,
    };

    const layout =
      copy || channels === source.channels
        ? source.channelLayout
        : channels === 6
          ? '5.1'
          : channels === 2
            ? 'stereo'
            : channels === 1
              ? 'mono'
              : null;

    if (!copy && !source.channelLayout) {
      blockingIssues.push(
        `source_layout_missing_stream_${source.inputStreamIndex}`,
      );
    }

    audio.push({
      outputAudioIndex: audio.length,
      role,
      sourceStreamIndex: source.inputStreamIndex,
      sourceCodec: source.codec,
      sourceChannels: source.channels,
      sourceLanguage: source.language,
      language: source.language,
      action,
      codec,
      channels,
      channelLayout: layout,

      bitRate: copy
        ? source.bitRate
        : codec === 'eac3'
          ? CONFIG.eac3Bitrates[channels]
          : codec === 'aac'
            ? CONFIG.aacBitrates[channels]
            : null,

      profile: copy ? source.profile : null,
      sourceTitle: source.title,
      disposition,
      requiresEncoderPreflight: !copy,
    });
  };

  const ensureLossy = (pool, codec, ceiling, role) => {
    const source = best(pool);
    if (!source) return;

    const channels = Math.min(source.channels, ceiling);

    // A stereo track does not replace a requested 5.1 compatibility role.
    const reusable = best(
      pool.filter((s) => s.codec === codec && s.channels === channels),
    );

    add(
      reusable || source,
      codec,
      channels,
      reusable ? 'copy' : 'encode',
      role,
    );
  };

  if (main.length) {
    const eight = best(main.filter((s) => s.channels === 8));
    const truehd = best(main.filter((s) => s.codec === 'truehd'));
    const lossless = best(main.filter((s) => s.eligibleLosslessSource));

    if (eight) {
      add(eight, eight.codec, eight.channels, 'copy', 'primary_premium');
    } else if (truehd) {
      add(truehd, truehd.codec, truehd.channels, 'copy', 'primary_premium');
    } else if (lossless) {
      // Preserve source channels in the proposed TrueHD operation.
      // Step 5 must check encoder/layout/sample support before execution.
      if (
        lossless.channels === 7 &&
        lossless.channelLayout === '6.1' &&
        lossless.codec === 'dts' &&
        lossless.profile === 'DTS-HD MA'
      ) {
        add(lossless, lossless.codec, 7, 'copy', 'primary_premium');
      } else if (lossless.channels > 6) {
        blockingIssues.push(
          `premium_layout_requires_review_stream_${lossless.inputStreamIndex}`,
        );
      } else {
        add(lossless, 'truehd', lossless.channels, 'encode', 'primary_premium');
        notes.push('truehd_creation_requires_installed_encoder_validation');
      }
    } else {
      if (main.some((s) => s.losslessState === 'unknown')) {
        blockingIssues.push('premium_eligibility_unresolved');
      } else {
        ensureLossy(main, 'eac3', 6, 'primary_compatibility');
      }
    }

    if (english.length) {
      // English primary EAC3 already fills the compatibility role.
      if (
        !audio.some(
          (s) => s.language === 'eng' && s.codec === 'eac3' && s.channels <= 6,
        )
      ) {
        ensureLossy(english, 'eac3', 6, 'english_compatibility');
      }

      if (
        !audio.some(
          (s) => s.language === 'eng' && s.codec === 'aac' && s.channels <= 2,
        )
      ) {
        ensureLossy(english, 'aac', 2, 'english_fallback');
      }
    }
  }

  if (!audio.length) {
    blockingIssues.push('no_audio_outputs_planned');
  }

  if (audio.length > 3) {
    blockingIssues.push('audio_track_limit_exceeded');
  }

  if (audio.length && audio[0].language !== primaryLanguage) {
    blockingIssues.push('primary_language_slot_missing');
  }

  const keptSubs = inv.subtitles.filter(
    (s) => s.language === 'eng' && !s.isCommentary,
  );

  // For foreign default audio, prefer full non-SDH subtitles,
  // then full SDH, then forced-only if that is all that exists.
  // Preserve every retained subtitle track and its other dispositions.
  const orderedSubs = [...keptSubs].sort(
    (a, b) =>
      Number(flag((a.disposition || {}).forced)) -
        Number(flag((b.disposition || {}).forced)) ||
      Number(flag((a.disposition || {}).hearing_impaired)) -
        Number(flag((b.disposition || {}).hearing_impaired)) ||
      Number(flag((b.disposition || {}).default)) -
        Number(flag((a.disposition || {}).default)) ||
      a.inputStreamIndex - b.inputStreamIndex,
  );

  const defaultSub =
    primaryLanguage && primaryLanguage !== 'eng' ? orderedSubs[0] : null;

  const subtitles = keptSubs.map((s, i) => ({
    outputSubtitleIndex: i,
    sourceStreamIndex: s.inputStreamIndex,
    action: 'copy',
    codec: s.codec,
    language: s.language,
    title: s.title,
    disposition: {
      ...(s.disposition || {}),
      default: s === defaultSub ? 1 : 0,
    },
  }));

  if (defaultSub && flag((defaultSub.disposition || {}).forced)) {
    notes.push('only_forced_english_subtitles_available');
  }

  const complete = blockingIssues.length === 0;

  const audioReview = complete
    ? !audio.some((s) => s.language === 'eng') && subtitles.length === 0
    : null;

  const plan = {
    schemaVersion: 1,
    stage: 'plan_only',
    sourceFile: inv.sourceFile,
    currentFile: inv.currentFile,
    originalLanguage: inv.originalLanguage,
    primaryLanguage,
    audioPolicy: animeEnglishFirst
      ? 'anime_english_first'
      : 'original_language_first',
    selectionComplete: complete,
    readyForExecution: false,
    blockingIssues: [...new Set(blockingIssues)],
    notes,
    audioReview,

    reviewReasons: audioReview ? ['no_english_program_audio_or_subtitles'] : [],

    audio,
    subtitles,

    omittedAudioStreamIndices: inv.audio
      .filter(
        (s) => !audio.some((o) => o.sourceStreamIndex === s.inputStreamIndex),
      )
      .map((s) => s.inputStreamIndex),

    omittedSubtitleStreamIndices: inv.subtitles
      .filter(
        (s) =>
          !subtitles.some((o) => o.sourceStreamIndex === s.inputStreamIndex),
      )
      .map((s) => s.inputStreamIndex),

    nonAudioSubtitleStreams: 'preserve_in_command_builder',
  };

  const variables = {
    ...(args.variables || {}),
    user: { ...user, audio_plan: plan },
  };

  const message = `AUDIO PLAN\n${JSON.stringify(plan, null, 2)}`;

  if (typeof args.jobLog === 'function') {
    args.jobLog(message);
  } else {
    console.log(message);
  }

  return {
    outputFileObj: file,
    outputNumber: complete && !audioReview ? 1 : 2,
    variables,
  };
};

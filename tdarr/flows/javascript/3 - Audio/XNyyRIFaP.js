/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 3 - Audio
 * Node: Audio - JS Identify original language 🧮
 * Node ID: XNyyRIFaP
 * Source: tdarr/flows/baseline/3 - Audio.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Audio - JS Identify original language 🧮
 * Tdarr Custom JS Function 1.0.0 — audio inventory, version 1.
 *
 * Output 1: inventory ready for the future planner.
 * Output 2: inventory recorded, but language/stream review is needed.
 * Configuration errors throw and should connect to failFlow.
 *
 * No media files, FFmpeg commands, or audio_review are modified.
 * Original language: read-only Radarr/Sonarr lookup, exact original file match.
 * Requires the selected application API key in the worker environment.
 */

module.exports = async (args) => {
  const CONFIG = {
    applications: [
      {
        provider: 'radarr',
        url: 'http://manager-1.invalid/radarr/',
        source: '/sanitized/tdarr/media/movies/',
        target: '/sanitized/manager/movies/',
        key: 'RADARR_API_KEY',
      },
      {
        provider: 'sonarr',
        url: 'http://manager-2.invalid/sonarr/',
        source: '/sanitized/tdarr/media/tv/',
        target: '/sanitized/manager/tv/',
        key: 'SONARR_API_KEY',
      },
      {
        provider: 'sonarr-anime',
        url: 'http://manager-3.invalid/sonarr-anime/',
        source: '/sanitized/tdarr/media/anime/',
        target: '/sanitized/manager/anime/',
        key: 'SONARR_ANIME_API_KEY',
      },
    ],
    overrideFile: '', // Only needed for explicit track-language overrides.
    trackLanguageOverrides: [],
  };

  const own = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

  const text = (v) => (v == null ? '' : String(v).trim());

  const log = (v) =>
    typeof args.jobLog === 'function' ? args.jobLog(v) : console.log(v);

  const current = args.inputFileObj;

  const streams = current && current.ffProbeData && current.ffProbeData.streams;

  if (!Array.isArray(streams) || !streams.length) {
    throw new Error(
      'Audio inventory: current file has no ffProbeData.streams.',
    );
  }

  const currentFile = text(current._id);

  const sourceFile =
    text(args.originalLibraryFile && args.originalLibraryFile._id) ||
    currentFile;

  const issues = [];
  const warnings = [];

  const aliases = Object.create(null);

  // Deliberately explicit:
  // unfamiliar tags require review, not a guessed mapping.
  [
    ['ara', 'ar', 'arabic'],
    ['ben', 'bn'],
    ['bul', 'bg'],
    ['cat', 'ca'],
    ['ces', 'cs', 'cze', 'czech'],
    ['cmn', 'mandarin'],
    ['dan', 'da', 'danish'],
    ['deu', 'de', 'ger', 'german'],
    ['ell', 'el', 'gre', 'greek', 'modern greek'],
    ['eng', 'en', 'english'],
    ['est', 'et'],
    ['eus', 'eu', 'baq'],
    ['fas', 'fa', 'per'],
    ['fil', 'filipino'],
    ['fin', 'fi', 'finnish'],
    ['fra', 'fr', 'fre', 'french'],
    ['glg', 'gl'],
    ['heb', 'he', 'hebrew'],
    ['hin', 'hi', 'hindi'],
    ['hrv', 'hr'],
    ['hun', 'hu', 'hungarian'],
    ['ind', 'id', 'indonesian'],
    ['isl', 'is', 'ice'],
    ['ita', 'it', 'italian'],
    ['jpn', 'ja', 'japanese'],
    ['kor', 'ko', 'korean'],
    ['lav', 'lv'],
    ['lit', 'lt'],
    ['msa', 'ms', 'may'],
    ['nld', 'nl', 'dut', 'dutch'],
    ['nno', 'nn'],
    ['nob', 'nb'],
    ['nor', 'no', 'norwegian'],
    ['pol', 'pl', 'polish'],
    ['por', 'pt', 'portuguese'],
    ['ron', 'ro', 'rum'],
    ['rus', 'ru', 'russian'],
    ['slk', 'sk', 'slo'],
    ['slv', 'sl'],
    ['spa', 'es', 'spanish'],
    ['srp', 'sr'],
    ['swe', 'sv', 'swedish'],
    ['tam', 'ta'],
    ['tel', 'te'],
    ['tgl', 'tl', 'tagalog'],
    ['tha', 'th', 'thai'],
    ['tur', 'tr', 'turkish'],
    ['ukr', 'uk', 'ukrainian'],
    ['urd', 'ur'],
    ['vie', 'vi', 'vietnamese'],
    ['yue', 'cantonese'],
    ['zho', 'zh', 'chi', 'chinese'],
  ].forEach(([canonical, ...variants]) => {
    [canonical, ...variants].forEach((v) => {
      aliases[v] = canonical;
    });
  });

  const language = (v) => aliases[text(v).toLowerCase()] || null;

  const tagsFor = (s) =>
    Object.fromEntries(
      Object.entries(s.tags || {}).map(([k, v]) => [k.toLowerCase(), text(v)]),
    );

  const flag = (v) => v === true || v === 1 || v === '1';

  const number = (v) => {
    if (v == null || text(v) === '') {
      return null;
    }

    const n = Number(v);

    return Number.isFinite(n) && n > 0 ? n : null;
  };

  const seen = new Set();

  for (const s of streams) {
    if (!Number.isInteger(s.index) || s.index < 0 || seen.has(s.index)) {
      throw new Error(
        'Audio inventory: missing, invalid, or duplicate stream index.',
      );
    }

    seen.add(s.index);
  }

  if (!Array.isArray(CONFIG.trackLanguageOverrides)) {
    throw new Error('trackLanguageOverrides must be an array.');
  }

  const hasOverrides = CONFIG.trackLanguageOverrides.length > 0;

  if (
    hasOverrides &&
    (!text(CONFIG.overrideFile) || CONFIG.overrideFile !== sourceFile)
  ) {
    throw new Error(
      `Audio override file mismatch. Expected exact source path: ${sourceFile}`,
    );
  }

  // Never reuse metadata from a previous file or infer the work's language
  // from the audio streams. All resolver failures throw to the error branch.
  const fail = (message) => {
    throw new Error(`Original language resolver: ${message}`);
  };
  const app = CONFIG.applications.find((entry) =>
    sourceFile.startsWith(entry.source),
  );
  if (!app)
    fail('source is outside the configured movie, TV, and anime roots.');
  const suffix = sourceFile.slice(app.source.length);
  if (
    !suffix ||
    suffix.split('/').some((part) => !part || part === '.' || part === '..')
  ) {
    fail('source path has empty or relative components.');
  }
  const expectedPath = app.target + suffix;
  const apiKey = text(process.env[app.key]);
  if (!apiKey) fail(`${app.key} is missing from the Tdarr worker environment.`);
  const getJson = async (route) => {
    const endpoint = new (require('url').URL)(route, app.url);
    const transport = require(
      endpoint.protocol === 'https:' ? 'https' : 'http',
    );
    return new Promise((resolve, reject) => {
      let finished = false;
      let timer;
      const finish = (error, result) => {
        if (finished) return;
        finished = true;
        clearTimeout(timer);
        if (error) reject(new Error(`Original language resolver: ${error}`));
        else resolve(result);
      };
      const request = transport.get(
        endpoint,
        { headers: { 'X-Api-Key': apiKey, Accept: 'application/json' } },
        (response) => {
          // No redirects: never forward the credential to another destination.
          if (response.statusCode !== 200) {
            finish(
              `HTTP ${response.statusCode}; check URL, API key, and application availability.`,
            );
            response.resume();
            return;
          }
          const chunks = [];
          let bytes = 0;
          response.on('data', (chunk) => {
            bytes += chunk.length;
            if (bytes > 32 * 1024 * 1024) {
              finish('response exceeded 32 MiB.');
              response.destroy();
              return;
            }
            chunks.push(chunk);
          });
          response.on('error', () => finish('response interrupted.'));
          response.on('aborted', () => finish('response aborted.'));
          response.on('end', () => {
            if (finished) return;
            try {
              finish(null, JSON.parse(Buffer.concat(chunks).toString('utf8')));
            } catch (_) {
              finish('response was not valid JSON.');
            }
          });
        },
      );
      request.on('error', () =>
        finish('connection failed; check worker-to-application connectivity.'),
      );
      timer = setTimeout(() => {
        finish('request timed out after 30 seconds.');
        request.destroy();
      }, 30000);
    });
  };
  const filePath = (record, file) =>
    text(file.path) ||
    (text(record.path) && text(file.relativePath)
      ? text(record.path).replace(/\/$/, '') + '/' + text(file.relativePath)
      : '');
  let record, file;
  if (app.provider === 'radarr') {
    const movies = await getJson('api/v3/movie');
    if (!Array.isArray(movies)) fail('movie response was not an array.');
    const matches = movies.filter(
      (movie) =>
        movie &&
        movie.movieFile &&
        filePath(movie, movie.movieFile) === expectedPath,
    );
    if (matches.length !== 1)
      fail(`expected one exact movie-file match; found ${matches.length}.`);
    record = matches[0];
    file = record.movieFile;
  } else {
    const series = await getJson('api/v3/series');
    if (!Array.isArray(series)) fail('series response was not an array.');
    const matches = series.filter(
      (item) =>
        item &&
        text(item.path) &&
        expectedPath.startsWith(text(item.path).replace(/\/$/, '') + '/'),
    );
    if (matches.length !== 1)
      fail(`expected one containing series folder; found ${matches.length}.`);
    record = matches[0];
    if (!Number.isInteger(record.id) || record.id <= 0)
      fail('invalid series ID.');
    const files = await getJson(`api/v3/episodefile?seriesId=${record.id}`);
    if (!Array.isArray(files)) fail('episode-file response was not an array.');
    const matchedFiles = files.filter(
      (item) => item && filePath(record, item) === expectedPath,
    );
    if (matchedFiles.length !== 1)
      fail(
        `expected one exact episode-file match; found ${matchedFiles.length}.`,
      );
    file = matchedFiles[0];
    if (file.seriesId !== record.id)
      fail('episode file belongs to a different series.');
  }
  const isMovie = app.provider === 'radarr';
  const idPattern = isMovie ? /\{tmdb-(\d+)\}/gi : /\{tvdb-(\d+)\}/gi;
  const externalId = isMovie ? record.tmdbId : record.tvdbId;
  if (
    [...sourceFile.matchAll(idPattern)].some(
      (match) => Number(match[1]) !== Number(externalId),
    )
  ) {
    fail('filename/folder external ID disagrees with the matched record.');
  }
  const languageName = text(
    record.originalLanguage && record.originalLanguage.name,
  );
  const originalLanguage = language(languageName);
  if (!originalLanguage)
    fail(
      `unsupported or missing original language: ${languageName || '(empty)'}.`,
    );
  const resolution = {
    provider: app.provider,
    sourceFile,
    matchedPath: expectedPath,
    ...(isMovie
      ? { movieId: record.id, movieFileId: file.id, tmdbId: record.tmdbId }
      : { seriesId: record.id, episodeFileId: file.id, tvdbId: record.tvdbId }),
    title: record.title,
    originalLanguageName: languageName,
    originalLanguage,
  };
  log('ORIGINAL LANGUAGE RESOLVED — ' + JSON.stringify(resolution));

  const overrides = new Map();

  for (const o of CONFIG.trackLanguageOverrides) {
    if (!o || !Number.isInteger(o.index) || overrides.has(o.index)) {
      throw new Error('Invalid or duplicate track override index.');
    }

    const s = streams.find(
      (v) => v.index === o.index && v.codec_type === 'audio',
    );

    if (!s || !language(o.language)) {
      throw new Error('Track override target/language is invalid.');
    }

    const t = tagsFor(s);

    const expectedKeys = [
      'expectedCodec',
      'expectedChannels',
      'expectedTaggedLanguage',
      'expectedTitle',
    ];

    if (
      !expectedKeys.every((k) => own(o, k)) ||
      text(o.expectedCodec).toLowerCase() !==
        text(s.codec_name).toLowerCase() ||
      Number(o.expectedChannels) !== number(s.channels) ||
      text(o.expectedTaggedLanguage) !== text(t.language) ||
      text(o.expectedTitle) !== text(t.title)
    ) {
      throw new Error(
        `Track override fingerprint mismatch at current stream ${o.index}.`,
      );
    }

    overrides.set(o.index, language(o.language));
  }

  // Source eligibility only.
  // This does not establish whether the installed TrueHD
  // encoder supports the source's layout.
  const lossless = (codec, profile) => {
    if (
      [
        'flac',
        'alac',
        'truehd',
        'mlp',
        'ape',
        'tta',
        'shorten',
        'wmalossless',
        'sonicls',
      ].includes(codec) ||
      /^pcm_[suf]\d+(le|be)?(_planar)?$/.test(codec) ||
      ['pcm_bluray', 'pcm_dvd', 'pcm_s24daud'].includes(codec)
    ) {
      return {
        state: 'lossless',
        reason: 'known_lossless_codec',
      };
    }

    if (codec === 'dts' || codec === 'dca') {
      if (/^DTS-HD MA(?:\b|$)/i.test(profile)) {
        return {
          state: 'lossless',
          reason: 'dts_hd_ma_profile',
        };
      }

      if (/^(DTS|DTS-ES|DTS 96\/24|DTS Express|DTS-HD HRA)$/i.test(profile)) {
        return {
          state: 'lossy',
          reason: 'lossy_dts_profile',
        };
      }

      return {
        state: 'unknown',
        reason: 'dts_profile_unresolved',
      };
    }

    if (
      [
        'aac',
        'ac3',
        'eac3',
        'mp1',
        'mp2',
        'mp3',
        'opus',
        'vorbis',
        'wmav1',
        'wmav2',
        'wmapro',
        'pcm_alaw',
        'pcm_mulaw',
      ].includes(codec)
    ) {
      return {
        state: 'lossy',
        reason: 'known_lossy_codec',
      };
    }

    return {
      state: 'unknown',
      reason: 'codec_or_encoding_mode_unresolved',
    };
  };

  const commentary = (s, t) =>
    flag((s.disposition || {}).comment) ||
    /\bcommentary\b/i.test(t.title || '');

  const workingFileIdentity = (filename) => {
    const { dev, ino, size, mtimeNs, ctimeNs } = require('fs').statSync(
      filename,
      { bigint: true },
    );
    return [dev, ino, size, mtimeNs, ctimeNs].join(':');
  };
  const verifiedDtsByIndex = new Map();
  let dtsProbeFileIdentity;

  // Probe the working file when the initial scan misses DTS parameters
  // needed for 5.1 encoding or eight-channel compatibility tracks.
  const unprobedDts = streams.filter((s) => {
    const tags = tagsFor(s);
    const needsProbe =
      !text(s.channel_layout) ||
      (s.channels === 6 &&
        (lossless(s.codec_name, text(s.profile)).state === 'unknown' ||
          !text(s.sample_fmt)));
    return (
      s.codec_type === 'audio' &&
      s.codec_name === 'dts' &&
      [6, 8].includes(s.channels) &&
      needsProbe &&
      !commentary(s, tags) &&
      !!(overrides.get(s.index) || language(tags.language))
    );
  });
  if (unprobedDts.length) {
    try {
      const { execFile } = require('child_process');
      const run = require('util').promisify(execFile);
      const lib = (args.userVariables || {}).library || {};
      const binary = text(lib.tdarr_ffprobe_path) || 'ffprobe';
      const identity = workingFileIdentity(currentFile);
      const { stdout } = await run(
        binary,
        [
          '-v',
          'error',
          '-probesize',
          '64M',
          '-analyzeduration',
          '30000000',
          '-select_streams',
          'a',
          '-show_streams',
          '-of',
          'json',
          '-i',
          currentFile,
        ],
        { timeout: 45000, maxBuffer: 8 * 1024 * 1024 },
      );
      if (workingFileIdentity(currentFile) !== identity) {
        throw new Error('Working file changed during the DTS probe.');
      }
      const probed = JSON.parse(stdout).streams;
      if (!Array.isArray(probed)) throw new Error('Missing probed streams');
      for (const stream of unprobedDts) {
        const matches = probed.filter((s) => s.index === stream.index);
        const match = matches[0];
        const allowedLayouts =
          stream.channels === 6 ? ['5.1', '5.1(side)'] : ['7.1'];
        if (
          matches.length !== 1 ||
          match.codec_type !== 'audio' ||
          match.codec_name !== stream.codec_name ||
          match.channels !== stream.channels ||
          text(match.sample_rate) !== text(stream.sample_rate) ||
          text(tagsFor(match).language) !== text(tagsFor(stream).language) ||
          text(tagsFor(match).title) !== text(tagsFor(stream).title) ||
          !allowedLayouts.includes(text(match.channel_layout))
        )
          continue;

        // Only fill missing values. A conflicting scan is not corroboration.
        const fields =
          stream.channels === 6
            ? ['channel_layout', 'profile', 'sample_fmt', 'bits_per_raw_sample']
            : ['channel_layout', 'profile'];
        const fieldValue = (s, key) =>
          key === 'bits_per_raw_sample' ? number(s[key]) : text(s[key]);
        if (
          fields.some((key) => {
            const known = fieldValue(stream, key);
            return known && known !== fieldValue(match, key);
          })
        )
          continue;

        const recovered = fields.filter(
          (key) => !fieldValue(stream, key) && fieldValue(match, key),
        );
        if (!recovered.length) continue;
        verifiedDtsByIndex.set(
          stream.index,
          Object.fromEntries(recovered.map((key) => [key, match[key]])),
        );
        dtsProbeFileIdentity = identity;
        log(
          'Audio inventory: verified DTS parameters for stream ' +
            stream.index +
            '.',
        );
      }
    } catch (_) {
      // Unresolved parameters are still subject to planner and preflight checks.
      log('Audio inventory: extended DTS probe unavailable.');
    }
  }

  let audioOrdinal = 0;

  const audio = streams
    .filter((s) => s.codec_type === 'audio')
    .map((s) => {
      const t = tagsFor(s);
      const disposition = s.disposition || {};
      const codec = text(s.codec_name).toLowerCase();
      const verifiedDts = verifiedDtsByIndex.get(s.index);
      const metadata = { ...s, ...verifiedDts };
      const profile = text(metadata.profile);

      const effectiveLanguage = overrides.has(s.index)
        ? overrides.get(s.index)
        : language(t.language);

      const isCommentary = commentary(s, t);
      const nonDialogue =
        text(t.language).toLowerCase() === 'zxx' ||
        /\bisolated (?:music|score)\b/i.test(text(t.title));
      const channels = number(s.channels);
      const classification = lossless(codec, profile);

      if (!isCommentary && !nonDialogue && !effectiveLanguage) {
        issues.push(`stream_${s.index}_language_unresolved`);
      }

      if (!isCommentary && !channels) {
        issues.push(`stream_${s.index}_channels_missing`);
      }

      if (!isCommentary && !codec) {
        issues.push(`stream_${s.index}_codec_missing`);
      }

      if (!isCommentary && !text(metadata.channel_layout)) {
        warnings.push(`stream_${s.index}_layout_missing`);
      }

      if (!isCommentary && classification.state === 'unknown') {
        warnings.push(`stream_${s.index}_lossless_eligibility_unknown`);
      }

      return {
        inputStreamIndex: s.index,
        audioOrdinal: audioOrdinal++,
        title: text(t.title),
        taggedLanguage: text(t.language),
        language: effectiveLanguage,

        languageSource: overrides.has(s.index)
          ? 'manual_override'
          : effectiveLanguage
            ? 'stream_tag'
            : 'unresolved',

        codec,
        profile,
        channels,
        channelLayout: text(metadata.channel_layout) || null,
        sampleRate: number(s.sample_rate),
        sampleFormat: text(metadata.sample_fmt) || null,
        ...(verifiedDts ? { verifiedDts } : {}),

        bitRate: number(s.bit_rate) || number(t.bps) || number(t['bps-eng']),

        disposition: { ...disposition },
        isCommentary,

        isAudioDescription:
          flag(disposition.visual_impaired) ||
          /\b(audio description|descriptive audio)\b/i.test(t.title || ''),

        isHearingImpaired: flag(disposition.hearing_impaired),

        nonDialogue,
        isProgramCandidate: !isCommentary && !nonDialogue,
        isEnglish: effectiveLanguage === 'eng',

        isOriginalLanguage: originalLanguage
          ? effectiveLanguage === originalLanguage
          : null,

        losslessState: classification.state,
        losslessReason: classification.reason,

        eligibleLosslessSource: classification.state === 'lossless',

        eightChannelCopyCandidate: !isCommentary && channels === 8,
      };
    });

  if (!audio.some((a) => a.isProgramCandidate)) {
    issues.push('no_program_audio_candidates');
  }

  const subtitles = streams
    .filter((s) => s.codec_type === 'subtitle')
    .map((s) => {
      const t = tagsFor(s);

      return {
        inputStreamIndex: s.index,
        codec: text(s.codec_name),
        title: text(t.title),
        taggedLanguage: text(t.language),
        language: language(t.language),
        isCommentary: commentary(s, t),
        disposition: { ...(s.disposition || {}) },
      };
    });

  const inventory = {
    schemaVersion: 1,
    sourceFile,
    currentFile,
    originalLanguage,

    originalLanguageSource: app.provider,
    originalLanguageResolution: resolution,

    readyForPlanning: issues.length === 0,
    issues,
    warnings,
    ...(dtsProbeFileIdentity ? { dtsProbeFileIdentity } : {}),
    audio,
    subtitles,

    programCandidateIndices: audio
      .filter((a) => a.isProgramCandidate)
      .map((a) => a.inputStreamIndex),

    englishCandidateIndices: audio
      .filter((a) => a.isProgramCandidate && a.isEnglish)
      .map((a) => a.inputStreamIndex),

    originalLanguageCandidateIndices: audio
      .filter((a) => a.isProgramCandidate && a.isOriginalLanguage)
      .map((a) => a.inputStreamIndex),

    hasEnglishSubtitleCandidate: subtitles.some(
      (s) => s.language === 'eng' && !s.isCommentary,
    ),
  };

  const variables = {
    ...(args.variables || {}),
    user: {
      ...((args.variables || {}).user || {}),
    },
  };

  variables.user.audio_inventory = inventory;
  variables.user.original_language_resolution = resolution;

  log(`AUDIO INVENTORY — source: ${sourceFile}`);
  log(JSON.stringify(inventory, null, 2));

  return {
    outputFileObj: current,
    outputNumber: inventory.readyForPlanning ? 1 : 2,
    variables,
  };
};

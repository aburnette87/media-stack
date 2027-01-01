/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - Radarr backup, import, verify, unmonitor
 * Node ID: radImport1
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Save File - Radarr backup, import, verify, unmonitor
 * Tdarr Custom JS Function 1.0.0. Outputs: 1 verified/unmonitored,
 * 2 review, 3 bypass/dry run, 4 verified and ready for native notification.
 * Requires the supplied Capture Import Context node before moveToDirectory.
 * No automatic deletion of staged files, backups, or journals.
 */

module.exports = async (args) => {
  const fs = require('fs');
  const fsp = fs.promises;
  const path = require('path').posix;
  const crypto = require('crypto');
  const http = require('http');
  const https = require('https');
  const cfg = {
    api: 'http://manager-1.invalid/radarr/api/v3',
    source: '/sanitized/tdarr/media/movies',
    appSource: '/sanitized/manager/movies',
    stage: '/sanitized/tdarr/media/transcoded/movies',
    appStage: '/sanitized/manager/transcoded/movies',
    // This uses the SAME shared staging mount already visible to every worker.
    state: '/sanitized/tdarr/media/transcoded/movies/.tdarr-import-state',
    backups: '/sanitized/tdarr/media/transcoded/movies/.tdarr-original-backups',
    waitMs: 60 * 60 * 1000,
  };
  args.variables = args.variables || {};
  const user = (args.variables.user = args.variables.user || {});
  delete user.radarr_cleanup_verified_copies;
  const lib = (args.userVariables || {}).library || {};
  const log = (s) => args.jobLog(`[Radarr import] ${s}`);
  const result = (n, file = args.inputFileObj) => ({
    outputFileObj: file,
    outputNumber: n,
    variables: args.variables,
  });
  const check = (ok, msg) => {
    if (!ok) throw new Error(msg);
  };
  const inside = (root, p) =>
    typeof p === 'string' &&
    p.startsWith(root + '/') &&
    path.normalize(p) === p;
  const map = (p, from, to) => {
    check(inside(from, p), `Path outside expected root: ${p}`);
    return to + p.slice(from.length);
  };
  const hash = (p) =>
    new Promise((resolve, reject) => {
      const h = crypto.createHash('sha256');
      const stream = fs.createReadStream(p);
      stream.on('error', reject);
      stream.on('data', (b) => h.update(b));
      stream.on('end', () => resolve(h.digest('hex')));
    });
  const apiKey = String(process.env.RADARR_API_KEY || '');
  function api(method, endpoint, body) {
    return new Promise((resolve, reject) => {
      const url = new URL(cfg.api + endpoint);
      const payload = body === undefined ? undefined : JSON.stringify(body);
      const req = (url.protocol === 'https:' ? https : http).request(
        url,
        {
          method,
          headers: { 'X-Api-Key': apiKey, 'Content-Type': 'application/json' },
        },
        (res) => {
          let data = '';
          let bytes = 0;
          res.on('data', (b) => {
            bytes += b.length;
            if (bytes > 64 * 1024 * 1024)
              req.destroy(new Error('API response too large'));
            else data += b;
          });
          res.on('error', reject);
          res.on('end', () => {
            if (res.statusCode < 200 || res.statusCode >= 300)
              return reject(
                new Error(`${method} ${endpoint}: HTTP ${res.statusCode}`),
              );
            try {
              resolve(data ? JSON.parse(data) : null);
            } catch (_) {
              reject(new Error('Invalid API JSON'));
            }
          });
        },
      );
      // Absolute deadline, including DNS/connection establishment. Never retry writes.
      const timer = setTimeout(
        () =>
          req.destroy(new Error(`${method} ${endpoint}: request timed out`)),
        30000,
      );
      req.on('close', () => clearTimeout(timer));
      req.on('error', reject);
      req.end(payload);
    });
  }
  async function regular(p, root, bigint = false) {
    const st = await fsp.lstat(p, { bigint });
    check(
      st.isFile() && !st.isSymbolicLink() && st.size > 0,
      `Not a regular nonempty file: ${p}`,
    );
    const [real, realRoot] = await Promise.all([
      fsp.realpath(p),
      fsp.realpath(root),
    ]);
    check(inside(realRoot, real), `File resolves outside root: ${p}`);
    return st;
  }
  async function fileIdentity(p, root) {
    check(inside(root, p), 'Verification path outside expected root');
    const st = await regular(p, root, true);
    return [st.dev, st.ino, st.size, st.mtimeNs, st.ctimeNs].join(':');
  }
  async function hashStable(p, root, before) {
    const sha256 = await hash(p);
    check(
      (await fileIdentity(p, root)) === before,
      'File changed during SHA-256 verification: ' + p,
    );
    return sha256;
  }
  let originalIdentity, verifiedBackup, verifiedStaged;
  let lock;
  let lockPath;
  let journal;
  let journalPath;
  let handoff = false;
  async function save() {
    const temp = journalPath + '.tmp';
    const handle = await fsp.open(temp, 'w', 0o600);
    try {
      await handle.writeFile(JSON.stringify(journal, null, 2));
      await handle.sync();
    } finally {
      await handle.close();
    }
    await fsp.rename(temp, journalPath);
  }
  try {
    const source = String(
      user.radarr_import_context?.reviewRecovery
        ? user.radarr_import_context.source
        : (args.originalLibraryFile || {})._id || '',
    );
    if (!inside(cfg.source, source)) {
      check(
        inside('/sanitized/tdarr/media/tv', source) ||
          inside('/sanitized/tdarr/media/anime', source),
        'Unknown source library; review required',
      );
      log('TV/anime: staging only; Sonarr integration is not enabled.');
      return result(3);
    }
    if (String(lib.test_mode).toLowerCase() === 'true') {
      log('test_mode=true: staging only; no Radarr writes.');
      return result(3);
    }
    check(apiKey, 'RADARR_API_KEY is missing from this worker environment');
    const staged = String((args.inputFileObj || {})._id || '');
    const appStaged = map(staged, cfg.stage, cfg.appStage);
    const appOriginal = map(source, cfg.source, cfg.appSource);
    const context = user.radarr_import_context;
    check(
      context && context.source === source && context.video,
      'Missing/stale pre-move context',
    );
    const video = context.video;
    check(
      ['hevc', 'h264'].includes(video.codec),
      'Unsupported output video codec',
    );
    const stagedStat = await regular(staged, cfg.stage);
    check(
      stagedStat.size === context.size,
      'Staged size differs from the pre-move working file',
    );
    const approval = user.radarr_review_approval;
    const approved = !!(
      approval &&
      approval.source === source &&
      approval.staged === staged &&
      approval.size === stagedStat.size
    );
    check(
      !context.reviewRecovery || approved,
      'Recovery requires explicit content review',
    );
    for (const flag of [
      'audio_review',
      'error_duration',
      'error_too_small',
      'low_bitrate_skip',
      'force_timescale',
    ]) {
      const active = String(user[flag]).toLowerCase() === 'true';
      check(
        !active || (approved && approval.flags[flag] === true),
        `Unapproved review flag: ${flag}`,
      );
    }
    const movies = await api('GET', '/movie');
    check(Array.isArray(movies), 'Invalid movie list');
    const movieFolder = path.dirname(appOriginal);
    const withoutTrailingSlashes = (folder) =>
      typeof folder === 'string' ? folder.replace(/\/+$/, '') : '';
    const matches = movies.filter(
      (m) => withoutTrailingSlashes(m.path) === movieFolder,
    );
    check(
      matches.length === 1,
      'Original movie folder must match exactly one Radarr movie',
    );
    const movieId = matches[0].id;
    check(
      Number.isSafeInteger(movieId) && movieId > 0,
      'Invalid Radarr movie ID',
    );
    let movie = await api('GET', `/movie/${movieId}`);
    const matchesMovie = (record) =>
      record?.id === movieId &&
      withoutTrailingSlashes(record.path) === movieFolder;
    check(matchesMovie(movie), 'Radarr movie identity or folder changed');
    // File-name ID cross-check when available.
    const tmdb = source.match(/\{tmdb-(\d+)\}/i);
    check(!tmdb || Number(tmdb[1]) === movie.tmdbId, 'TMDb ID mismatch');
    const enabled = String(lib.radarr_import_enabled).toLowerCase() === 'true';
    if (!enabled) {
      log(
        `DRY RUN: movie ${movieId}; staged ${appStaged}; bytes ${stagedStat.size}. Set library radarr_import_enabled=true to enable backup/import/verify/unmonitor.`,
      );
      user.radarr_import_status = 'dry_run';
      return result(3);
    }
    const useNativeNotify =
      String(lib.radarr_use_native_unmonitor).toLowerCase() === 'true';
    if (useNativeNotify) {
      check(
        args.userVariables.global?.radarr_api_key === apiKey,
        'Native Notify Radarr requires the global radarr_api_key to match the worker key',
      );
    }
    await fsp.mkdir(cfg.state, { recursive: true });
    lockPath = path.join(cfg.state, `${movieId}.lock`);
    try {
      lock = await fsp.open(lockPath, 'wx', 0o600);
    } catch (e) {
      if (e.code === 'EEXIST')
        throw new Error(
          `Movie lock exists: ${lockPath}. Review running jobs before recovery.`,
        );
      throw e;
    }
    const lockToken = useNativeNotify ? crypto.randomUUID() : undefined;
    await lock.writeFile(
      JSON.stringify({
        movieId,
        source,
        staged,
        lockToken,
        created: new Date().toISOString(),
      }),
    );
    log('Hashing staged file.');
    const stagedHash = await hash(staged);
    check(
      !approval || (approved && approval.sha256 === stagedHash),
      'Review approval does not match staged bytes',
    );
    const copy = user.uhd_verified_copy;
    const intentionalUhdCopy =
      source.startsWith(cfg.source + '/uhd/') &&
      user.uhd_video_policy?.mode === 'copy';
    if (intentionalUhdCopy) {
      check(
        copy?.source === source &&
          copy.sha256 === stagedHash &&
          !context.videoEncodingConfirmed &&
          video.codec === 'hevc',
        'Staged UHD copy does not match the verified working file',
      );
    }
    journalPath = path.join(cfg.state, `${movieId}.json`);
    try {
      journal = JSON.parse(await fsp.readFile(journalPath, 'utf8'));
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
    }
    if (journal) {
      check(
        journal.version === 1 &&
          journal.movieId === movieId &&
          journal.source === source &&
          journal.staged === staged &&
          journal.stagedHash === stagedHash,
        'Existing journal belongs to a different job/file. Manual review required; no import submitted.',
      );
      check(
        journal.phase !== 'submitting',
        'Previous command submission has unknown outcome. Inspect Radarr commands/history; no duplicate command submitted.',
      );
    } else {
      let mf = movie.movieFile;
      check(
        movie.hasFile && mf && mf.id,
        'Radarr has no original file to protect',
      );
      const diskBefore = await regular(source, cfg.source);
      if (diskBefore.size !== mf.size) {
        const originalId = mf.id;
        const originalProfile = movie.qualityProfileId;
        const originalPath =
          mf.path || path.join(movie.path, mf.relativePath || '');
        check(
          originalPath === appOriginal,
          'Original path mismatch before rescan',
        );
        log(
          `Original size differs: Radarr=${mf.size}, disk=${diskBefore.size}. Rescanning only movie ${movieId}.`,
        );
        // Rescan updates metadata only; never bypass the exact size check.
        const scan = await api('POST', '/command', {
          name: 'RescanMovie',
          movieId,
        });
        check(
          scan && Number.isInteger(scan.id),
          'Rescan response missing command ID',
        );
        const scanDeadline = Date.now() + 10 * 60 * 1000;
        while (true) {
          const status = await api('GET', `/command/${scan.id}`);
          if (status.status === 'completed') break;
          check(
            !['failed', 'aborted', 'cancelled', 'orphaned'].includes(
              status.status,
            ),
            'Movie rescan failed',
          );
          check(
            Date.now() < scanDeadline,
            'Movie rescan timed out; review required',
          );
          await new Promise((r) => setTimeout(r, 10000));
        }
        movie = await api('GET', `/movie/${movieId}`);
        mf = movie.movieFile;
        const diskAfter = await regular(source, cfg.source);
        check(
          movie.hasFile &&
            mf &&
            mf.id === originalId &&
            movie.qualityProfileId === originalProfile,
          'Movie identity/profile changed during rescan',
        );
        check(
          (mf.path || path.join(movie.path, mf.relativePath || '')) ===
            appOriginal,
          'Original path changed during rescan',
        );
        check(
          diskAfter.size === diskBefore.size &&
            diskAfter.mtimeMs === diskBefore.mtimeMs,
          'Original changed on disk during rescan',
        );
        check(
          mf.size === diskAfter.size,
          'Original size still differs after rescan',
        );
        log(
          'Rescan reconciled original size; continuing with verified backup.',
        );
      }
      check(
        movie.hasFile && mf && mf.id,
        'Radarr has no original file to protect',
      );
      const currentPath =
        mf.path || path.join(movie.path, mf.relativePath || '');
      check(
        currentPath === appOriginal,
        'Radarr current file does not match the exact original path',
      );
      if (context.reviewRecovery) {
        const mi = mf.mediaInfo || {};
        check(
          mi.resolution ===
            `${context.originalVideo.width}x${context.originalVideo.height}` &&
            ['h265', 'hevc'].includes(String(mi.videoCodec).toLowerCase()),
          'Recovery original video does not match reviewed source evidence',
        );
      }
      const q = mf.quality && mf.quality.quality;
      const targets = {
        30: 7,
        31: 19,
        7: 7,
        19: 19,
        3: 3,
        15: 15,
        18: 18,
        17: 17,
      };
      check(
        q && targets[q.id],
        'Unsupported original quality; manual classification required',
      );
      const expectedResolution = [31, 19, 18, 17].includes(q.id) ? 2160 : 1080;
      // Cropped encodes retain their resolution class; require original pixel dimensions.
      check(
        context.originalVideo &&
          video.width === context.originalVideo.width &&
          video.height === context.originalVideo.height,
        'Output dimensions differ from original; manual quality review required',
      );
      check(
        video.width > 0 &&
          video.height > 0 &&
          q.resolution === expectedResolution,
        'Unexpected resolution class',
      );
      const qualityNames = {
        7: 'Bluray-1080p',
        19: 'Bluray-2160p',
        3: 'WEBDL-1080p',
        15: 'WEBRip-1080p',
        18: 'WEBDL-2160p',
        17: 'WEBRip-2160p',
      };
      const copiedVideo =
        intentionalUhdCopy ||
        (approved &&
          approval.flags.low_bitrate_skip === true &&
          !context.videoEncodingConfirmed);
      const targetId = targets[q.id];
      const quality = copiedVideo
        ? JSON.parse(JSON.stringify(mf.quality))
        : {
            quality: {
              id: targetId,
              name: qualityNames[targetId],
              source: q.source,
              resolution: q.resolution,
              modifier: 'none',
            },
            revision: mf.quality.revision || {
              version: 1,
              real: 0,
              isRepack: false,
            },
          };
      // Remux classification changes only when video was encoded in this flow.
      check(
        ![30, 31].includes(q.id) ||
          copiedVideo ||
          context.videoEncodingConfirmed,
        'Remux requires confirmed video encoding before reclassification',
      );
      originalIdentity = await fileIdentity(source, cfg.source);
      const originalStat = await regular(source, cfg.source);
      if (intentionalUhdCopy) {
        const originalFingerprint = [
          originalStat.dev,
          originalStat.ino,
          originalStat.size,
          originalStat.mtimeMs,
          originalStat.ctimeMs,
        ].join(':');
        check(
          originalFingerprint === copy.fingerprint,
          'UHD original changed after video verification',
        );
      }
      check(
        originalStat.size === mf.size,
        'Original on disk differs from Radarr size',
      );
      const backupDir = path.join(cfg.backups, String(movieId), String(mf.id));
      await fsp.mkdir(backupDir, { recursive: true });
      const backup = path.join(backupDir, path.basename(source));
      log(
        `Backing up original to ${backup}. Original-sized free space is required.`,
      );
      // Never overwrite an existing backup, including an incomplete one.
      try {
        await fsp.copyFile(source, backup, fs.constants.COPYFILE_EXCL);
      } catch (e) {
        if (e.code !== 'EEXIST') throw e;
      }
      const backupIdentity = await fileIdentity(backup, cfg.backups);
      log('Verifying original and backup with SHA-256.');
      const originalHash = await hashStable(
        source,
        cfg.source,
        originalIdentity,
      );
      check(
        (await hashStable(backup, cfg.backups, backupIdentity)) ===
          originalHash,
        'Original backup mismatch; import blocked',
      );
      verifiedBackup = {
        path: backup,
        sha256: originalHash,
        identity: backupIdentity,
      };
      journal = {
        version: 1,
        movieId,
        source,
        staged,
        stagedHash,
        size: stagedStat.size,
        video,
        originalFileId: mf.id,
        originalHash,
        backup,
        quality,
        qualityProfileId: movie.qualityProfileId,
        languages: context.languages,
        releaseGroup: mf.releaseGroup || '',
        phase: 'prepared',
      };
      check(
        journal.languages.length > 0,
        'No supported audio language tags; review required',
      );
      await save();
    }
    if (journal.phase === 'prepared') {
      movie = await api('GET', `/movie/${movieId}`);
      check(
        movie.hasFile &&
          movie.movieFile &&
          movie.movieFile.id === journal.originalFileId,
        'Original file changed since backup',
      );
      check(
        movie.qualityProfileId === journal.qualityProfileId,
        'Quality profile changed during import preparation',
      );
      check(
        matchesMovie(movie) &&
          (movie.movieFile.path ||
            path.join(movieFolder, movie.movieFile.relativePath || '')) ===
            appOriginal,
        'Original movie folder or file path changed since backup',
      );
      if (!verifiedBackup) {
        log(
          'Reverifying original and backup from a prepared journal with SHA-256.',
        );
        originalIdentity = await fileIdentity(source, cfg.source);
        const backupIdentity = await fileIdentity(journal.backup, cfg.backups);
        check(
          (await hashStable(source, cfg.source, originalIdentity)) ===
            journal.originalHash &&
            (await hashStable(journal.backup, cfg.backups, backupIdentity)) ===
              journal.originalHash,
          'Original/backup changed; import blocked',
        );
        verifiedBackup = {
          path: journal.backup,
          sha256: journal.originalHash,
          identity: backupIdentity,
        };
      }
      // Confirm Radarr sees this exact staging file. Do not pass movieId: it changes GET semantics.
      const previews = await api(
        'GET',
        `/manualimport?folder=${encodeURIComponent(path.dirname(appStaged))}&filterExistingFiles=false`,
      );
      check(Array.isArray(previews), 'Invalid Radarr staging preview response');
      const matchesStagedPath = previews.filter((p) => p?.path === appStaged);
      check(
        matchesStagedPath.length === 1,
        'Radarr staging preview did not match the exact staged path',
      );
      const [preview] = matchesStagedPath;
      check(
        preview.size === journal.size,
        'Radarr staging preview size did not match the staged file',
      );
      const rejections = preview.rejections ?? [];
      check(
        Array.isArray(rejections),
        'Invalid Radarr staging preview rejections',
      );

      // Folder-only previews can leave the movie unset even for a tagged file.
      // Recover only that association, using the already-verified original file
      // and one matching TMDb ID in each filename. Keep the GET folder-scoped.
      const filenameTmdbIds = (file) =>
        [...path.basename(file).matchAll(/\{tmdb-(\d+)\}/gi)].map((m) =>
          Number(m[1]),
        );
      const originalIds = filenameTmdbIds(appOriginal);
      const stagedIds = filenameTmdbIds(appStaged);
      const resolveUnknownMovie =
        preview.movie == null &&
        rejections.length === 1 &&
        rejections[0]?.reason === 'Unknown Movie' &&
        Number.isSafeInteger(movie.tmdbId) &&
        movie.tmdbId > 0 &&
        originalIds.length === 1 &&
        originalIds[0] === movie.tmdbId &&
        stagedIds.length === 1 &&
        stagedIds[0] === movie.tmdbId;
      check(
        preview.movie?.id === movieId || resolveUnknownMovie,
        'Radarr staging preview did not identify the verified movie',
      );

      const isCustomFormatUpgradeRejection = (r) =>
        r &&
        r.type === 'permanent' &&
        typeof r.reason === 'string' &&
        /^Not a Custom Format upgrade for existing movie file\(s\)\. New: .+ do not improve on Existing: .+$/.test(
          r.reason,
        );

      const relevantRejections = resolveUnknownMovie ? [] : rejections;
      const blockingRejections = relevantRejections.filter(
        (r) => !isCustomFormatUpgradeRejection(r),
      );

      check(
        blockingRejections.length === 0,
        `Radarr preview blocked: ${JSON.stringify(blockingRejections)}`,
      );

      if (resolveUnknownMovie)
        log(
          'Verified unassigned preview for Radarr movie ' +
            movieId +
            ' by exact original path and filename TMDb IDs.',
        );
      for (const rejection of relevantRejections) {
        log(
          `Allowing custom-format upgrade rejection for verified Tdarr replacement: ${rejection.reason}`,
        );
      }
      log('Verifying staged file with SHA-256 before submission.');
      const stagedIdentity = await fileIdentity(staged, cfg.stage);
      check(
        (await hashStable(staged, cfg.stage, stagedIdentity)) ===
          journal.stagedHash,
        'Staged file changed before submission',
      );
      verifiedStaged = {
        path: staged,
        sha256: journal.stagedHash,
        identity: stagedIdentity,
      };
      check(
        (await fileIdentity(source, cfg.source)) === originalIdentity &&
          (await fileIdentity(journal.backup, cfg.backups)) ===
            verifiedBackup.identity,
        'Original/backup changed; import blocked',
      );
      journal.phase = 'submitting';
      await save();
      const command = await api('POST', '/command', {
        name: 'ManualImport',
        importMode: 'copy',
        files: [
          {
            path: appStaged,
            folderName: path.basename(movie.path),
            movieId,
            quality: journal.quality,
            languages: journal.languages,
            releaseGroup: journal.releaseGroup,
            indexerFlags: 0,
          },
        ],
      });
      check(
        command && Number.isInteger(command.id),
        'Command response missing ID; inspect Radarr before retry',
      );
      journal.commandId = command.id;
      journal.phase = 'submitted';
      await save();
      log(`Submitted ManualImport command ${command.id}.`);
    }
    if (journal.phase === 'submitted') {
      // Budget for a UHD copy across mounts at 8 MiB/s plus 15 minutes.
      const waitMs = source.startsWith(cfg.source + '/uhd/')
        ? Math.min(
            4 * 60 * 60 * 1000,
            Math.max(
              cfg.waitMs,
              15 * 60 * 1000 +
                Math.ceil(stagedStat.size / (8 * 1024 * 1024)) * 1000,
            ),
          )
        : cfg.waitMs;
      const deadline = Date.now() + waitMs;
      log(
        `Waiting up to ${waitMs / 1000} seconds for command ${journal.commandId}.`,
      );
      let lastMessage = '';
      while (true) {
        const cmd = await api('GET', `/command/${journal.commandId}`);
        const message = `${cmd.status}: ${cmd.message || ''}`;
        if (message !== lastMessage) {
          log(`Command ${journal.commandId}: ${message}`);
          lastMessage = message;
        }
        if (cmd.status === 'completed') break;
        check(
          !['failed', 'aborted', 'cancelled', 'orphaned'].includes(cmd.status),
          'Import command failed; keep staging and backup, inspect Radarr',
        );
        check(
          Date.now() < deadline,
          'Import polling timed out; leave staged file in place. Journal retains command ID for resuming.',
        );
        await new Promise((r) => setTimeout(r, 10000));
      }
      journal.phase = 'imported';
      await save();
    }
    check(
      ['imported', 'verified', 'finished'].includes(journal.phase),
      'Unrecognized journal phase',
    );
    movie = await api('GET', `/movie/${movieId}`);
    const mf = movie.movieFile;
    check(
      movie.hasFile &&
        mf &&
        mf.id !== journal.originalFileId &&
        mf.size === journal.size,
      'Imported record does not match replacement',
    );
    check(
      movie.qualityProfileId === journal.qualityProfileId,
      'Movie quality profile changed; review before unmonitoring',
    );
    check(
      mf.quality.quality.id === journal.quality.quality.id,
      'Imported quality mismatch',
    );
    const mi = mf.mediaInfo || {};
    check(
      mi.resolution === `${journal.video.width}x${journal.video.height}`,
      'Imported dimensions mismatch',
    );
    const codec = String(mi.videoCodec || '')
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');
    // check((journal.video.codec === 'hevc' ? ['hevc','h265'] : ['avc','h264']).includes(codec), 'Imported video codec mismatch');
    check(
      (journal.video.codec === 'hevc'
        ? ['hevc', 'h265', 'x265']
        : ['avc', 'h264', 'x264']
      ).includes(codec),
      `Imported video codec mismatch: expected ${journal.video.codec}, Radarr reported ${mi.videoCodec}`,
    );
    const destination = mf.path || path.join(movie.path, mf.relativePath || '');
    check(
      matchesMovie(movie) && inside(movieFolder, destination),
      'Imported file outside verified movie folder',
    );
    const localDestination = map(destination, cfg.appSource, cfg.source);
    await regular(localDestination, cfg.source);
    log('Verifying imported file against staged SHA-256.');
    check(
      (await hash(localDestination)) === journal.stagedHash,
      'Imported bytes do not match staged encode',
    );
    journal.phase = 'verified';
    journal.importedFileId = mf.id;
    journal.destination = localDestination;
    await save();
    const readMovie = () => api('GET', `/movie/${movieId}`);
    const sameImportedFile = (record) => {
      const file = record?.movieFile;
      return (
        matchesMovie(record) &&
        record.hasFile &&
        file?.id === mf.id &&
        file.size === journal.size &&
        file.quality?.quality?.id === journal.quality.quality.id &&
        record.qualityProfileId === journal.qualityProfileId &&
        (file.path || path.join(record.path, file.relativePath || '')) ===
          destination
      );
    };
    movie = await readMovie();
    check(sameImportedFile(movie), 'Movie changed before unmonitoring');
    user.radarr_import_result = {
      movieId,
      commandId: journal.commandId,
      fileId: mf.id,
      destination: localDestination,
      backup: journal.backup,
    };
    if (movie.monitored && useNativeNotify) {
      // Mirror the merged v3 Radarr lookup. Verify the original and the final-name fallback.
      async function resolveNativeMovie(file) {
        const tmdb = /\{tmdb-(\d+)\}/i.exec(file)?.[1];
        const imdb = /\b(?:tt|nm|co|ev|ch|ni)\d{7,10}?\b/i.exec(file)?.[0];
        if (tmdb || imdb) {
          const term = tmdb ? `tmdb:${tmdb}` : `imdb:${imdb}`;
          const match = (await api('GET', `/movie/lookup?term=${term}`))?.[0]
            ?.id;
          if (match != null && Number(match) !== -1) return Number(match);
        }
        const title = path.basename(file).split('.').slice(0, -1).join('.');
        return Number(
          (await api('GET', `/parse?title=${encodeURIComponent(title)}`))?.movie
            ?.id ?? -1,
        );
      }
      const originalMovieId = await resolveNativeMovie(
        args.originalLibraryFile?._id || '',
      );
      const finalMovieId = await resolveNativeMovie(localDestination);
      check(
        (originalMovieId === movieId || originalMovieId === -1) &&
          finalMovieId === movieId,
        'Native Notify Radarr filename lookup did not match the verified movie',
      );
      check(
        sameImportedFile(await readMovie()),
        'Imported file changed before native notification',
      );
      user.radarr_import_status = 'native_pending';
      user.radarr_notify_host = cfg.api.slice(0, -'/api/v3'.length);
      user.radarr_notify_lock_token = lockToken;
      handoff = true;
      return result(4, { ...args.inputFileObj, _id: localDestination });
    }
    if (movie.monitored)
      await api('PUT', '/movie/editor', {
        movieIds: [movieId],
        monitored: false,
      });
    movie = await readMovie();
    check(
      sameImportedFile(movie) && movie.monitored === false,
      'Final state verification failed',
    );
    journal.phase = 'finished';
    await save();
    user.radarr_import_status = 'finished';
    user.radarr_import_review = false;
    if (verifiedStaged && verifiedBackup) {
      // Only pass byte verification from this invocation to the immediate cleanup node.
      user.radarr_cleanup_verified_copies = {
        staged: verifiedStaged,
        backup: verifiedBackup,
      };
    }
    log(
      `Finished: movie ${movieId}, file ${mf.id}, unmonitored; profile preserved. Staging and backup retained.`,
    );
    return result(1);
  } catch (e) {
    user.radarr_import_status = 'review';
    user.radarr_import_review = true;
    // Never log API response bodies, request headers, or secrets.
    user.radarr_import_error = String(e.message || e)
      .split(apiKey || '\u0000')
      .join('[REDACTED]');
    log(
      `REVIEW: ${user.radarr_import_error}. Leave staged file and backup in place; do not submit another import manually.`,
    );
    return result(2);
  } finally {
    if (lock) {
      await lock.close();
      if (!handoff) await fsp.unlink(lockPath);
    }
  }
};

/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - Record and skip content exception (when enabled)
 * Node ID: ZOw6a-NGX
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Save File - Record and skip content exception (when enabled)
 */

module.exports = async (args) => {
  const fs = require('fs').promises;
  const path = require('path').posix;
  const crypto = require('crypto');
  args.variables = args.variables || {};
  const u = (args.variables.user = args.variables.user || {});
  const lib = (args.userVariables || {}).library || {};
  const enabled =
    String(lib.skip_record_enabled).toLowerCase() === 'true' &&
    String(lib.test_mode).toLowerCase() !== 'true';
  const root = '/sanitized/tdarr/media/transcoded/movies/.tdarr-skip-records';
  const state = '/sanitized/tdarr/media/transcoded/movies/.tdarr-import-state';
  const policy = 'skip-record-v1';
  const check = (ok, text) => {
    if (!ok) throw new Error(text);
  };
  const inside = (base, p) =>
    typeof p === 'string' &&
    p.startsWith(base + '/') &&
    path.normalize(p) === p;
  const identity = (s) =>
    [s.dev, s.ino, s.size, s.mtimeMs, s.ctimeMs].join(':');
  const keyFor = (source) =>
    crypto.createHash('sha256').update(source).digest('hex');
  const result = (n, file = args.inputFileObj) => ({
    outputFileObj: file,
    outputNumber: n,
    variables: args.variables,
  });
  async function readJSON(p) {
    try {
      const s = await fs.lstat(p);
      check(
        s.isFile() && !s.isSymbolicLink() && s.size < 2 * 1024 * 1024,
        'Invalid record: ' + p,
      );
      return JSON.parse(await fs.readFile(p, 'utf8'));
    } catch (e) {
      if (e.code === 'ENOENT') return null;
      throw e;
    }
  }
  async function regular(p, base) {
    check(inside(base, p), 'Path outside expected directory: ' + p);
    const s = await fs.lstat(p);
    check(
      s.isFile() && !s.isSymbolicLink() && s.size > 0,
      'Expected nonempty regular file: ' + p,
    );
    check((await fs.realpath(p)) === p, 'Symlinked path refused: ' + p);
    return s;
  }
  async function importGuard(source) {
    let names;
    try {
      names = await fs.readdir(state);
    } catch (e) {
      if (e.code === 'ENOENT') return;
      throw e;
    }
    for (const name of names.filter((n) => /^\d+\.json$/.test(n))) {
      const j = await readJSON(path.join(state, name));
      if (!j) continue;
      check(typeof j.source === 'string', 'Malformed import journal: ' + name);
      if (
        path.dirname(j.source) !== path.dirname(source) &&
        j.destination !== source
      )
        continue;
      check(
        j.version === 1 && j.phase === 'finished' && j.cleanup?.completedAt,
        'Import recovery/cleanup pending: ' +
          name +
          '; resume that job before a full rerun',
      );
    }
  }
  async function saveJSON(p, data) {
    await fs.mkdir(root, { recursive: true });
    check(
      (await fs.realpath(root)) === root,
      'Symlinked record directory refused',
    );
    const temp = p + '.' + crypto.randomBytes(8).toString('hex') + '.tmp';
    const h = await fs.open(temp, 'wx', 0o600);
    try {
      await h.writeFile(JSON.stringify(data, null, 2) + '\n');
      await h.sync();
    } finally {
      await h.close();
    }
    await fs.rename(temp, p);
  }
  const source = String((args.originalLibraryFile || {})._id || '');
  if (!enabled || !inside('/sanitized/tdarr/media/movies', source))
    return result(2);
  try {
    check(
      u.skip_record_context?.version === 1 &&
        u.skip_record_context.source === source,
      'Missing input preflight; restart only after checking existing import journals',
    );
    await importGuard(source);
    check(
      !u.radarr_import_result &&
        !u.radarr_import_context &&
        !u.radarr_review_pending,
      'Import/review recovery context exists; automatic discard refused',
    );
    const kept = await regular(source, '/sanitized/tdarr/media/movies');
    const candidate = String((args.inputFileObj || {})._id || '');
    check(candidate !== source, 'Candidate is the original file');
    // Only delete a current candidate in Tdarr cache, never staged/review/library media.
    const cacheRoot = String(
      lib.skip_record_cache_root || '/sanitized/tdarr/cache',
    ).replace(/\/$/, '');
    check(
      path.isAbsolute(cacheRoot) &&
        path.normalize(cacheRoot) === cacheRoot &&
        cacheRoot !== '/' &&
        !cacheRoot.startsWith('/sanitized/tdarr/media'),
      'Invalid cache root',
    );
    check(
      inside(cacheRoot, candidate) &&
        /^tdarr-workDir[^/]*\/[^/]+\/.+/.test(
          candidate.slice(cacheRoot.length + 1),
        ),
      'Candidate is not in an expected Tdarr work directory; retained: ' +
        candidate,
    );
    const rejected = await regular(candidate, cacheRoot);
    check(
      !(kept.dev === rejected.dev && kept.ino === rejected.ino),
      'Candidate is linked to original',
    );
    const flags = Object.fromEntries(
      [
        'audio_review',
        'error_duration',
        'error_too_small',
        'low_bitrate_skip',
        'force_timescale',
      ].map((k) => [k, String(u[k]).toLowerCase() === 'true']),
    );
    const reasons = Object.keys(flags).filter((k) => flags[k]);
    if (Array.isArray(u.audio_plan?.reviewReasons))
      reasons.push(...u.audio_plan.reviewReasons.map(String));
    check(
      reasons.length > 0,
      'No content-review reason found; candidate retained',
    );
    const p = path.join(root, keyFor(source) + '.json');
    const r = {
      version: 1,
      policy,
      status: 'discard_pending',
      source,
      sourceIdentity: identity(kept),
      sourceSize: kept.size,
      candidate,
      candidateSize: rejected.size,
      ratioPercent: (100 * rejected.size) / kept.size,
      reasons: [...new Set(reasons)],
      flags,
      recordedAt: new Date().toISOString(),
    };
    await saveJSON(p, r); // Record intent before deleting anything.
    check(
      identity(await regular(source, '/sanitized/tdarr/media/movies')) ===
        identity(kept),
      'Original changed; discard stopped',
    );
    check(
      identity(await regular(candidate, cacheRoot)) === identity(rejected),
      'Candidate changed; discard stopped',
    );
    await fs.unlink(candidate);
    r.status = 'skipped';
    r.discardedAt = new Date().toISOString();
    await saveJSON(p, r);
    u.skip_record_status = 'skipped';
    u.skip_record_path = p;
    args.jobLog(
      '[Skip record] Original retained; rejected candidate deleted. Reasons: ' +
        r.reasons.join(', ') +
        '. Record: ' +
        p,
    );
    return result(1, args.originalLibraryFile);
  } catch (e) {
    u.skip_record_error = String(e.message);
    args.jobLog(
      '[Skip record] STOP: ' +
        e.message +
        '; inspect record and remaining files.',
    );
    return result(3);
  }
};

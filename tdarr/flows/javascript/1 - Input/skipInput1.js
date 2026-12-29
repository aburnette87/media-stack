/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 1 - Input
 * Node: Input File - Import recovery guard and skip records 🧮
 * Node ID: skipInput1
 * Source: tdarr/flows/baseline/1 - Input.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Input File - Import recovery guard and skip records 🧮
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
  const source = String((args.inputFileObj || {})._id || '');
  if (
    !inside('/sanitized/tdarr/media/movies', source) ||
    String(lib.test_mode).toLowerCase() === 'true'
  )
    return result(1);
  try {
    await importGuard(source);
    if (!enabled) return result(1);
    const current = await regular(source, '/sanitized/tdarr/media/movies');
    const p = path.join(root, keyFor(source) + '.json');
    const r = await readJSON(p);
    if (r) {
      check(
        r.version === 1 && r.policy === policy && r.source === source,
        'Unknown skip record: ' + p,
      );
      check(r.status === 'skipped', 'Skip cleanup needs attention: ' + p);
      if (r.sourceIdentity === identity(current)) {
        u.skip_record_status = 'previously_skipped';
        args.jobLog(
          '[Skip record] Previously skipped: ' +
            r.reasons.join(', ') +
            '. Record: ' +
            p,
        );
        return result(2);
      }
      args.jobLog(
        '[Skip record] Source changed; allowing a new attempt. Previous record retained until outcome.',
      );
    }
    u.skip_record_context = { version: 1, source, policy };
    return result(1);
  } catch (e) {
    args.jobLog('[Skip record] STOP: ' + e.message);
    u.skip_record_error = String(e.message);
    return result(3);
  }
};

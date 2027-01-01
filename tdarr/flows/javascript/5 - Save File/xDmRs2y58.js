/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - JS Radarr verified cleanup 🧮
 * Node ID: xDmRs2y58
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Save File - JS Radarr verified cleanup 🧮
 * Custom Function 1.0.0: 1 = cleaned/done, 2 = stop and inspect.
 * Accept importer success or native notification success. Retry cleanup failures here.
 */

module.exports = async (args) => {
  const fs = require('fs'),
    fsp = fs.promises,
    path = require('path').posix;
  const crypto = require('crypto'),
    http = require('http'),
    https = require('https');
  const root = '/sanitized/tdarr/media/transcoded/movies',
    library = '/sanitized/tdarr/media/movies';
  const state = root + '/.tdarr-import-state',
    backups = root + '/.tdarr-original-backups';
  args.variables = args.variables || {};
  const u = (args.variables.user = args.variables.user || {});
  const verifiedCopies = u.radarr_cleanup_verified_copies;
  delete u.radarr_cleanup_verified_copies;
  const lib = (args.userVariables || {}).library || {};
  const key = String(process.env.RADARR_API_KEY || '');
  const check = (v, m) => {
    if (!v) throw new Error(m);
  };
  const inside = (r, p) =>
    typeof p === 'string' && p.startsWith(r + '/') && path.normalize(p) === p;
  const log = (m) => args.jobLog('[Radarr cleanup] ' + m);
  let out = args.inputFileObj,
    lock,
    lockPath,
    j,
    journalPath;
  const result = (n) => ({
    outputFileObj: out,
    outputNumber: n,
    variables: args.variables,
  });
  const ident = (s) => [s.dev, s.ino, s.size, s.mtimeNs, s.ctimeNs].join(':');
  async function regular(p, r, missing = false) {
    check(inside(r, p), 'Path outside allowed root');
    let s;
    try {
      s = await fsp.lstat(p, { bigint: true });
    } catch (e) {
      if (missing && e.code === 'ENOENT') return null;
      throw e;
    }
    check(
      s.isFile() && !s.isSymbolicLink() && s.size > 0,
      'Expected regular file: ' + p,
    );
    const [real, base] = await Promise.all([fsp.realpath(p), fsp.realpath(r)]);
    check(inside(base, real), 'File resolves outside allowed root');
    return s;
  }
  const hash = (p) =>
    new Promise((resolve, reject) => {
      const h = crypto.createHash('sha256'),
        s = fs.createReadStream(p);
      s.on('error', reject);
      s.on('data', (b) => h.update(b));
      s.on('end', () => resolve(h.digest('hex')));
    });
  async function api() {
    return new Promise((resolve, reject) => {
      const url = new URL(
        'http://manager-1.invalid/radarr/api/v3/movie/' + j.movieId,
      );
      const req = (url.protocol === 'https:' ? https : http).get(
        url,
        { headers: { 'X-Api-Key': key } },
        (res) => {
          let data = '';
          res.on('data', (b) => {
            data += b;
            if (data.length > 4 * 1024 * 1024)
              req.destroy(new Error('Response too large'));
          });
          res.on('error', reject);
          res.on('end', () => {
            try {
              check(res.statusCode === 200, 'Radarr HTTP ' + res.statusCode);
              resolve(JSON.parse(data));
            } catch (e) {
              reject(e);
            }
          });
        },
      );
      const t = setTimeout(
        () => req.destroy(new Error('Radarr timeout')),
        30000,
      );
      req.on('close', () => clearTimeout(t));
      req.on('error', reject);
    });
  }
  async function verifyRecord() {
    const m = await api(),
      f = m.movieFile;
    check(
      m.id === j.movieId &&
        m.hasFile &&
        f &&
        f.id === j.importedFileId &&
        m.monitored === false &&
        m.qualityProfileId === j.qualityProfileId,
      'Radarr identity/profile/monitoring changed',
    );
    check(
      f.size === j.size && f.quality?.quality?.id === j.quality.quality.id,
      'Radarr size/quality changed',
    );
    const p = f.path || path.join(m.path, f.relativePath || '');
    check(
      inside('/sanitized/manager/movies', p) &&
        library + p.slice('/sanitized/manager/movies'.length) === j.destination,
      'Radarr destination changed',
    );
  }
  async function save() {
    const p = journalPath + '.cleanup.tmp',
      f = await fsp.open(p, 'w', 0o600);
    try {
      await f.writeFile(JSON.stringify(j, null, 2));
      await f.sync();
    } finally {
      await f.close();
    }
    await fsp.rename(p, journalPath);
  }
  try {
    check(
      String(lib.test_mode).toLowerCase() !== 'true' &&
        String(lib.radarr_import_enabled).toLowerCase() === 'true',
      'Cleanup requires live import enabled',
    );
    const r = u.radarr_import_result;
    const nativePending = u.radarr_import_status === 'native_pending';
    check(
      (nativePending || u.radarr_import_status === 'finished') &&
        r &&
        Number.isSafeInteger(r.movieId) &&
        r.movieId > 0,
      'Verified importer result required',
    );
    check(key, 'RADARR_API_KEY missing');
    lockPath = state + '/' + r.movieId + '.lock';
    if (nativePending) {
      const owner = JSON.parse(await fsp.readFile(lockPath, 'utf8'));
      check(
        owner.movieId === r.movieId &&
          typeof owner.lockToken === 'string' &&
          owner.lockToken === u.radarr_notify_lock_token,
        'Native notification lock ownership changed',
      );
      lock = await fsp.open(lockPath, 'r');
    } else {
      lock = await fsp.open(lockPath, 'wx', 0o600);
    }
    journalPath = state + '/' + r.movieId + '.json';
    await regular(journalPath, state);
    j = JSON.parse(await fsp.readFile(journalPath, 'utf8'));
    check(
      j.version === 1 &&
        j.phase === (nativePending ? 'verified' : 'finished') &&
        j.movieId === r.movieId &&
        j.importedFileId === r.fileId &&
        j.destination === r.destination &&
        j.backup === r.backup,
      'Finished journal/result mismatch',
    );
    check(
      inside(library, j.source) &&
        inside(library, j.destination) &&
        inside(root, j.staged),
      'Invalid journal paths',
    );
    check(
      !j.staged
        .slice(root.length + 1)
        .split('/')
        .some((x) => x.startsWith('.')),
      'Reserved staging path',
    );
    check(
      Number.isSafeInteger(j.originalFileId) && j.originalFileId > 0,
      'Invalid original ID',
    );
    check(
      j.backup ===
        path.join(
          backups,
          String(j.movieId),
          String(j.originalFileId),
          path.basename(j.source),
        ),
      'Unexpected backup path',
    );
    check(
      /^[a-f0-9]{64}$/.test(j.stagedHash) &&
        /^[a-f0-9]{64}$/.test(j.originalHash),
      'Missing journal hashes',
    );
    check(
      [j.staged, j.destination].includes(args.inputFileObj._id),
      'Job input does not match journal',
    );
    await verifyRecord();
    log('Verifying permanent library file SHA-256.');
    const kept = await regular(j.destination, library);
    check(
      Number(kept.size) === j.size &&
        (await hash(j.destination)) === j.stagedHash,
      'Permanent file hash mismatch',
    );
    check(
      ident(await regular(j.destination, library)) === ident(kept),
      'Permanent file changed during verification',
    );
    if (nativePending) {
      await verifyRecord();
      j.phase = 'finished';
      await save();
      u.radarr_import_status = 'finished';
      u.radarr_import_review = false;
      delete u.radarr_notify_lock_token;
    }
    // Return the surviving file even if cleanup subsequently needs attention.
    out = {
      ...out,
      _id: j.destination,
      file: j.destination,
      fileNameWithoutExtension: path.basename(
        j.destination,
        path.extname(j.destination),
      ),
      statSync: {
        ...out.statSync,
        size: Number(kept.size),
        mtimeMs: Number(kept.mtimeNs) / 1e6,
        ctimeMs: Number(kept.ctimeNs) / 1e6,
        nlink: Number(kept.nlink),
      },
    };
    if (out.ffProbeData)
      out.ffProbeData = {
        ...out.ffProbeData,
        format: { ...out.ffProbeData.format, filename: j.destination },
      };
    const candidates = [];
    for (const [name, p, r, h] of [
      ['staged', j.staged, root, j.stagedHash],
      ['backup', j.backup, backups, j.originalHash],
    ]) {
      const s = await regular(p, r, true);
      if (!s) {
        check(
          j.cleanup?.startedAt,
          'Missing cleanup target without prior cleanup intent: ' + name,
        );
        continue;
      }
      const verified = verifiedCopies?.[name];
      if (
        !nativePending &&
        !j.cleanup &&
        verified?.path === p &&
        verified.sha256 === h &&
        verified.identity === ident(s)
      ) {
        log(
          'Reusing importer SHA-256 verification for unchanged ' + name + '.',
        );
      } else {
        log('Verifying ' + name + ' before deletion.');
        check((await hash(p)) === h, 'Changed ' + name + '; retained');
        check(
          ident(await regular(p, r)) === ident(s),
          'Target changed during hash',
        );
      }
      candidates.push({ name, p, r, s });
    }
    await verifyRecord();
    j.cleanup = j.cleanup || {
      version: 1,
      startedAt: new Date().toISOString(),
      removed: [],
    };
    check(
      j.cleanup.version === 1 && Array.isArray(j.cleanup.removed),
      'Unknown cleanup record',
    );
    await save(); // Durable intent permits resuming after unlink but before journal save.
    for (const c of candidates) {
      check(
        ident(await regular(j.destination, library)) === ident(kept),
        'Permanent file changed; cleanup stopped',
      );
      await verifyRecord();
      check(
        ident(await regular(c.p, c.r)) === ident(c.s),
        'Cleanup target changed',
      );
      await fsp.unlink(c.p);
      if (!j.cleanup.removed.includes(c.name)) j.cleanup.removed.push(c.name);
      await save();
      log('Removed ' + c.name + ': ' + c.p);
    }
    j.cleanup.completedAt = new Date().toISOString();
    await save();
    for (const dir of new Set([
      path.dirname(j.staged),
      path.dirname(j.backup),
    ])) {
      try {
        await fsp.rmdir(dir);
      } catch (e) {
        if (!['ENOENT', 'ENOTEMPTY', 'EEXIST'].includes(e.code))
          log('Empty-directory cleanup skipped: ' + e.code);
      }
    }
    u.radarr_cleanup_status = 'finished';
    delete u.radarr_cleanup_error;
    log(
      'Finished: permanent library file retained; staging and backup removed; journal retained.',
    );
    return result(1);
  } catch (e) {
    u.radarr_cleanup_status = 'attention';
    u.radarr_cleanup_error = String(e.message || e)
      .split(key || '\u0000')
      .join('[REDACTED]');
    if (u.radarr_import_status === 'native_pending') {
      u.radarr_import_status = 'review';
      u.radarr_import_review = true;
    }
    log(
      'STOP: ' +
        u.radarr_cleanup_error +
        '. Preserve staging and backup; inspect the journal before retrying.',
    );
    return result(2);
  } finally {
    if (lock) {
      await lock.close();
      await fsp.unlink(lockPath);
    }
  }
};

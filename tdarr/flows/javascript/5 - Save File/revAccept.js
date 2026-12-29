/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - Approved review to staging
 * Node ID: revAccept
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Save File - Approved review to staging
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

  const pending = u.radarr_review_pending;
  check(
    pending &&
      pending.reviewed === args.inputFileObj._id &&
      pending.source === u.radarr_import_context.source,
    'Review context missing or changed',
  );
  check(
    JSON.stringify(pending.flags) === JSON.stringify(flags()),
    'Review reasons changed after review preparation',
  );
  check(
    (await hash(pending.reviewed)) === pending.sha256,
    'Reviewed file changed; approval is stale',
  );
  const lib = (args.userVariables || {}).library || {};
  check(
    String(lib.radarr_import_enabled).toLowerCase() === 'true' &&
      String(lib.test_mode).toLowerCase() !== 'true',
    'Enable Radarr import and disable test_mode before accepting',
  );
  const dest =
    '/sanitized/tdarr/media/transcoded/movies/' +
    path.relative(
      '/sanitized/tdarr/media/transcoded_review/movies',
      pending.reviewed,
    );
  check(
    dest.startsWith('/sanitized/tdarr/media/transcoded/movies/') &&
      path.normalize(dest) === dest,
    'Invalid staging destination',
  );
  await fsp.mkdir(path.dirname(dest), { recursive: true });
  try {
    await fsp.copyFile(pending.reviewed, dest, fs.constants.COPYFILE_EXCL);
  } catch (e) {
    if (e.code !== 'EEXIST') throw e;
  }
  check(
    (await hash(dest)) === pending.sha256,
    'Staging collision or copy mismatch; review file retained',
  );
  // Approval is tied to content and its original source, never a blanket flag reset.
  u.radarr_review_approval = { ...pending, staged: dest };
  await fsp.unlink(pending.reviewed);
  args.jobLog(
    '[Radarr review] Accepted content moved to staging; backup/import/verification follow.',
  );
  return result(1, { _id: dest });
};

/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - Native notification failed
 * Node ID: radNotifyErr
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

module.exports = async (args) => {
  const fs = require('fs').promises;
  const u = args.variables.user;
  const movieId = u?.radarr_import_result?.movieId;
  if (
    u?.radarr_import_status !== 'native_pending' ||
    !Number.isSafeInteger(movieId) ||
    movieId <= 0
  ) {
    throw new Error(
      'Verified import required to release native notification lock',
    );
  }
  const lockPath =
    '/sanitized/tdarr/media/transcoded/movies/.tdarr-import-state/' +
    movieId +
    '.lock';
  const owner = JSON.parse(await fs.readFile(lockPath, 'utf8'));
  if (
    owner.movieId !== movieId ||
    typeof owner.lockToken !== 'string' ||
    owner.lockToken !== u.radarr_notify_lock_token
  ) {
    throw new Error('Native notification lock ownership changed');
  }
  await fs.unlink(lockPath);
  delete u.radarr_notify_lock_token;
  u.radarr_import_status = 'review';
  u.radarr_import_review = true;
  return {
    outputFileObj: { ...args.inputFileObj, _id: owner.staged },
    outputNumber: 1,
    variables: args.variables,
  };
};

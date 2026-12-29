/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - Retry import only (maximum 3 retries)
 * Node ID: radRetry1
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Save File - Retry import only (maximum 3 retries)
 */

module.exports = async (args) => {
  const u = args.variables.user;
  u.radarr_import_retry_count = Number(u.radarr_import_retry_count || 0) + 1;
  const retry = u.radarr_import_retry_count <= 3;
  args.jobLog(
    retry
      ? 'Retrying import only; no encoding or staging move.'
      : 'Import retry limit reached; inspect job log.',
  );
  return {
    outputFileObj: args.inputFileObj,
    outputNumber: retry ? 1 : 2,
    variables: args.variables,
  };
};

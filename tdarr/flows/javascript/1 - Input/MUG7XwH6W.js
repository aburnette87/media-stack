/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 1 - Input
 * Node: Input File - JS Check Processing Marker 🧮
 * Node ID: MUG7XwH6W
 * Source: tdarr/flows/baseline/1 - Input.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Input File - JS Check Processing Marker 🧮
 * Tdarr customFunction. 1 = normal input chain; 2 = terminal processed/skip;
 * 3 = failFlow (unknown marker, missing tool, or read error).
 * Place immediately after Input File - Start, before variable/codec routing.
 */

module.exports = async (args) => {
  const path = require('path');
  const exec = require('util').promisify(require('child_process').execFile);
  const KEY = 'TDARR_PROCESSING_POLICY',
    VALUE = 'movies-v1';
  args.variables = args.variables || {};
  const u = (args.variables.user = args.variables.user || {});
  const lib = (args.userVariables || {}).library || {};
  const result = (n) => ({
    outputFileObj: args.inputFileObj,
    outputNumber: n,
    variables: args.variables,
  });
  const run = async (binary, argv) => {
    try {
      return (
        await exec(binary, argv, {
          timeout: 120000,
          maxBuffer: 16 * 1024 * 1024,
        })
      ).stdout;
    } catch (e) {
      throw new Error(
        `${path.basename(binary)} failed (${e.code || 'timeout'})`,
      );
    }
  };
  try {
    const file = String((args.inputFileObj || {})._id || '');
    if (!file.startsWith('/sanitized/tdarr/media/movies/')) return result(1);
    if (path.normalize(file) !== file) throw new Error('Unexpected movie path');
    // Read the file directly; do not trust a cached Tdarr scan.
    const data = JSON.parse(
      await run(String(lib.tdarr_ffprobe_path || 'ffprobe'), [
        '-v',
        'error',
        '-show_format',
        '-of',
        'json',
        file,
      ]),
    );
    const found = Object.entries((data.format || {}).tags || {}).filter(
      ([k]) => k.toUpperCase() === KEY,
    );
    if (found.length) {
      if (found.length !== 1 || found[0][1] !== VALUE)
        throw new Error(
          'Unknown processing policy; inspect before reprocessing',
        );
      u.tdarr_processing_policy = VALUE;
      args.jobLog(
        `[Processing marker] ${VALUE}: already processed; skipping encoding. This does not certify Radarr import status.`,
      );
      return result(2);
    }
    if (
      String(lib.test_mode).toLowerCase() !== 'true' &&
      String(lib.radarr_import_enabled).toLowerCase() === 'true'
    ) {
      await run(String(lib.tdarr_mkvextract_path || 'mkvextract'), [
        '--version',
      ]);
      await run(String(lib.tdarr_mkvpropedit_path || 'mkvpropedit'), [
        '--version',
      ]);
    }
    args.jobLog('[Processing marker] Unmarked movie; continuing normal flow.');
    return result(1);
  } catch (e) {
    u.tdarr_marker_error = String(e.message || e);
    args.jobLog(`[Processing marker] STOP: ${u.tdarr_marker_error}`);
    return result(3);
  }
};

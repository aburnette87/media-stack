/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - Movie content approval or TV staging
 * Node ID: revRoute1
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Save File - Movie content approval or TV staging
 */

module.exports = async (args) => ({
  outputFileObj: args.inputFileObj,
  outputNumber: args.variables.user.radarr_review_pending ? 1 : 2,
  variables: args.variables,
});

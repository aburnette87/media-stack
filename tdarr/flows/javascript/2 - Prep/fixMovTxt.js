/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 2 - Prep
 * Node: Prep - Convert mov_text for MKV
 * Node ID: fixMovTxt
 * Source: tdarr/flows/baseline/2 - Prep.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

module.exports = async (args) => {
  const cmd = args.variables.ffmpegCommand;
  if (!cmd || !Array.isArray(cmd.streams)) throw Error('Prep command missing');
  if (['mkv', 'matroska'].includes(String(cmd.container).toLowerCase())) {
    const kept = cmd.streams.filter((s) => !s.removed);
    kept.forEach((s, i) => {
      if (s.codec_type !== 'subtitle' || s.codec_name !== 'mov_text') return;
      s.outputArgs = [...(s.outputArgs || []), '-c:' + i, 'srt'];
      cmd.shouldProcess = true;
      args.jobLog('Prep: converting mov_text to SubRip on output ' + i);
    });
  }
  return {
    outputFileObj: args.inputFileObj,
    variables: args.variables,
    outputNumber: 1,
  };
};

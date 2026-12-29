/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 3 - Audio
 * Node: Audio - JS Activate checked command
 * Node ID: 5_SJWENb0
 * Source: tdarr/flows/baseline/3 - Audio.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Audio - JS Activate checked command
 * Tdarr Custom JS Function 1.0.0.
 * Place immediately after successful command preview, before FFmpeg Execute.
 * Activates the proposed command; does not itself execute FFmpeg.
 * Do not put Begin Command between this node and Execute.
 */

module.exports = async (args) => {
  const path = require('path');
  const user = (args.variables || {}).user || {};
  const preview = user.audio_command_preview;
  const plan = user.audio_plan;
  const inv = user.audio_inventory;
  const file = args.inputFileObj;

  const sourceFile = String(
    (args.originalLibraryFile || {})._id || (file || {})._id || '',
  );

  if (
    !preview ||
    !plan ||
    preview.schemaVersion !== 1 ||
    preview.stage !== 'command_preview_only' ||
    preview.preflightPassed !== true ||
    !Array.isArray(preview.blockingIssues) ||
    preview.blockingIssues.length ||
    plan.selectionComplete !== true ||
    !Array.isArray(plan.blockingIssues) ||
    plan.blockingIssues.length
  ) {
    throw new Error(
      'Command activation requires a complete plan and passed preflight.',
    );
  }

  if (
    !file ||
    preview.currentFile !== file._id ||
    plan.currentFile !== file._id ||
    preview.sourceFile !== sourceFile ||
    plan.sourceFile !== sourceFile ||
    preview.ffmpegPath !== args.ffmpegPath ||
    typeof plan.audioReview !== 'boolean' ||
    preview.audioReview !== plan.audioReview
  ) {
    throw new Error(
      'File, FFmpeg executable, or review state changed. Run the preview again.',
    );
  }

  if (
    !args.workDir ||
    !path.isAbsolute(args.workDir) ||
    !path.isAbsolute(sourceFile)
  ) {
    throw new Error(
      'An absolute Tdarr job-cache directory and source path are required.',
    );
  }

  const relativeSource = path.relative(
    path.resolve(args.workDir),
    path.resolve(sourceFile),
  );

  if (
    !relativeSource ||
    (!path.isAbsolute(relativeSource) &&
      relativeSource !== '..' &&
      !relativeSource.startsWith(`..${path.sep}`))
  ) {
    throw new Error(
      'Original library file is inside the job-cache directory. Check the cache configuration.',
    );
  }

  const workingFileIdentity = (filename) => {
    const { dev, ino, size, mtimeNs, ctimeNs } = require('fs').statSync(
      filename,
      { bigint: true },
    );
    return [dev, ino, size, mtimeNs, ctimeNs].join(':');
  };
  if (
    inv?.dtsProbeFileIdentity &&
    workingFileIdentity(file._id) !== inv.dtsProbeFileIdentity
  ) {
    throw new Error(
      'Working file changed since the DTS probe. Run inventory again.',
    );
  }

  const command = JSON.parse(
    JSON.stringify(preview.proposedTdarrCommand || {}),
  );

  if (
    command.init !== true ||
    command.container !== 'mkv' ||
    !Array.isArray(command.streams) ||
    !command.streams.length ||
    !Array.isArray(command.inputFiles) ||
    command.inputFiles.length ||
    !Array.isArray(command.overallInputArguments) ||
    command.overallInputArguments.length ||
    !Array.isArray(command.overallOuputArguments)
  ) {
    throw new Error(
      'Unexpected proposed command structure. Run the preview again.',
    );
  }

  const inputIndices = new Set(
    ((file.ffProbeData || {}).streams || []).map((s) => s.index),
  );

  for (const [i, s] of command.streams.entries()) {
    if (
      s.index !== i ||
      s.removed !== false ||
      !Array.isArray(s.mapArgs) ||
      s.mapArgs.length !== 2 ||
      s.mapArgs[0] !== '-map' ||
      !/^0:\d+$/.test(s.mapArgs[1]) ||
      !inputIndices.has(Number(s.mapArgs[1].slice(2))) ||
      !Array.isArray(s.outputArgs) ||
      !s.outputArgs.every((v) => typeof v === 'string') ||
      !Array.isArray(s.inputArgs) ||
      s.inputArgs.length
    ) {
      throw new Error(`Invalid command stream ${i}. Run the preview again.`);
    }
  }

  const reconstructed = [
    '-hide_banner',
    '-nostdin',
    '-n',
    '-i',
    file._id,
    ...command.streams.flatMap((s) => [...s.mapArgs, ...s.outputArgs]),
    ...command.overallOuputArguments,
    '<TDARR_CACHE_OUTPUT>.mkv',
  ];

  if (JSON.stringify(reconstructed) !== JSON.stringify(preview.previewArgs)) {
    throw new Error(
      'Proposed command no longer matches the inspected preview.',
    );
  }

  command.overallInputArguments = ['-hide_banner', '-nostdin'];

  command.shouldProcess = true;

  const variables = {
    ...(args.variables || {}),
    ffmpegCommand: command,
    user: {
      ...user,
      audio_execution_request: {
        sourceFile,
        inputFile: file._id,
        cacheWorkDir: args.workDir,
        ffmpegVersion: preview.ffmpegVersion,
        plannedAudioReview: plan.audioReview,
        activated: true,
      },
    },
  };

  args.jobLog(
    `AUDIO COMMAND ACTIVATED\n${JSON.stringify(
      variables.user.audio_execution_request,
      null,
      2,
    )}`,
  );

  return {
    outputFileObj: file,
    outputNumber: 1,
    variables,
  };
};

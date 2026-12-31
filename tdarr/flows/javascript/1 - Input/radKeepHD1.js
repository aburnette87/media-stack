/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 1 - Input
 * Node: Input - Verify retained HD file and unmonitor in Radarr
 * Node ID: radKeepHD1
 * Source: tdarr/flows/baseline/1 - Input.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

module.exports = async (args) => {
  const fs = require('fs').promises;
  const path = require('path').posix;
  const crypto = require('crypto');
  const sourceRoot = '/sanitized/tdarr/media/movies';
  const hdRoot = sourceRoot + '/hd';
  const radarrRoot = '/sanitized/manager/movies';
  const apiBase = 'http://manager-1.invalid/radarr/api/v3';
  const state = '/sanitized/tdarr/media/transcoded/movies/.tdarr-import-state';
  const records =
    '/sanitized/tdarr/media/transcoded/movies/.tdarr-skip-records';
  const lib = (args.userVariables || {}).library || {};
  const source = String(args.inputFileObj?._id || '');
  const result = (outputNumber) => ({
    outputFileObj: args.inputFileObj,
    outputNumber,
    variables: args.variables,
  });
  const enabled = (key) => String(lib[key]).toLowerCase() === 'true';
  if (
    !source.startsWith(hdRoot + '/') ||
    !enabled('skip_record_enabled') ||
    !enabled('radarr_import_enabled') ||
    enabled('test_mode')
  )
    return result(1);

  const check = (ok, message) => {
    if (!ok) throw new Error(message);
  };
  const id = (value) => Number.isSafeInteger(value) && value > 0;
  async function readRecord(file) {
    const stat = await fs.lstat(file);
    check(stat.isFile() && stat.size < 2 * 1024 * 1024, 'Invalid record file');
    return JSON.parse(await fs.readFile(file, 'utf8'));
  }
  async function sourceStat(record) {
    const stat = await fs.lstat(source);
    const identity = [
      stat.dev,
      stat.ino,
      stat.size,
      stat.mtimeMs,
      stat.ctimeMs,
    ].join(':');
    check(
      stat.isFile() &&
        stat.size > 0 &&
        stat.size === record.sourceSize &&
        identity === record.sourceIdentity &&
        (await fs.realpath(source)) === source,
      'Retained file no longer matches the skip record',
    );
    return stat;
  }
  const apiKey = process.env.RADARR_API_KEY;
  async function api(endpoint, options) {
    const response = await fetch(apiBase + endpoint, {
      ...options,
      redirect: 'error',
      signal: AbortSignal.timeout(30000),
      headers: { 'X-Api-Key': apiKey, 'Content-Type': 'application/json' },
    });
    check(response.ok, 'Radarr returned HTTP ' + response.status);
    if (!options) return response.json();
    await response.body?.cancel();
  }

  let lock;
  let lockPath;
  try {
    check(path.normalize(source) === source, 'Unexpected retained file path');
    const key = crypto.createHash('sha256').update(source).digest('hex');
    const record = await readRecord(path.join(records, key + '.json'));
    check(
      record.version === 1 &&
        record.policy === 'skip-record-v1' &&
        record.status === 'skipped' &&
        record.source === source &&
        Array.isArray(record.reasons) &&
        record.reasons.length > 0,
      'Invalid completed skip record',
    );
    if (
      record.reasons.length !== 1 ||
      record.reasons[0] !== 'low_bitrate_skip'
    ) {
      return result(1);
    }

    const stat = await sourceStat(record);
    check(apiKey, 'RADARR_API_KEY is missing from this worker');
    const radarrFile = radarrRoot + source.slice(sourceRoot.length);
    const folder = path.dirname(radarrFile);
    const tmdb = path.basename(source).match(/\{tmdb-(\d+)\}/i);
    const movies = await api('/movie');
    check(Array.isArray(movies), 'Unexpected Radarr movie list');
    const matches = movies.filter(
      (movie) => movie.path?.replace(/\/+$/, '') === folder,
    );
    check(
      matches.length === 1 && id(matches[0].id),
      'Retained folder must match one Radarr movie',
    );
    const movieId = matches[0].id;

    // Share the import lock, including when a job has a lock but no journal yet.
    await fs.mkdir(state, { recursive: true });
    lockPath = path.join(state, movieId + '.lock');
    lock = await fs.open(lockPath, 'wx', 0o600);
    await lock.writeFile(
      JSON.stringify({ movieId, source, created: new Date().toISOString() }),
    );
    let journal;
    try {
      journal = await readRecord(path.join(state, movieId + '.json'));
    } catch (error) {
      if (error.code !== 'ENOENT') throw error;
    }
    check(
      journal === undefined ||
        (journal?.version === 1 &&
          journal.phase === 'finished' &&
          journal.cleanup?.completedAt),
      'Radarr import recovery or cleanup is pending',
    );

    const readMovie = () => api('/movie/' + movieId);
    const movie = await readMovie();
    const fileId = movie?.movieFileId;
    const profileId = movie?.qualityProfileId;
    const matchesFile = (current) =>
      current?.id === movieId &&
      current.path?.replace(/\/+$/, '') === folder &&
      (!tmdb || Number(tmdb[1]) === current.tmdbId) &&
      current.hasFile === true &&
      id(profileId) &&
      current.qualityProfileId === profileId &&
      id(fileId) &&
      current.movieFileId === fileId &&
      current.movieFile?.id === fileId &&
      current.movieFile.movieId === movieId &&
      current.movieFile.path === radarrFile &&
      current.movieFile.size === stat.size;
    check(matchesFile(movie), 'Radarr does not track the exact retained file');
    await sourceStat(record);
    if (movie.monitored === false) {
      args.jobLog(
        '[Radarr retained HD] Movie ' +
          movieId +
          ' already unmonitored; retained file verified.',
      );
      return result(1);
    }

    check(movie.monitored === true, 'Invalid Radarr monitoring state');
    await api('/movie/editor', {
      method: 'PUT',
      body: JSON.stringify({ movieIds: [movieId], monitored: false }),
    });
    const updated = await readMovie();
    check(
      matchesFile(updated) && updated.monitored === false,
      'Radarr unmonitor verification failed',
    );
    await sourceStat(record);
    args.jobLog(
      '[Radarr retained HD] Unmonitored movie ' +
        movieId +
        ' with retained file ' +
        fileId +
        '.',
    );
    return result(1);
  } catch (error) {
    const message = String(error.message || error)
      .split(apiKey || '\u0000')
      .join('[REDACTED]');
    args.jobLog(
      '[Radarr retained HD] STOP: ' +
        message +
        '; inspect Radarr and the skip record.',
    );
    return result(2);
  } finally {
    if (lock) {
      await lock.close();
      await fs.unlink(lockPath);
    }
  }
};

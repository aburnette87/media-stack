import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const loadFlow = (name) => JSON.parse(readFileSync(
  new URL(`../../tdarr/flows/baseline/${name}.json`, import.meta.url), 'utf8',
));
const input = loadFlow('1 - Input');
const save = loadFlow('5 - Save File');
const node = input.flowPlugins.find(({ id }) => id === 'radKeepHD1');

function fixture() {
  const source = '/sanitized/tdarr/media/movies/hd/Fixture/Fixture {tmdb-123}.mkv';
  const mapped = source.replace('/tdarr/media/', '/manager/');
  const root = '/sanitized/tdarr/media/transcoded/movies';
  const recordPath = `${root}/.tdarr-skip-records/${crypto.createHash('sha256').update(source).digest('hex')}.json`;
  const journalPath = `${root}/.tdarr-import-state/10.json`;
  const lockPath = `${root}/.tdarr-import-state/10.lock`;
  const absent = () => Object.assign(new Error('Missing fixture file'), { code: 'ENOENT' });
  const present = () => Object.assign(new Error('Movie lock already exists'), { code: 'EEXIST' });
  const stat = { dev: 1, ino: 2, size: 3, mtimeMs: 4, ctimeMs: 5, isFile: () => true };
  const record = {
    version: 1, policy: 'skip-record-v1', status: 'skipped', source,
    sourceIdentity: '1:2:3:4:5', sourceSize: 3, reasons: ['low_bitrate_skip'],
  };
  const movie = {
    id: 10, path: path.posix.dirname(mapped), tmdbId: 123, hasFile: true,
    monitored: true, qualityProfileId: 20, movieFileId: 30,
    movieFile: { id: 30, movieId: 10, path: mapped, size: 3 },
  };
  const library = { skip_record_enabled: 'true', radarr_import_enabled: 'true', test_mode: 'false' };
  const state = { locked: false, journal: undefined, failWrite: false, ignoreWrite: false, duplicate: false };
  const writes = [];
  const reads = [];
  const logs = [];
  const fs = { promises: {
    async lstat(file) {
      if (file === source || file === recordPath || (file === journalPath && state.journal)) return stat;
      throw absent();
    },
    async readFile(file) {
      if (file === recordPath) return JSON.stringify(record);
      if (file === journalPath && state.journal) return JSON.stringify(state.journal);
      throw absent();
    },
    async realpath(file) {
      assert.equal(file, source);
      return source;
    },
    async mkdir(dir) {
      assert.equal(dir, path.posix.dirname(lockPath));
    },
    async open(file, flags) {
      assert.equal(file, lockPath);
      assert.equal(flags, 'wx');
      if (state.locked) throw present();
      state.locked = true;
      return { writeFile: async () => {}, close: async () => {} };
    },
    async unlink(file) {
      assert.equal(file, lockPath);
      assert.equal(state.locked, true);
      state.locked = false;
    },
  } };
  async function fetch(url, options) {
    const endpoint = new URL(url).pathname;
    if (endpoint === '/radarr/api/v3/movie/editor') {
      assert.equal(state.locked, true);
      assert.equal(options.method, 'PUT');
      writes.push(JSON.parse(options.body));
      if (state.failWrite) return new Response(null, { status: 500 });
      if (!state.ignoreWrite) movie.monitored = false;
      return new Response(null, { status: 200 });
    }
    reads.push(endpoint);
    if (endpoint === '/radarr/api/v3/movie') {
      return Response.json(state.duplicate ? [movie, { ...movie, id: 11 }] : [movie]);
    }
    assert.equal(endpoint, '/radarr/api/v3/movie/10');
    assert.equal(state.locked, true);
    return Response.json(movie);
  }
  const dependencies = { fs, path, crypto };
  const process = { env: { RADARR_API_KEY: 'fixture' } };
  const module = { exports: {} };
  new Function('module', 'require', 'fetch', 'process', node.inputsDB.code)(
    module, (name) => dependencies[name], fetch, process,
  );
  const args = { inputFileObj: { _id: source }, userVariables: { library }, jobLog: (message) => logs.push(message) };
  const run = async () => {
    const result = await module.exports(args);
    assert.equal(result.outputFileObj, args.inputFileObj);
    return result.outputNumber;
  };
  return { run, movie, record, library, state, args, stat, reads, writes, logs };
}

test('fresh and previously recorded skips share one completion step', () => {
  const next = (flow, source, handle) => flow.flowEdges.find(
    (edge) => edge.source === source && edge.sourceHandle === handle,
  )?.target;
  assert.equal(next(input, 'skipInput1', '2'), node.id);
  assert.equal(next(save, 'ZOw6a-NGX', '1'), 'skipSaveEnd');
  const jump = save.flowPlugins.find(({ id }) => id === next(save, 'skipSaveEnd', '1'));
  assert.equal(jump.pluginName, 'goToFlow');
  assert.deepEqual(jump.inputsDB, { flowId: input._id, pluginId: node.id });
  assert.equal(next(input, node.id, '2'), 'skipInputErr');
});

test('a sole low-bitrate skip updates only monitoring and can safely retry', async () => {
  const f = fixture();
  assert.equal(await f.run(), 1);
  assert.equal(await f.run(), 1);
  assert.equal(f.movie.monitored, false);
  assert.deepEqual(f.writes, [{ movieIds: [10], monitored: false }]);
  assert.equal(f.state.locked, false);
  assert.match(f.logs.at(-1), /already unmonitored/);
});

test('exceptions, disabled integration, test mode and UHD bypass Radarr', async () => {
  for (const change of [
    ({ record }) => { record.reasons = ['error_duration']; },
    ({ record }) => { record.reasons.push('audio_review'); },
    ({ library }) => { library.radarr_import_enabled = 'false'; },
    ({ library }) => { library.skip_record_enabled = 'false'; },
    ({ library }) => { library.test_mode = 'true'; },
    ({ args }) => { args.inputFileObj._id = args.inputFileObj._id.replace('/hd/', '/uhd/'); },
  ]) {
    const f = fixture();
    change(f);
    assert.equal(await f.run(), 1);
    assert.deepEqual(f.reads, []);
    assert.deepEqual(f.writes, []);
  }
});

test('changed files, ambiguous matches and pending recovery block the update', async () => {
  for (const change of [
    ({ stat }) => { stat.ctimeMs++; },
    ({ movie }) => { movie.movieFile.path += '.other'; },
    ({ movie }) => { movie.movieFile.id++; },
    ({ movie }) => { movie.tmdbId++; },
    ({ state }) => { state.duplicate = true; },
    ({ state }) => { state.journal = { version: 1, phase: 'submitted' }; },
  ]) {
    const f = fixture();
    change(f);
    assert.equal(await f.run(), 2);
    assert.deepEqual(f.writes, []);
    assert.equal(f.state.locked, false);
  }
  const f = fixture();
  f.state.locked = true;
  assert.equal(await f.run(), 2);
  assert.deepEqual(f.writes, []);
  assert.equal(f.state.locked, true);
});

test('failed or unverified writes stop and release the lock for a later retry', async () => {
  for (const option of ['failWrite', 'ignoreWrite']) {
    const f = fixture();
    f.state[option] = true;
    assert.equal(await f.run(), 2);
    assert.equal(f.writes.length, 1);
    assert.equal(f.state.locked, false);
    f.state[option] = false;
    assert.equal(await f.run(), 1);
    assert.equal(f.movie.monitored, false);
  }
});

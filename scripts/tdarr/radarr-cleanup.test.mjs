import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { EventEmitter } from 'node:events';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Readable } from 'node:stream';
import test from 'node:test';

const flow = JSON.parse(readFileSync(new URL(
  '../../tdarr/flows/baseline/5 - Save File.json', import.meta.url,
), 'utf8'));
const code = flow.flowPlugins.find(plugin => plugin.id === 'xDmRs2y58').inputsDB.code;
const staging = '/sanitized/tdarr/media/transcoded/movies';
const library = '/sanitized/tdarr/media/movies';
const staged = staging + '/Fixture/Replacement.mkv';
const backup = staging + '/.tdarr-original-backups/1/2/Original.mkv';
const destination = library + '/Fixture/Replacement.mkv';
const sha256 = value => createHash('sha256').update(value).digest('hex');
const bytes = new Map([[staged, 'replacement'], [backup, 'original'], [destination, 'replacement']]);

async function cleanup({ reuse = true, changed = null, cleanupStarted = false, corrupt = null } = {}) {
  const journal = {
    version: 1, phase: 'finished', movieId: 1, originalFileId: 2, importedFileId: 3,
    source: library + '/Fixture/Original.mkv', staged, backup, destination,
    originalHash: sha256(bytes.get(backup)), stagedHash: sha256(bytes.get(staged)),
    size: bytes.get(staged).length, quality: { quality: { id: 4 } }, qualityProfileId: 5,
  };
  if (cleanupStarted) journal.cleanup = { version: 1, startedAt: '2026-01-01', removed: [] };
  const stat = file => ({
    dev: 1n, ino: { [staged]: 2n, [backup]: 3n, [destination]: 4n }[file] ?? 5n,
    size: BigInt(bytes.get(file)?.length ?? 1), mtimeNs: 10n,
    ctimeNs: file === changed ? 12n : 11n, nlink: 1n,
    isFile: () => true, isSymbolicLink: () => false,
  });
  const reads = [], deleted = [];
  const result = { movieId: 1, fileId: 3, destination, backup };
  const user = { radarr_import_status: 'finished', radarr_import_result: result };
  if (reuse) {
    user.radarr_cleanup_verified_copies = {
      staged: { path: staged, sha256: journal.stagedHash, identity: '1:2:11:10:11' },
      backup: { path: backup, sha256: journal.originalHash, identity: '1:3:8:10:11' },
    };
  }
  const modules = {
    path: path.posix,
    crypto: { createHash },
    fs: {
      promises: {
        lstat: async file => stat(file), realpath: async file => file,
        readFile: async () => JSON.stringify(journal),
        open: async () => ({ writeFile: async () => {}, sync: async () => {}, close: async () => {} }),
        rename: async () => {}, unlink: async file => deleted.push(file), rmdir: async () => {},
      },
      createReadStream: file => {
        reads.push(file);
        return Readable.from([file === corrupt ? 'corrupt' : bytes.get(file)]);
      },
    },
    http: { get: (_url, _options, callback) => {
      const request = new EventEmitter();
      const response = Readable.from([JSON.stringify({
        id: 1, hasFile: true, monitored: false, qualityProfileId: 5,
        movieFile: { id: 3, size: journal.size, quality: journal.quality,
          path: '/sanitized/manager/movies/Fixture/Replacement.mkv' },
      })]);
      response.statusCode = 200;
      callback(response);
      response.on('end', () => request.emit('close'));
      return request;
    } },
  };
  const module = { exports: {} };
  new Function('module', 'require', 'process', code)(
    module, name => modules[name], { env: { RADARR_API_KEY: 'fixture-key' } },
  );
  const { outputNumber } = await module.exports({
    variables: { user }, userVariables: { library: { radarr_import_enabled: true } },
    inputFileObj: { _id: staged }, jobLog: () => {},
  });
  assert.equal(user.radarr_cleanup_verified_copies, undefined);
  return { outputNumber, reads, deleted: deleted.filter(file => file === staged || file === backup) };
}

test('cleanup reuses same-attempt temporary hashes and independently reads the permanent file', async () => {
  assert.deepEqual(await cleanup(), {
    outputNumber: 1, reads: [destination], deleted: [staged, backup],
  });
});

test('cleanup hashes changed identities, legacy results, and resumed cleanup', async () => {
  assert.deepEqual((await cleanup({ changed: backup })).reads, [destination, backup]);
  assert.deepEqual((await cleanup({ reuse: false })).reads, [destination, staged, backup]);
  assert.deepEqual((await cleanup({ cleanupStarted: true })).reads, [destination, staged, backup]);
});

test('cleanup preserves both temporary copies on permanent or changed-candidate digest mismatch', async () => {
  assert.deepEqual(await cleanup({ corrupt: destination }), {
    outputNumber: 2, reads: [destination], deleted: [],
  });
  assert.deepEqual(await cleanup({ changed: backup, corrupt: backup }), {
    outputNumber: 2, reads: [destination, backup], deleted: [],
  });
});

async function prepareImport({ resume = false, changeBeforeSubmit = false } = {}) {
  const importer = flow.flowPlugins.find(plugin => plugin.id === 'radImport1').inputsDB.code;
  const source = library + '/Fixture/Original.mkv';
  const appSource = '/sanitized/manager/movies/Fixture/Original.mkv';
  const appStaged = '/sanitized/manager/transcoded/movies/Fixture/Replacement.mkv';
  const original = bytes.get(backup);
  const replacement = bytes.get(staged);
  const video = { width: 1920, height: 1080, codec: 'hevc' };
  const quality = { quality: { id: 7, resolution: 1080 } };
  const movie = {
    id: 1, path: path.posix.dirname(appSource), hasFile: true, qualityProfileId: 5,
    movieFile: { id: 2, path: appSource, size: original.length, quality },
  };
  const journal = {
    version: 1, phase: 'prepared', movieId: 1, originalFileId: 2, source, staged, backup,
    stagedHash: sha256(replacement), originalHash: sha256(original),
    size: replacement.length, video, quality, qualityProfileId: 5, languages: [{ id: 1 }],
  };
  const reads = [];
  let submitted = 0, previewed = false;
  const importedMovie = { ...movie, monitored: false, movieFile: {
    id: 3, size: replacement.length, quality,
    path: '/sanitized/manager/movies/Fixture/Replacement.mkv',
    mediaInfo: { resolution: '1920x1080', videoCodec: 'HEVC' },
  } };
  const modules = {
    path: path.posix,
    crypto: { createHash },
    fs: {
      constants: { COPYFILE_EXCL: 1 },
      promises: {
        lstat: async (file, { bigint }) => {
          const size = [staged, destination].includes(file) ? replacement.length : original.length;
          const ctime = file === backup && previewed && changeBeforeSubmit ? 12 : 11;
          return {
            size: bigint ? BigInt(size) : size, dev: 1n, ino: file === backup ? 2n : 3n,
            ctimeNs: BigInt(ctime), mtimeNs: 10n,
            isFile: () => true, isSymbolicLink: () => false,
          };
        },
        realpath: async file => file,
        readFile: async () => {
          if (resume) return JSON.stringify(journal);
          throw Object.assign(new Error('Missing fixture journal'), { code: 'ENOENT' });
        },
        open: async () => ({ writeFile: async () => {}, sync: async () => {}, close: async () => {} }),
        mkdir: async () => {}, copyFile: async () => {}, rename: async () => {}, unlink: async () => {},
      },
      createReadStream: file => {
        reads.push(file);
        return Readable.from([[staged, destination].includes(file) ? replacement : original]);
      },
    },
    http: { request: (url, opts, callback) => {
      const request = new EventEmitter();
      request.end = () => {
        const action = url.pathname.split('/api/v3')[1];
        let body;
        if (action === '/movie') body = [movie];
        if (action === '/movie/1') body = submitted ? importedMovie : movie;
        if (action === '/manualimport') {
          previewed = true;
          body = [{ path: appStaged, size: replacement.length, movie: { id: 1 } }];
        }
        if (action === '/command' && opts.method === 'POST') {
          submitted++;
          body = { id: 6 };
        }
        if (action === '/command/6') body = { status: 'completed' };
        const response = Readable.from([JSON.stringify(body)]);
        response.statusCode = 200;
        callback(response);
        response.on('end', () => request.emit('close'));
      };
      return request;
    } },
  };
  const module = { exports: {} };
  new Function('module', 'require', 'process', importer)(
    module, name => modules[name], { env: { RADARR_API_KEY: 'fixture-key' } },
  );
  const user = { radarr_import_context: {
    source, video, originalVideo: video, size: replacement.length, languages: journal.languages,
  } };
  const { outputNumber } = await module.exports({
    variables: { user }, userVariables: { library: { radarr_import_enabled: true } },
    originalLibraryFile: { _id: source }, inputFileObj: { _id: staged }, jobLog: () => {},
  });
  return { reads, submitted, outputNumber, user };
}

test('import verifies original and backup once on both fresh and prepared attempts', async () => {
  for (const resume of [false, true]) {
    const outcome = await prepareImport({ resume });
    assert.equal(outcome.outputNumber, 1, outcome.user.radarr_import_error);
    assert.equal(outcome.submitted, 1);
    assert.deepEqual(outcome.reads, [
      staged, library + '/Fixture/Original.mkv', backup, staged, destination,
    ]);
    assert.equal(outcome.user.radarr_cleanup_verified_copies.backup.sha256, sha256(bytes.get(backup)));
    assert.equal(outcome.user.radarr_cleanup_verified_copies.staged.sha256, sha256(bytes.get(staged)));
  }
});

test('import blocks submission if backup identity changes after hashing', async () => {
  const outcome = await prepareImport({ changeBeforeSubmit: true });
  assert.equal(outcome.submitted, 0);
  assert.match(outcome.user.radarr_import_error, /Original\/backup changed; import blocked/);
  assert.equal(outcome.user.radarr_cleanup_verified_copies, undefined);
});

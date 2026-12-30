import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, realpath, rm, writeFile } from 'node:fs/promises';
import { once } from 'node:events';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readSource, repository } from './deployment-source.mjs';
import { deploy, deploymentStore, describe, fingerprint, hash, observe, recover, tdarrClient } from './deployment.mjs';
import { serveDeployment } from './verify-deployment.mjs';

const address = 'https://tdarr.example.invalid/base';
const branch = 'feature/fixture';
const source = { repository, branch, commit: 'a'.repeat(40), pullRequest: 12, dirty: false, rendered: false };
const flows = (version) => Array.from({ length: 5 }, (_, i) => ({
  _id: 'flow-' + i, name: 'Flow ' + i, isUiLocked: false,
  flowPlugins: [{ id: 'one', sourceRepo: 'Community', pluginName: 'customFunction', version: '1.0.0',
    inputsDB: { code: 'return ' + version } }],
  flowEdges: [],
}));

async function localFolder(t) {
  const folder = await mkdtemp(join(tmpdir(), 'tdarr-deploy-test-'));
  t.after(() => rm(folder, { recursive: true, force: true, maxRetries: 3 }));
  return folder;
}

async function setup(t) {
  const store = deploymentStore(await localFolder(t), hash(address), 'fixture');
  const controls = { live: flows(0), updates: [], fail: null, ignore: null, offline: false, acknowledge: null };
  const api = tdarrClient(address, 'fixture-api-value', async (url, options) => {
    assert.equal(options.headers['x-api-key'], 'fixture-api-value');
    assert.equal(options.redirect, 'error');
    if (controls.offline) throw new Error('test network outage');
    if (url === address + '/api/v2/status') return Response.json({ version: '2.86.01' });
    assert.equal(url, address + '/api/v2/cruddb');
    assert.equal(options.method, 'POST');
    const { data } = JSON.parse(options.body);
    assert.equal(data.collection, 'FlowsJSONDB');
    if (data.mode === 'getAll') return Response.json(controls.live);
    assert.equal(data.mode, 'update');
    assert.equal(Object.hasOwn(data.obj, '_id'), false);
    if (data.docID === controls.fail) return Response.json({ error: 'test failure' }, { status: 500 });
    controls.updates.push(data.docID);
    if (controls.ignore !== data.docID) {
      controls.live = controls.live.map((flow) => flow._id === data.docID ? { ...flow, ...data.obj } : flow);
    }
    return controls.acknowledge?.() ?? Response.json({ success: true });
  });
  const apply = (candidate, options = {}) => deploy({ store, api, source, environment: 'fixture', initiator: 'Fixture Operator',
    flows: candidate, expectCandidate: candidate && fingerprint(candidate), ...options });
  return { controls, store, api, apply };
}

test('source identity comes from the requested Git worktree, pins committed blobs and marks authorized dirty bytes', async (t) => {
  const parent = await localFolder(t);
  const repo = join(parent, 'repo');
  const linked = join(parent, 'linked');
  await mkdir(join(repo, 'tdarr', 'flows', 'baseline'), { recursive: true });
  const git = (cwd, ...args) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] }).trim();
  const save = (cwd, flow) => writeFile(join(cwd, 'tdarr', 'flows', 'baseline', flow._id + '.json'), JSON.stringify(flow));
  const commit = (text) => git(repo, '-c', 'user.name=Fixture', '-c', 'user.email=fixture@example.invalid',
    '-c', 'commit.gpgsign=false', 'commit', '-m', text);
  git(repo, 'init', '-b', 'main');
  git(repo, 'remote', 'add', 'origin', 'https://github.com/' + repository + '.git');
  await Promise.all(flows(1).map((flow) => save(repo, flow)));
  git(repo, 'add', '.');
  commit('fixture main');
  git(repo, 'worktree', 'add', '-b', branch, linked);
  await save(repo, flows(2)[0]);
  git(repo, 'add', '.');
  commit('fixture divergence');
  const linkedCommit = git(linked, 'rev-parse', 'HEAD');
  const resolvedLinked = await realpath(linked);
  const pr = (root, info) => {
    assert.equal(info.branch, branch);
    assert.equal(info.commit, linkedCommit);
    assert.equal(root, resolvedLinked);
    return 12;
  };
  const clean = await readSource(linked, { lookupPr: pr });
  assert.equal(clean.source.repository, repository);
  assert.equal(clean.source.commit, linkedCommit);
  assert.notEqual(clean.source.commit, git(repo, 'rev-parse', 'HEAD'));
  assert.equal(clean.source.pullRequest, 12);
  await save(linked, flows(3)[0]);
  await assert.rejects(readSource(linked, { lookupPr: pr }), /uncommitted/);
  const dirty = await readSource(linked, { allowDirty: true, lookupPr: pr, replacements: { 'return 3': 'return 4' } });
  assert.equal(dirty.source.dirty, true);
  assert.equal(dirty.source.rendered, true);
  assert.equal(dirty.flows[0].flowPlugins[0].inputsDB.code, 'return 4');
  await save(linked, flows(1)[0]);
  git(linked, 'switch', '--detach');
  await assert.rejects(readSource(linked, { lookupPr: pr }), /detached HEAD/);
  const explicitlyDetached = await readSource(linked, { lookupPr: pr, detachedBranch: branch });
  assert.deepEqual(explicitlyDetached.source, clean.source);
});

test('normalization sorts nested object keys and hashes code, inputs, routing, array order and unknown fields', () => {
  assert.equal(hash({ b: [{ d: 1, c: 2 }], a: false }), hash({ a: false, b: [{ c: 2, d: 1 }] }));
  const record = flows(1)[0];
  record.flowEdges = [{ id: 'edge', source: 'one', target: 'two', sourceHandle: '1' }];
  record.flowPlugins.push({ id: 'two', inputsDB: { threshold: 1 } });
  for (const edit of [
    (flow) => { flow.flowEdges[0].target = 'one'; },
    (flow) => { flow.flowEdges[0].sourceHandle = 'err1'; },
    (flow) => { flow.flowPlugins[0].inputsDB.code += '\n'; },
    (flow) => { flow.flowPlugins[1].inputsDB.threshold = 2; },
    (flow) => { flow.flowPlugins.reverse(); },
    (flow) => { flow.isUiLocked = true; },
    (flow) => { flow.updatedAt = 42; },
  ]) {
    const changed = structuredClone(record);
    edit(changed);
    assert.notEqual(hash(record), hash(changed));
  }
  assert.notEqual(hash(JSON.parse('{"__proto__":1}')), hash({}));
  assert.throws(() => hash({ unsupported: Infinity }), /precision/);
});

test('verifies deployment provenance and receipts, and refuses candidate changes, unreviewed live state and secrets', async (t) => {
  const { controls, store, api, apply } = await setup(t);
  const candidate = flows(1);
  assert.equal((await observe(store, api)).status, 'unavailable');
  await assert.rejects(apply(candidate), /Live flows require review/);
  const expectLive = fingerprint(controls.live);
  await assert.rejects(apply(candidate, { expectLive, expectCandidate: hash('wrong') }), /fingerprint changed/);
  await assert.rejects(apply(candidate, { expectLive, secrets: ['Fixture Operator'] }), /configured credential/);
  assert.equal(controls.updates.length, 0);
  const attempt = await apply(candidate, { expectLive });
  assert.equal(attempt.status, 'verified');
  assert.match(attempt.deployedAt, /Z$/);
  for (const [field, value] of Object.entries(source)) assert.equal(attempt[field], value);
  assert.equal(attempt.initiator, 'Fixture Operator');
  assert.equal(attempt.environment, 'fixture');
  assert.deepEqual(attempt.flows, describe(candidate));
  assert.deepEqual((await store.readReceipt(attempt.id)).before, flows(0));
  const view = await observe(store, api);
  assert.equal(view.status, 'verified');
  assert.equal(view.lastVerified.id, attempt.id);
  assert.equal(view.verification.length, 5);
  assert.equal(view.verification.every((row) => row.result === 'match'), true);
  assert.doesNotMatch(JSON.stringify(view), /fixture-api-value|inputsDB|return 1|example\.invalid/);
});

test('observes mixed versions, manual changes, missing IDs and unreachable server without changing the state', async (t) => {
  const { controls, store, api, apply } = await setup(t);
  await apply(flows(1), { expectLive: fingerprint(controls.live) });
  await apply(flows(2));
  const third = await apply(flows(3));
  controls.live[0] = flows(1)[0];
  assert.equal((await observe(store, api)).status, 'mixed');
  controls.live = flows(2);
  assert.equal((await observe(store, api)).status, 'drift');
  assert.equal((await store.read()).lastVerified.id, third.id);
  controls.live[0] = flows(9)[0];
  controls.live.pop();
  const drift = await observe(store, api);
  assert.equal(drift.status, 'drift');
  assert.ok(drift.verification.some((row) => row.result === 'changed'));
  assert.ok(drift.verification.some((row) => row.result === 'missing'));
  await assert.rejects(apply(flows(3)), /must exist/);
  controls.offline = true;
  assert.equal((await observe(store, api)).status, 'unreachable');
  assert.equal((await store.read()).lastVerified.id, third.id);
});

test('requires full readback even after successful API responses and supports verification without updates', async (t) => {
  const { controls, store, apply } = await setup(t);
  const first = await apply(flows(0), { expectLive: fingerprint(controls.live) });
  assert.equal(first.status, 'verified');
  assert.deepEqual(controls.updates, []);
  controls.ignore = 'flow-4';
  const attempt = await apply(flows(1));
  assert.equal(controls.updates.length, 5);
  assert.equal(attempt.status, 'partial');
  assert.equal((await store.read()).lastVerified.id, first.id);
});

test('verifies writes with empty or text acknowledgements and preserves the verified record on explicit rejection', async (t) => {
  const { controls, store, apply } = await setup(t);
  controls.acknowledge = () => controls.updates.length % 2 ? new Response(null, { status: 204 }) : new Response('OK');
  const verified = await apply(flows(1), { expectLive: fingerprint(controls.live) });
  assert.equal(verified.status, 'verified');
  controls.ignore = 'flow-0';
  controls.acknowledge = () => Response.json({ success: false });
  const failed = await apply(flows(2));
  assert.equal(failed.status, 'failed');
  assert.equal((await store.read()).lastVerified.id, verified.id);
});

test('records partial and failed attempts, preserves last verified and can roll back to verified bytes', async (t) => {
  const { controls, store, api, apply } = await setup(t);
  const first = await apply(flows(1), { expectLive: fingerprint(controls.live) });
  const second = await apply(flows(2));
  controls.fail = 'flow-0';
  const failed = await apply(flows(3));
  assert.equal(failed.status, 'failed');
  assert.equal(failed.deployedAt, null);
  controls.fail = 'flow-1';
  const partial = await apply(flows(3), { expectLive: fingerprint(controls.live) });
  assert.equal(partial.status, 'partial');
  assert.equal(partial.verification.filter((row) => row.result === 'match').length, 1);
  assert.equal((await observe(store, api)).status, 'partial');
  assert.equal((await store.read()).lastVerified.id, second.id);
  await assert.rejects(apply(null, { rollbackOf: failed.id }), /previously verified/);
  await assert.rejects(apply(null, { rollbackOf: first.id }), /Live flows require review/);
  controls.fail = null;
  const rolledBack = await apply(null, { rollbackOf: first.id, expectLive: fingerprint(controls.live) });
  assert.equal(rolledBack.status, 'verified');
  assert.equal(rolledBack.rollbackOf, first.id);
  assert.deepEqual(controls.live, flows(1));
  assert.equal((await store.read()).lastVerified.id, rolledBack.id);
});

test('keeps interrupted state visible, detects stale attempts, and recovers without flow writes', async (t) => {
  const { controls, store, api, apply } = await setup(t);
  const first = await apply(flows(1), { expectLive: fingerprint(controls.live) });
  const state = await store.read();
  const interrupted = { ...first, status: 'in_progress', startedAt: new Date().toISOString(), deployedAt: null };
  await store.write({ ...state, attempt: interrupted });
  assert.equal((await observe(store, api)).status, 'in_progress');
  interrupted.startedAt = '2000-01-01T00:00:00.000Z';
  await store.write({ ...state, attempt: interrupted });
  assert.equal((await observe(store, api)).status, 'stale');
  await assert.rejects(apply(flows(2)), /Recover the interrupted/);
  const previousWrites = controls.updates.length;
  assert.equal((await recover(store, api)).status, 'failed');
  assert.equal(controls.updates.length, previousWrites);
  assert.equal((await store.read()).lastVerified.id, first.id);
});

test('verifier endpoint binds loopback and exposes only the no-cache GET projection', async (t) => {
  const { controls, store, api, apply } = await setup(t);
  const server = serveDeployment({ store, api, port: 0 });
  t.after(() => new Promise((resolve) => server.close(resolve)));
  await once(server, 'listening');
  assert.equal(server.address().address, '127.0.0.1');
  const url = 'http://127.0.0.1:' + server.address().port;
  const missing = await fetch(url + '/deployment.json');
  assert.equal(missing.headers.get('cache-control'), 'no-store');
  assert.equal((await missing.json()).status, 'unavailable');
  await apply(flows(1), { expectLive: fingerprint(controls.live) });
  const record = await fetch(url + '/deployment.json');
  assert.equal((await record.json()).status, 'verified');
  assert.equal((await fetch(url + '/deployment.json', { method: 'POST' })).status, 405);
  assert.equal((await fetch(url + '/state.json')).status, 404);
});

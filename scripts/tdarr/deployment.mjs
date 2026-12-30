import { createHash, randomUUID } from 'node:crypto';
import { mkdir, readFile, open, rename, rm } from 'node:fs/promises';
import { join } from 'node:path';
import { checkedFlows } from './deployment-source.mjs';

export const schemaVersion = 1;
export const supportedVersion = '2.86.01';
export const timestamp = () => new Date().toISOString();
export const staleMs = 180_000;
const attemptId = /^[a-f0-9-]{36}$/;

function canonical(value) {
  if (Array.isArray(value)) return '[' + value.map(canonical).join(',') + ']';
  if (value !== null && typeof value === 'object') {
    return '{' + Object.keys(value).sort().map((key) => JSON.stringify(key) + ':' + canonical(value[key])).join(',') + '}';
  }
  if (typeof value === 'number' && (!Number.isFinite(value) ||
      (Number.isInteger(value) && !Number.isSafeInteger(value)))) {
    throw new Error('Flow contains a number outside the supported JSON precision.');
  }
  return JSON.stringify(value);
}

export const hash = (value) => createHash('sha256').update(canonical(value)).digest('hex');
export const describe = (flows) => flows.map((flow) => ({
  id: flow._id, name: flow.name, sha256: hash(flow),
})).sort((a, b) => a.id < b.id ? -1 : Number(a.id > b.id));
export const fingerprint = (flows) => hash(describe(flows));

export function tdarrClient(address, key, request = fetch) {
  async function call(route, data) {
    try {
      const response = await request(address + '/api/v2/' + route, {
        method: data ? 'POST' : 'GET',
        headers: { Accept: 'application/json', ...(data ? { 'Content-Type': 'application/json' } : {}),
          ...(key ? { 'x-api-key': key } : {}) },
        body: data ? JSON.stringify({ data }) : undefined,
        redirect: 'error', signal: AbortSignal.timeout(8_000),
      });
      if (!response.ok) throw new Error();
      if (data?.mode === 'update') {
        // A successful HTTP response may have no JSON acknowledgement. The
        // deployer checks the whole flow record before continuing or publishing.
        const reply = (await response.text()).trim();
        let acknowledgement;
        try { acknowledgement = JSON.parse(reply); } catch { /* readback determines the effect */ }
        if (acknowledgement === false || acknowledgement?.error || acknowledgement?.success === false) {
          throw new Error();
        }
        return;
      }
      const result = await response.json();
      if (!result || result.error || result.success === false) throw new Error();
      return result;
    } catch {
      throw new ApiError('Tdarr API request failed.');
    }
  }

  return {
    version: async () => (await call('status')).version,
    async read() {
      const records = await call('cruddb', { collection: 'FlowsJSONDB', mode: 'getAll' });
      if (!Array.isArray(records) || records.some((item) => typeof item?._id !== 'string') ||
          new Set(records.map((item) => item._id)).size !== records.length) {
        throw new ApiError('Tdarr returned an unexpected flow list.');
      }
      return records;
    },
    async update(flow) {
      const { _id, ...obj } = flow;
      await call('cruddb', { collection: 'FlowsJSONDB', mode: 'update', docID: _id, obj });
    },
  };
}

class ApiError extends Error {}

async function writeAtomic(file, value) {
  const temp = file + '.' + randomUUID() + '.tmp';
  try {
    const handle = await open(temp, 'wx', 0o600);
    try {
      await handle.writeFile(JSON.stringify(value) + '\n');
      await handle.sync();
    } finally { await handle.close(); }
    await rename(temp, file);
  } finally { await rm(temp, { force: true }); }
}

export function deploymentStore(directory, target, environment) {
  const stateFile = join(directory, 'state.json');
  const lockFile = join(directory, 'writer.lock');
  return {
    async read() {
      const raw = await readFile(stateFile, 'utf8').catch((error) => {
        if (error.code === 'ENOENT') return null;
        throw error;
      });
      if (raw === null) return { schemaVersion, target, environment, attempt: null, lastVerified: null, verifiedHistory: [] };
      const state = JSON.parse(raw);
      if (state.schemaVersion !== schemaVersion || state.target !== target || state.environment !== environment ||
          !Array.isArray(state.verifiedHistory) || !Object.hasOwn(state, 'attempt') ||
          !Object.hasOwn(state, 'lastVerified')) {
        throw new Error('Invalid deployment state or environment binding.');
      }
      return state;
    },
    write: (state) => writeAtomic(stateFile, state),
    saveReceipt: (id, receipt) => writeAtomic(join(directory, 'attempt-' + id + '.json'), receipt),
    readReceipt(id) {
      if (!attemptId.test(id)) throw new Error('Invalid attempt ID.');
      return readFile(join(directory, 'attempt-' + id + '.json'), 'utf8').then(JSON.parse);
    },
    async exclusive(operation) {
      await mkdir(directory, { recursive: true, mode: 0o700 });
      const handle = await open(lockFile, 'wx', 0o600).catch((error) => {
        if (error.code === 'EEXIST') throw new Error('The deployment writer lock is held.');
        throw error;
      });
      try {
        await handle.writeFile(JSON.stringify({ pid: process.pid, startedAt: timestamp() }) + '\n');
        return await operation();
      } finally {
        await handle.close();
        await rm(lockFile);
      }
    },
  };
}

function select(live, expected) {
  const ids = new Set(expected.map(({ id }) => id));
  return live.filter((flow) => ids.has(flow._id));
}

export function compare(expected, live, previous = []) {
  const actual = new Map(describe(select(live, expected)).map((flow) => [flow.id, flow.sha256]));
  const older = new Map(previous.map((flow) => [flow.id, flow.sha256]));
  return expected.map(({ id, name, sha256 }) => {
    const observed = actual.get(id) ?? null;
    const before = older.get(id);
    return { id, name, sha256, observedSha256: observed, result: observed === sha256 ? 'match' :
      observed === null ? 'missing' : observed === before ? 'previous' : 'changed' };
  });
}

function isMixed(rows, history) {
  const known = history.map(({ flows }) => new Map(flows.map(({ id, sha256 }) => [id, sha256])));
  const matches = (snapshot, row) => snapshot.get(row.id) === row.observedSha256;
  return rows.every((row) => known.some((snapshot) => matches(snapshot, row))) &&
    !known.some((snapshot) => rows.every((row) => matches(snapshot, row)));
}

function partial(rows, before) {
  const old = new Map(before.map((flow) => [flow.id, flow.sha256]));
  return rows.some((row) => row.result !== 'match') &&
    rows.some((row) => row.observedSha256 !== old.get(row.id));
}

function metadata({ source, flows, initiator, environment, rollbackOf }, prior, before) {
  return { id: randomUUID(), ...source, initiator, environment, rollbackOf, startedAt: timestamp(),
    deployedAt: null, verifiedAt: null, status: 'in_progress', flows: describe(flows),
    before: describe(before), previous: prior?.flows ?? [], verification: [] };
}

function verifyCandidateShape(flows, before) {
  if (before.length !== flows.length) throw new Error('All five target flow IDs must exist before updating.');
  const current = new Map(before.map((flow) => [flow._id, Object.keys(flow).sort().join('\0')]));
  if (flows.some((flow) => Object.keys(flow).sort().join('\0') !== current.get(flow._id))) {
    throw new Error('Flow record keys differ. Tdarr field-merge updates cannot replace this record safely.');
  }
}

export function ensurePublicMetadataSafe(source, flows, initiator, environment, secrets) {
  const values = [source.branch, initiator, environment, ...flows.flatMap((flow) => [flow._id, flow.name])];
  if (secrets.some((secret) => values.some((field) => field.includes(secret)))) {
    throw new Error('Public metadata contains a configured credential.');
  }
}

export async function deploy({ store, api, source, flows, initiator, environment, secrets = [],
  expectLive, expectCandidate, rollbackOf = null }) {
  return store.exclusive(async () => {
    const state = await store.read();
    if (state.attempt?.status === 'in_progress') throw new Error('Recover the interrupted attempt before deploying.');
    if (rollbackOf) {
      const verified = state.verifiedHistory.find(({ id }) => id === rollbackOf);
      if (!verified) throw new Error('Rollback requires a previously verified attempt ID.');
      const receipt = await store.readReceipt(rollbackOf);
      ({ source, flows } = receipt);
      if (receipt.target !== state.target || fingerprint(flows) !== hash(verified.flows)) {
        throw new Error('Rollback receipt failed its integrity or target check.');
      }
    }
    checkedFlows(flows.map((data) => ({ file: data._id, data })));
    ensurePublicMetadataSafe(source, flows, initiator, environment, secrets);
    const candidate = fingerprint(flows);
    if (!rollbackOf && candidate !== expectCandidate) throw new Error('Candidate fingerprint changed. Review it again.');
    if (await api.version() !== supportedVersion) throw new Error('This Tdarr version has not been approved for writes.');
    const before = select(await api.read(), describe(flows));
    verifyCandidateShape(flows, before);
    const baseline = fingerprint(before);
    const last = state.lastVerified;
    if (last && last.flows.map((flow) => flow.id).join() !== describe(flows).map((flow) => flow.id).join()) {
      throw new Error('The managed set of flow IDs changed.');
    }
    if ((expectLive && expectLive !== baseline) ||
        (!expectLive && (!last || baseline !== hash(last.flows) || ['failed', 'partial'].includes(state.attempt?.status)))) {
      throw new Error('Live flows require review. Supply the reviewed live fingerprint explicitly.');
    }

    const attempt = metadata({ source, flows, initiator, environment, rollbackOf }, last, before);
    await store.saveReceipt(attempt.id, { target: state.target, source, flows, candidate, before });
    await store.write({ ...state, attempt });
    let working = describe(before);
    let writeFailed = false;
    try {
      for (const flow of flows) {
        const [expected] = describe([flow]);
        if (working.some((entry) => entry.id === expected.id && entry.sha256 === expected.sha256)) continue;
        if (compare(working, await api.read()).some((row) => row.result !== 'match')) {
          throw new Error('Live configuration changed during deployment.');
        }
        await api.update(flow);
        working = working.map((entry) => entry.id === expected.id ? expected : entry);
      }
    } catch { writeFailed = true; }

    return finish(store, api, state, attempt, writeFailed);
  });
}

async function finish(store, api, state, attempt, writeFailed) {
  let verification = [];
  let verifiedAt = null;
  try {
    verification = compare(attempt.flows, await api.read(), attempt.before);
    verifiedAt = timestamp();
  } catch (error) {
    if (!(error instanceof ApiError)) throw error;
  }
  const verified = !writeFailed && verification.length > 0 && verification.every((row) => row.result === 'match');
  const status = verified ? 'verified' : partial(verification, attempt.before) ? 'partial' : 'failed';
  const finished = { ...attempt, status, verifiedAt, verification, deployedAt: verified ? verifiedAt : null };
  await store.write({ ...state, attempt: finished, lastVerified: verified ? finished : state.lastVerified,
    verifiedHistory: verified ? [...state.verifiedHistory, { id: attempt.id, flows: attempt.flows }] : state.verifiedHistory });
  return finished;
}

export function recover(store, api) {
  return store.exclusive(async () => {
    const state = await store.read();
    if (state.attempt?.status !== 'in_progress') throw new Error('There is no interrupted attempt to recover.');
    return finish(store, api, state, state.attempt, true);
  });
}

export const unavailable = () => ({ schemaVersion, status: 'unavailable', observedAt: timestamp(),
  verifiedAt: null, attempt: null, lastVerified: null, verification: [] });

function publicRecord(entry) {
  if (!entry) return null;
  const { id, repository, branch, commit, dirty, rendered, pullRequest, initiator, environment, rollbackOf,
    startedAt, deployedAt, verifiedAt, status, flows } = entry;
  return { id, repository, branch, commit, dirty, rendered, pullRequest, initiator, environment, rollbackOf,
    startedAt, deployedAt, verifiedAt, status, flows: flows.map(({ id, name, sha256 }) => ({ id, name, sha256 })) };
}

export async function observe(store, api) {
  const state = await store.read();
  const { attempt, lastVerified } = state;
  if (!attempt) return unavailable();
  const result = { ...unavailable(), attempt: publicRecord(attempt), lastVerified: publicRecord(lastVerified),
    verifiedAt: attempt.verifiedAt };
  if (attempt.status === 'in_progress') {
    result.status = Date.now() - Date.parse(attempt.startedAt) < staleMs ? 'in_progress' : 'stale';
    return result;
  }

  let live;
  try { live = await api.read(); } catch { return { ...result, status: 'unreachable', verification: attempt.verification }; }
  // Avoid publishing a read that raced the start or end of a deployment.
  const current = await store.read();
  if (current.attempt?.id !== attempt.id || current.attempt?.status !== attempt.status) return unavailable();
  const older = attempt.status === 'verified' ? attempt.previous : attempt.before;
  const verification = compare(attempt.flows, live, older);
  let status = attempt.status;
  if (status === 'verified') {
    if (isMixed(verification, state.verifiedHistory)) status = 'mixed';
    else if (verification.some((row) => row.result !== 'match')) status = 'drift';
  } else if (status === 'failed' && partial(verification, attempt.before)) {
    status = 'partial';
  }
  return { ...result, status, verification, verifiedAt: timestamp() };
}

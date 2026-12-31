import { parseArgs } from 'node:util';
import { configuration, printError } from './deployment-config.mjs';
import { deploy, describe, ensurePublicMetadataSafe, fingerprint, recover } from './deployment.mjs';
import { readSource } from './deployment-source.mjs';

async function main() {
  const { values } = parseArgs({ options: {
    source: { type: 'string' }, branch: { type: 'string' }, 'allow-dirty': { type: 'boolean' },
    'env-file': { type: 'string' }, initiator: { type: 'string' }, apply: { type: 'boolean' },
    'expect-live': { type: 'string' }, 'expect-candidate': { type: 'string' }, rollback: { type: 'string' },
    recover: { type: 'boolean' },
  } });
  if (Number(Boolean(values.source)) + Number(Boolean(values.rollback)) + Number(Boolean(values.recover)) !== 1 ||
      (!values.source && (values.branch || values['allow-dirty'] || values['expect-candidate'])) ||
      (values.recover && (!values.apply || values['expect-live']))) {
    throw new Error('Select exactly one of --source, --rollback, or --recover --apply.');
  }
  const config = await configuration(values['env-file'], values.initiator);
  if (values.recover) {
    console.log(JSON.stringify(await recover(config.store, config.api), null, 2));
    return;
  }
  let candidate;
  if (values.source) {
    candidate = await readSource(values.source, { detachedBranch: values.branch, allowDirty: values['allow-dirty'],
      replacements: JSON.parse(config.env.TDARR_FLOW_REPLACEMENTS || '{}') });
  }
  if (!values.apply) {
    const state = await config.store.read();
    if (values.rollback) {
      if (!state.verifiedHistory.some(({ id }) => id === values.rollback)) {
        throw new Error('Rollback requires a previously verified attempt ID.');
      }
      candidate = await config.store.readReceipt(values.rollback);
    }
    ensurePublicMetadataSafe(candidate.source, candidate.flows, config.initiator, config.environment, config.secrets);
    const ids = new Set(candidate.flows.map((flow) => flow._id));
    const live = (await config.api.read()).filter((flow) => ids.has(flow._id));
    console.log(JSON.stringify({ version: await config.api.version(), source: candidate.source,
      candidate: fingerprint(candidate.flows), candidateFlows: describe(candidate.flows),
      live: fingerprint(live), missingIds: [...ids].filter((id) => !live.some((flow) => flow._id === id)),
      lastVerifiedId: state.lastVerified?.id ?? null }, null, 2));
    return;
  }
  const attempt = await deploy({ ...config, ...candidate, rollbackOf: values.rollback ?? null,
    expectLive: values['expect-live'], expectCandidate: values['expect-candidate'] });
  console.log(JSON.stringify(attempt, null, 2));
  if (attempt.status !== 'verified') process.exitCode = 1;
}

main().catch(printError);

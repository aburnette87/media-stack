import { readFile, realpath } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { dirname, isAbsolute, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';
import { userInfo } from 'node:os';
import { deploymentStore, hash, tdarrClient } from './deployment.mjs';

export const stackRoot = fileURLToPath(new URL('../..', import.meta.url));

async function existingAncestor(path) {
  try { return await realpath(path); } catch (error) {
    if (error.code !== 'ENOENT' || dirname(path) === path) throw error;
    return existingAncestor(dirname(path));
  }
}

export async function configuration(envFile, initiator = userInfo().username) {
  const env = parseEnv(await readFile(resolve(envFile ?? resolve(stackRoot, '.env')), 'utf8'));
  let address;
  try { address = new URL(env.TDARR_URL); } catch { throw new Error('Configure TDARR_URL in the root environment file.'); }
  if (!['http:', 'https:'].includes(address.protocol) || address.username || address.password ||
      address.search || address.hash) {
    throw new Error('TDARR_URL must be an HTTP(S) base URL without credentials, query, or fragment.');
  }
  const base = address.href.replace(/\/+$/, '');
  const { TDARR_DEPLOYMENT_ENV: environment, TDARR_DEPLOYMENT_STATE_DIR: directory } = env;
  if (!/^[\w.-]{1,60}$/.test(environment ?? '') || !directory || !isAbsolute(directory) ||
      !/^[\w .@-]{1,100}$/.test(initiator)) {
    throw new Error('Configure an environment, absolute private state directory, and valid operator name.');
  }
  const ancestor = await existingAncestor(directory);
  let inGit = false;
  try {
    inGit = execFileSync('git', ['rev-parse', '--is-inside-work-tree', '--is-inside-git-dir'], {
      cwd: ancestor, stdio: ['ignore', 'pipe', 'ignore'], encoding: 'utf8', timeout: 5000,
    }).split(/\s+/).includes('true');
  } catch (error) {
    if (error.status !== 128) throw error;
  }
  if (inGit) throw new Error('Use a private state directory outside Git worktrees and Git metadata.');
  const secrets = Object.entries(env).filter(([name]) => /(?:KEY|TOKEN|PASSWORD|SECRET)$/.test(name))
    .map(([, value]) => value).filter(Boolean);
  return { environment, initiator, secrets, env,
    store: deploymentStore(resolve(directory), hash(base), environment), api: tdarrClient(base, env.TDARR_API_KEY) };
}

export function printError(error) {
  // Native parsing, child-process, and filesystem errors can contain private inputs.
  console.error(error instanceof SyntaxError || error.code || error.status !== undefined ?
    'Unable to read or validate the local deployment inputs. Check the operator guide.' : error.message);
  process.exitCode = 1;
}

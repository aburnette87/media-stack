import { execFileSync } from 'node:child_process';
import { lstat, readFile, realpath } from 'node:fs/promises';
import { isAbsolute, relative, resolve, sep } from 'node:path';
import { validateFlows } from '../validation/tdarr.mjs';

export const repository = 'aburnette87/media-stack';
export const flowPath = 'tdarr/flows/baseline/';
export const fullSha = /^[a-f0-9]{40}$/;
const originPattern = /^(?:https:\/\/github\.com\/|git@github\.com:|ssh:\/\/git@github\.com\/)aburnette87\/media-stack(?:\.git)?$/;
const run = (command, args, cwd) => execFileSync(command, args, {
  cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'], timeout: 15_000, maxBuffer: 8 * 1024 * 1024,
}).trim();
const git = (cwd, ...args) => run('git', args, cwd);

export function inside(parent, child) {
  const path = relative(parent, child);
  return path === '' || (path !== '..' && !path.startsWith('..' + sep) && !isAbsolute(path));
}

export function checkedFlows(entries) {
  if (entries.length !== 5 || validateFlows(entries).length) {
    throw new Error('Expected five valid flow records with a complete shared graph.');
  }
  for (const { data } of entries) {
    if (!/^[\w-]{1,80}$/.test(data._id) || !/^[\w .()-]{1,120}$/.test(data.name)) {
      throw new Error('Flow IDs or names are outside the approved metadata format.');
    }
  }
  return entries.map(({ data }) => data);
}

function render(value, replacements) {
  if (typeof value === 'string') {
    // Match against the original text so substituted values cannot trigger a second replacement.
    const keys = Object.keys(replacements).sort((a, b) => b.length - a.length);
    if (!keys.length) return value;
    return value.replace(new RegExp(keys.map(RegExp.escape).join('|'), 'g'), (match) => replacements[match]);
  }
  if (Array.isArray(value)) return value.map((item) => render(item, replacements));
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, render(item, replacements)]));
  }
  return value;
}

function associatedPr(root, { branch, commit }) {
  try {
    if (branch === 'main') {
      const pulls = JSON.parse(run('gh', ['api', 'repos/' + repository + '/commits/' + commit + '/pulls'], root));
      const matches = pulls.filter((pr) => pr.merged_at && pr.base?.ref === 'main' && pr.merge_commit_sha === commit);
      return matches.length === 1 ? matches[0].number : null;
    }
    const pulls = JSON.parse(run('gh', ['pr', 'list', '--repo', repository, '--head', branch, '--state', 'all',
      '--json', 'number,headRefOid,isCrossRepository'], root));
    const matches = pulls.filter((pr) => !pr.isCrossRepository && pr.headRefOid === commit);
    return matches.length === 1 ? matches[0].number : null;
  } catch {
    return null;
  }
}

export async function readSource(path, { allowDirty = false, detachedBranch, replacements = {},
  lookupPr = associatedPr } = {}) {
  const root = await realpath(git(resolve(path), 'rev-parse', '--show-toplevel'));
  if (!originPattern.test(git(root, 'remote', 'get-url', 'origin'))) {
    throw new Error('The deployment worktree origin must be aburnette87/media-stack.');
  }
  const commit = git(root, 'rev-parse', '--verify', 'HEAD^{commit}');
  let branch;
  try { branch = git(root, 'symbolic-ref', '--quiet', 'HEAD').match(/^refs\/heads\/(.+)$/)?.[1]; }
  catch { /* detached */ }
  if (!branch && detachedBranch && !detachedBranch.startsWith('-') &&
      git(root, 'rev-parse', '--verify', 'refs/heads/' + detachedBranch + '^{commit}') === commit) {
    branch = detachedBranch;
  }
  if (!branch || !fullSha.test(commit) || branch.length > 200 ||
      !/^[\w./-]+$/.test(branch) || (detachedBranch && detachedBranch !== branch)) {
    throw new Error('Identify an unambiguous source branch. A detached HEAD requires a matching local --branch.');
  }
  const status = () => git(root, 'status', '--porcelain=v1', '--untracked-files=all', '--ignore-submodules=none');
  const dirty = Boolean(status());
  if (dirty && !allowDirty) throw new Error('Source worktree has uncommitted changes.');
  if (dirty && branch === 'main') throw new Error('Deploy uncommitted flow changes from a development branch.');
  if (!replacements || Array.isArray(replacements) || typeof replacements !== 'object' ||
      Object.entries(replacements).some(([key, value]) => !key || typeof value !== 'string')) {
    throw new Error('TDARR_FLOW_REPLACEMENTS must be a JSON object of literal text substitutions.');
  }
  const listing = git(root, 'ls-tree', '-r', '-z', commit, '--', flowPath).split('\0').filter(Boolean);
  const entries = [];
  for (const entry of listing) {
    const [mode, type, object, file] = entry.match(/^(\d+) (\w+) (\w+)\t(.+)$/)?.slice(1) ?? [];
    if (!file?.endsWith('.json')) continue;
    if (!/^100(?:644|755)$/.test(mode) || type !== 'blob') throw new Error('Expected tracked regular flow files.');
    const absolute = resolve(root, file);
    let bytes = git(root, 'cat-file', 'blob', object);
    if (dirty) {
      if (!(await lstat(absolute)).isFile() || !inside(root, await realpath(absolute))) {
        throw new Error('Expected a regular flow file inside the source worktree.');
      }
      bytes = await readFile(absolute, 'utf8');
    }
    entries.push({ file, data: render(JSON.parse(bytes.replace(/^\uFEFF/, '')), replacements) });
  }
  if (dirty) {
    // A dirty snapshot may edit committed flow files, but may not add or delete flow paths.
    const tracked = entries.map(({ file }) => file).sort();
    const current = git(root, 'ls-files', '-z', '--cached', '--others', '--exclude-standard', '--', flowPath)
      .split('\0').filter((file) => file.endsWith('.json')).sort();
    if (JSON.stringify(tracked) !== JSON.stringify(current)) throw new Error('Committed flow paths must be preserved.');
  }
  const flows = checkedFlows(entries);
  if (git(root, 'rev-parse', '--verify', 'HEAD^{commit}') !== commit ||
      git(root, 'rev-parse', '--verify', 'refs/heads/' + branch + '^{commit}') !== commit) {
    throw new Error('The deployment source moved while the snapshot was being prepared.');
  }
  if (/https?:\/\/[^/\s"\\]+\.invalid(?=[:/\s"\\]|$)/i.test(JSON.stringify(flows))) {
    throw new Error('Resolve placeholder .invalid flow endpoints before deployment.');
  }
  const source = { repository, branch, commit, dirty, rendered: Object.keys(replacements).length > 0,
    pullRequest: null };
  source.pullRequest = lookupPr(root, source);
  return { root, source, flows };
}

import { execFileSync, spawnSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { checkTdarrJavaScript } from './syntax.mjs';
import { validateFlows } from './tdarr.mjs';

const root = fileURLToPath(new URL('../..', import.meta.url));
process.chdir(root);
const tracked = execFileSync('git', ['ls-files', '-z', '--deduplicate'], { encoding: 'utf8' })
  .split('\0').filter(Boolean);
const read = (file) => readFileSync(file, 'utf8').replace(/^\uFEFF/, '');

function readJson(files, issues) {
  const parsed = [];
  for (const file of files) {
    try {
      parsed.push({ file, data: JSON.parse(read(file)) });
    } catch (error) {
      issues.push(`${file}: ${error.message}`);
    }
  }
  return parsed;
}

function readFlows(issues) {
  const files = tracked.filter((file) => /^tdarr\/flows\/.+\.json$/i.test(file));
  if (!files.length) issues.push('No tracked Tdarr flow exports found under tdarr/flows/');
  return readJson(files, issues);
}

const validations = {
  json(issues) {
    const files = tracked.filter((file) => /\.json$/i.test(file));
    readJson(files, issues);
    return `${files.length} JSON files`;
  },
  async yaml(issues) {
    const { parseAllDocuments } = await import('yaml');
    const files = tracked.filter((file) => /\.ya?ml$/i.test(file));
    for (const file of files) {
      for (const document of parseAllDocuments(read(file), { version: '1.2' })) {
        issues.push(...document.errors.map((error) => `${file}: ${error.message}`));
      }
    }
    return `${files.length} YAML files`;
  },
  tdarr(issues) {
    const flows = readFlows(issues);
    issues.push(...validateFlows(flows));
    return `${flows.length} Tdarr flow exports`;
  },
  javascript(issues) {
    const files = tracked.filter((file) => /\.(?:js|mjs|cjs)$/i.test(file));
    for (const file of files) {
      const result = spawnSync(process.execPath, ['--check', '--', file], { encoding: 'utf8' });
      if (result.status !== 0) {
        issues.push(result.error?.message || result.stderr?.trim() || `${file}: syntax check failed`);
      }
    }
    const embedded = checkTdarrJavaScript(readFlows(issues));
    issues.push(...embedded.issues);
    return `${files.length} standalone files and ${embedded.count} embedded JavaScript functions`;
  },
  async markdown(issues) {
    const { validateMarkdown } = await import('./markdown.mjs');
    const files = tracked.filter((file) => /\.(?:md|markdown)$/i.test(file));
    const documents = new Map(files.map((file) => [file, read(file)]));
    issues.push(...await validateMarkdown(documents, tracked));
    return `${files.length} Markdown files`;
  },
};

const requested = process.argv[2];
if (requested && !Object.hasOwn(validations, requested)) {
  console.error(`Unknown validation: ${requested}`);
  process.exitCode = 1;
} else {
  for (const name of requested ? [requested] : Object.keys(validations)) {
    const issues = [];
    try {
      const coverage = await validations[name](issues);
      if (!issues.length) console.log(`PASS ${name} (${coverage})`);
    } catch (error) {
      issues.push(error.message);
    }
    if (issues.length) {
      console.error(`FAIL ${name}\n${issues.join('\n')}`);
      process.exitCode = 1;
    }
  }
}

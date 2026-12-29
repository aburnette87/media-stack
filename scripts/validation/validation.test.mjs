import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'yaml';
import { checkMarkdownLinks, validateMarkdown } from './markdown.mjs';
import { checkTdarrJavaScript } from './syntax.mjs';
import { validateFlows } from './tdarr.mjs';

const node = (id, inputsDB, pluginName = 'inputFile') => ({
  id, pluginName, inputsDB, sourceRepo: 'Community', version: '2.0.0',
});
const flow = (id, flowPlugins, flowEdges = []) => ({
  file: `${id}.json`, data: { _id: id, name: id, flowPlugins, flowEdges },
});
const edge = (id, source, target, sourceHandle = 'err1') => ({
  id, source, target, sourceHandle, targetHandle: null,
});

test('Tdarr accepts disconnected nodes, error edges, same-flow jumps and start targets', () => {
  const first = flow('first', [
    node('entry'),
    node('disconnected'),
    node('jump', { flowId: 'second', pluginId: 'target' }, 'goToFlow'),
    node('local', { flowId: 'first', pluginId: 'entry' }, 'goToFlow'),
  ], [edge('edge', 'entry', 'jump')]);
  const second = flow('second', [
    node('target'),
    node('older-jump', { flowId: 'first' }, 'goToFlow'),
    node('explicit-start', { flowId: 'first', pluginId: 'start' }, 'goToFlow'),
  ]);
  assert.deepEqual(validateFlows([first, second]), []);
});

test('Tdarr rejects duplicate IDs, unresolved endpoints and malformed handles', () => {
  const broken = flow('broken', [node('entry'), node('entry')], [
    edge('edge', 'missing', 'entry'),
    edge('edge', 'entry', 'missing', 'error'),
  ]);
  const issues = validateFlows([broken, flow('broken', [])]).join('\n');
  for (const diagnostic of [
    'duplicate node ID', 'duplicate edge ID', 'duplicate flow ID',
    'unknown source node', 'unknown target node', 'expected a numbered or error output handle',
  ]) {
    assert.ok(issues.includes(diagnostic), diagnostic);
  }
});

test('Tdarr reports malformed exports and unresolved jumps', () => {
  const issues = validateFlows([
    { file: 'bad.json', data: null },
    flow('first', [
      node('missing-flow', { flowId: 'absent' }, 'goToFlow'),
      node('missing-node', { flowId: 'second', pluginId: 'absent' }, 'goToFlow'),
    ]),
    flow('second', [node('target')]),
  ]).join('\n');
  assert.match(issues, /bad\.json: expected a flow object/);
  assert.match(issues, /missing-flow: unknown destination flow absent/);
  assert.match(issues, /missing-node: unknown destination node absent in second\.json/);
});

test('Tdarr JavaScript accepts runtime bindings and never invokes the compiled function', () => {
  const result = checkTdarrJavaScript([flow('first', [
    node('code', { code: 'throw Error("executed"); module.exports = () => args.inputFileObj;' }, 'customFunction'),
  ])]);
  assert.deepEqual(result, { count: 1, issues: [] });
});

test('Tdarr JavaScript reports invalid syntax and missing custom function code', () => {
  const result = checkTdarrJavaScript([flow('first', [
    node('broken', { code: 'const x = ;' }, 'customFunction'),
    node('missing', {}, 'customFunction'),
  ])]);
  assert.equal(result.count, 2);
  assert.match(result.issues[0], /first\.json node broken: Unexpected token/);
  assert.match(result.issues[1], /first\.json node missing: expected nonempty/);
});

test('Markdown resolves tracked paths, duplicate headings, references and directory links', () => {
  const docs = new Map([
    ['README.md', [
      '# Start', '', '[Guide][guide]', '[Directory](docs/)', '[Root path](/docs/Guide%20Name.md)',
      '[Duplicate](docs/Guide%20Name.md#check-in-1)', '[Self](#start)', '![Logo](docs/logo.png)',
      '`[Example](missing.md)`', '', '[guide]: docs/Guide%20Name.md#check-in',
    ].join('\n')],
    ['docs/Guide Name.md', '# Check `in`\n\n## Check in\n'],
  ]);
  assert.deepEqual(checkMarkdownLinks(docs, [...docs.keys(), 'docs/logo.png']), []);
});

test('Markdown catches missing paths, case mismatches and invalid anchors', () => {
  const docs = new Map([
    ['README.md', '[Case](guide.md)\n[Bad heading](Guide.md#wrong)\n[Outside](../file.md)\n[Bad URL](%FF.md)\n'],
    ['Guide.md', '# Correct\n'],
  ]);
  const issues = checkMarkdownLinks(docs, [...docs.keys()]);
  assert.equal(issues.length, 4);
  assert.match(issues[0], /not tracked: guide\.md/);
  assert.match(issues[1], /missing Markdown heading: Guide\.md#wrong/);
  assert.match(issues[2], /not tracked: \.\.\/file\.md/);
  assert.match(issues[3], /invalid URL encoding/);
});

test('Markdown enforces documented formatting rules', async () => {
  const issues = await validateMarkdown(new Map([['README.md', '# First\n### Jump\n']]), ['README.md']);
  assert.ok(issues.some((issue) => issue.includes('MD001')), issues.join('\n'));
});

test('every validation job is a direct dependency of the aggregate check', () => {
  const workflow = new URL('../../.github/workflows/ci.yml', import.meta.url);
  const { jobs } = parse(readFileSync(workflow, 'utf8'));
  const { 'media-stack-ci': aggregate, ...validations } = jobs;
  assert.equal(aggregate.name, 'media-stack-ci');
  assert.deepEqual([...aggregate.needs].sort(), Object.keys(validations).sort());
});

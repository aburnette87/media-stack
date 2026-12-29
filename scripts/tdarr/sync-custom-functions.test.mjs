import assert from 'node:assert/strict';
import { execFileSync, spawnSync } from 'node:child_process';
import { copyFile, mkdir, mkdtemp, readFile, readdir, rm, symlink, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const repo = fileURLToPath(new URL('../..', import.meta.url));
const script = 'scripts/tdarr/sync-custom-functions.mjs';
const baseline = 'tdarr/flows/baseline/';
const output = 'tdarr/flows/javascript/';
const input = output + '1 - Input/';
const inventory = output + 'README.md';
const custom = (id, name = 'Fixture ' + id, code = 'module.exports=()=>42;') =>
  ({ id, name, pluginName: 'customFunction', inputsDB: { code } });

async function fixture(t) {
  const cwd = await mkdtemp(join(tmpdir(), 'tdarr-sync-'));
  t.after(() => rm(cwd, { recursive: true, force: true, maxRetries: 5 }));
  const git = (...args) => execFileSync('git', args, { cwd, stdio: 'pipe' });
  git('init', '-q');
  git('config', 'core.autocrlf', 'false');
  for (const source of [script, 'scripts/validation/syntax.mjs']) {
    const destination = join(cwd, source);
    await mkdir(dirname(destination), { recursive: true });
    await copyFile(join(repo, source), destination);
  }
  await symlink(join(repo, 'node_modules'), join(cwd, 'node_modules'), 'junction');

  async function write(file, text) {
    await mkdir(dirname(join(cwd, file)), { recursive: true });
    await writeFile(join(cwd, file), text, 'utf8');
  }

  async function flow(nodes, name = '1 - Input', set = 'baseline') {
    const file = 'tdarr/flows/' + (set ? set + '/' : '') + name + '.json';
    const content = JSON.stringify({ name, flowPlugins: nodes, flowEdges: [] }, null, 2) + '\n';
    await write(file, content);
    git('add', '--', file);
    return file;
  }

  function run(mode, ...errors) {
    const result = spawnSync(process.execPath, [script, mode], { cwd, encoding: 'utf8' });
    assert.ifError(result.error);
    assert.equal(result.status, errors.length ? 1 : 0, result.stderr);
    for (const error of errors) assert.match(result.stderr, error);
    return result.stdout;
  }

  return {
    cwd, flow, write, run,
    stage: () => git('add', '-A', '--', output),
    untrack: (file) => git('update-index', '--force-remove', '--', file),
    read: (file) => readFile(join(cwd, file), 'utf8'),
    remove: (file) => rm(join(cwd, file)),
  };
}

test('formats every plugin by type, including disabled and disconnected nodes, and never executes code', async (t) => {
  const f = await fixture(t);
  const file = await f.flow([
    custom('id1', 'Display name without the plugin type', 'throw Error("executed");\nreturn module.exports;'),
    { ...custom('id2'), fpEnabled: false },
    { ...custom('fake', 'customFunction'), pluginName: 'comment' },
  ]);
  const original = await f.read(file);
  assert.match(f.run('generate'), /2 Tdarr custom functions/);
  assert.match(await f.read(input + 'id1.js'), /throw Error\('executed'\);\nreturn module.exports;\n/u);
  assert.match(await f.read(input + 'id2.js'), /module\.exports = \(\) => 42;/u);
  await assert.rejects(f.read(input + 'fake.js'), { code: 'ENOENT' });
  assert.equal(await f.read(file), original);
  assert.match(await f.read(inventory), /Total custom functions:\*\* 2/);
  f.run('check', /generated file is not tracked/);
  f.stage();
  f.run('check');
});

test('isolates identical IDs across flows and sets, and only reads tracked flow exports', async (t) => {
  const f = await fixture(t);
  await f.flow([custom('shared')]);
  await f.flow([custom('shared')], '2 - Prep');
  await f.flow([custom('shared')], '1 - Input', 'alternate/nested');
  await f.flow([custom('shared')], '1 - Input', '');
  await f.write(baseline + 'untracked.json', 'deliberately invalid');
  f.run('generate');
  for (const file of [
    input + 'shared.js',
    output + '2 - Prep/shared.js',
    output + '_sets/nested/alternate/nested/1 - Input/shared.js',
    output + '_sets/root/1 - Input/shared.js',
  ]) {
    assert.match(await f.read(file), /Node ID: shared/);
  }
  const list = await f.read(inventory);
  assert.ok(list.includes('](../baseline/1%20-%20Input.json)'));
  assert.ok(list.includes('](_sets/nested/alternate/nested/1%20-%20Input/shared.js)'));
  f.stage();
  f.run('check');
});

test('rejects duplicate IDs, portable filename violations, and case collisions before writing', async (t) => {
  const f = await fixture(t);
  await f.flow([
    custom('same'), { ...custom('same', 'Other plugin'), pluginName: 'comment' },
    custom('Case'), custom('case'),
    custom('../outside'), custom('CON'), custom('evil\\path'), custom('trailing.'),
  ]);
  f.run('generate', /"same" \("Other plugin"\).*duplicate node ID/,
    /"case".*expected .*\/case\.js.*ambiguous output path/, /"\.\.\/outside".*invalid customFunction/,
    /"CON".*invalid customFunction/, /evil.*invalid customFunction/, /trailing.*invalid customFunction/);
  f.run('check', /duplicate node ID/, /ambiguous output path/);
  await assert.rejects(readdir(join(f.cwd, output)), { code: 'ENOENT' });
});

test('reports file and inventory drift without modifying either source or output', async (t) => {
  const f = await fixture(t);
  await f.flow([custom('review')]);
  f.run('generate');
  f.stage();
  const file = input + 'review.js';
  const original = await f.read(file);
  const list = await f.read(inventory);
  await f.remove(file);
  f.run('check', /Flow "1 - Input", node "review" \("Fixture review"\), expected .*\/review\.js.*missing/);
  await assert.rejects(f.read(file), { code: 'ENOENT' });

  await f.write(file, original + '// changed outside JSON\n');
  await f.write(inventory, list.replace('functions:** 1', 'functions:** 9'));
  f.run('check', /review\.js.*outdated/, /javascript\/README\.md: generated file is outdated/);
  assert.match(await f.read(file), /changed outside JSON/);
  assert.match(await f.read(inventory), /functions:\*\* 9/);

  f.run('generate');
  await f.flow([custom('review', 'Fixture review', 'module.exports=()=>43;')]);
  f.run('check', /review\.js.*outdated/);
  assert.equal(await f.read(file), original);
  f.run('generate');
  assert.match(await f.read(file), /=> 43/);
  f.run('check');
});

test('updates display names and detects deleted or renamed IDs without removing manual files', async (t) => {
  const f = await fixture(t);
  await f.flow([custom('renamed'), custom('deleted'), custom('stable'), custom('oldCase')]);
  f.run('generate');
  f.stage();
  await f.write(input + 'manual.js', '// Hand maintained.\n');
  await f.write(output + 'notes.txt', 'Keep these notes.\n');
  await f.flow([custom('newId'), custom('stable', 'New display name'), custom('OldCase')]);
  f.run('check', /deleted\.js.*orphaned/, /renamed\.js.*orphaned/,
    /newId\.js.*missing/, /stable\.js.*outdated/, /OldCase\.js.*(unsafe|ambiguous)/);
  f.run('generate');
  for (const id of ['renamed', 'deleted']) await assert.rejects(f.read(input + id + '.js'), { code: 'ENOENT' });
  assert.ok((await readdir(join(f.cwd, input))).includes('OldCase.js'));
  assert.match(await f.read(input + 'stable.js'), /Node: New display name/);
  assert.equal(await f.read(input + 'manual.js'), '// Hand maintained.\n');
  assert.equal(await f.read(output + 'notes.txt'), 'Keep these notes.\n');
  // Stage case-only renames explicitly on case-insensitive filesystems.
  f.untrack(input + 'oldCase.js');
  f.stage();
  f.run('check');
});

test('never overwrites a manual file or follows an output directory junction', async (t) => {
  const f = await fixture(t);
  await f.flow([custom('owned')]);
  await f.write(input + 'owned.js', '// local hand-written code\n');
  f.run('generate', /owned\.js.*refusing to replace an unmanaged file/);
  assert.equal(await f.read(input + 'owned.js'), '// local hand-written code\n');
  const directory = resolve(f.cwd, input);
  await rm(directory, { recursive: true });
  const outside = join(f.cwd, 'other');
  await mkdir(outside);
  await symlink(outside, directory, 'junction');
  try {
    f.run('generate', /owned\.js.*unsafe or ambiguous output path/);
    assert.deepEqual(await readdir(outside), []);
  } finally {
    await rm(directory);
  }
});

test('rejects non-extractable or invalid CommonJS before updating the outputs', async (t) => {
  const f = await fixture(t);
  await f.flow([
    custom('broken', 'Syntax error', 'const value = ;'),
    custom('missing', 'Missing code', null),
    custom('binding', 'CommonJS binding collision', 'const module = {};'),
    custom('nested', 'Top-level await', 'await someCall();'),
  ]);
  f.run('check', /"broken" \("Syntax error"\).*broken\.js.*Unexpected token/,
    /"missing".*expected nonempty inputsDB\.code/, /"binding".*already been declared/,
    /"nested".*await is only valid/);
  f.run('generate', /broken\.js.*Unexpected token/);
  await assert.rejects(f.read(inventory), { code: 'ENOENT' });
});

test('preserves escaped code, comments, Unicode, regex and template literals with stable LF bytes', async (t) => {
  const f = await fixture(t);
  const lines = [
    '#!/usr/bin/env node',
    '// preserve this comment',
    "const quote = 'd\\'été 🌙\\nsecond line';",
    'const continued = "first\\',
    'second";',
    'const pattern = /a\\/b[\\u00e9]/iu;',
    'const text = String.raw`a\\n \${quote}',
    'literal \\` tick`;',
    'const html = htmlTag`<i>  spaced  </i>`;',
    'module.exports={quote,continued,pattern,text,html};',
  ];
  const name = 'Comment */ [test]| café\u2028next line';
  const source = await f.flow([custom('complex', name, lines.join('\r\n'))]);
  const file = input + 'complex.js';
  const original = await f.read(source);
  f.run('generate');
  const body = await f.read(file);
  const list = await f.read(inventory);
  assert.ok(body.startsWith('#!/usr/bin/env node\n/**'));
  assert.ok(body.includes('Comment *\\/ [test]| café\\u{2028}next line'));
  assert.ok(body.includes('// preserve this comment'));
  assert.ok(body.includes("d\\'été 🌙\\nsecond line") || body.includes("d'été 🌙\\nsecond line"));
  assert.match(body, /first(?:\\\n)?second/);
  assert.ok(body.includes(lines[5]));
  assert.ok(body.includes(lines.slice(6, 8).join('\n')));
  assert.ok(body.includes(lines[8]));
  assert.ok(!body.includes('\r'));
  assert.ok(list.includes('&#124;'));
  assert.equal(await f.read(source), original);

  assert.match(f.run('generate'), /0 files updated, 0 orphaned files removed/);
  await f.flow([custom('complex', name, lines.join('\n'))]);
  f.stage();
  f.run('check');
  assert.equal(await f.read(file), body);
  assert.equal(await f.read(inventory), list);
  await f.write(file, body.replaceAll('\n', '\r\n'));
  f.run('check', /complex\.js.*outdated/);
  f.run('generate');
  assert.equal(await f.read(file), body);
});

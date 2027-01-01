import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const flow = JSON.parse(fs.readFileSync(
  new URL('../../tdarr/flows/baseline/1 - Input.json', import.meta.url), 'utf8',
));
const code = flow.flowPlugins.find((plugin) => plugin.id === 'uhdProbe01').inputsDB.code;
const source = '/sanitized/tdarr/media/movies/uhd/Fixture.mkv';
const header = 'b5003c00010401';

function registeredSei(signature, body) {
  const payload = Buffer.concat([Buffer.from(signature, 'hex'), body]);
  const rbsp = Buffer.concat([Buffer.from([4, payload.length]), payload, Buffer.from([0x80])]);
  const escaped = rbsp.toString('latin1').replace(/\x00\x00(?=[\x00-\x03])/g, '\x00\x00\x03');
  return Buffer.concat([Buffer.from('000000014e01', 'hex'), Buffer.from(escaped, 'latin1')]);
}

const hdr10PlusBody = Buffer.from('404000000001000000010000000100', 'hex');

async function classify(metadata, stream = {}, { size = 3, killed = false } = {}) {
  const video = {
    index: 0, codec_type: 'video', codec_name: 'hevc', width: 3840, height: 2160,
    pix_fmt: 'yuv420p10le', color_transfer: 'smpte2084', color_primaries: 'bt2020', color_space: 'bt2020nc',
    side_data_list: [{ side_data_type: 'Mastering display metadata' }], ...stream,
  };
  const logs = [];
  let metadataTimeout;
  const dependencies = {
    fs: { promises: { realpath: async () => source, lstat: async () => ({
      dev: 1, ino: 2, size, mtimeMs: 4, ctimeMs: 5, isFile: () => true,
    }) } },
    path: path.posix,
    child_process: {},
    util: { promisify: () => async (binary, _args, options) => {
      if (binary === 'ffprobe') return { stdout: JSON.stringify({ streams: [video] }) };
      metadataTimeout = options.timeout;
      if (killed) throw Object.assign(new Error('Command failed'), {
        cmd: 'ffmpeg', killed: true, signal: 'SIGKILL',
      });
      return { stdout: metadata };
    } },
  };
  const module = { exports: {} };
  new Function('module', 'require', code)(module, name => dependencies[name]);
  const result = await module.exports({
    inputFileObj: { _id: source }, originalLibraryFile: { _id: source },
    variables: { user: {} }, jobLog: line => logs.push(line),
  });
  return { ...result, logs, metadataTimeout };
}

test('metadata inspection budgets for large files while a killed scan still holds', async () => {
  const metadata = registeredSei(header, hdr10PlusBody);
  const small = await classify(metadata);
  assert.equal(small.metadataTimeout, 900000);
  const large = await classify(metadata, {}, { size: 80 * 1024 ** 3 });
  assert.equal(large.metadataTimeout, 5240000);
  assert.equal(large.outputNumber, 1);
  const killed = await classify(metadata, {}, { size: 160 * 1024 ** 3, killed: true });
  assert.equal(killed.metadataTimeout, 7200000);
  assert.equal(killed.outputNumber, 2);
  assert.match(killed.logs.at(-1), /metadata inspection timed out after 7200 seconds/);
});

test('version 1 HDR10+ on an HDR10 base is copy-only', async () => {
  const result = await classify(registeredSei(header, hdr10PlusBody));
  assert.equal(result.outputNumber, 1);
  assert.equal(result.variables.user.uhd_video_policy.classification, 'HDR10+');
  assert.equal(result.variables.user.uhd_video_copy, 'true');
});

test('unknown T.35 application versions and truncated HDR10+ still hold', async () => {
  const unknown = await classify(registeredSei('b5003c00010402', hdr10PlusBody));
  assert.equal(unknown.outputNumber, 2);
  assert.match(unknown.logs.at(-1), /Unsupported ITU-T T\.35 header: b5003c00010402/);
  const truncated = await classify(registeredSei(header, Buffer.alloc(0)));
  assert.equal(truncated.outputNumber, 2);
  assert.match(truncated.logs.at(-1), /Truncated or invalid HDR10\+ payload/);
});

test('HDR10+ holds if paired with HLG or a Dolby Vision NAL unit', async () => {
  const plus = registeredSei(header, hdr10PlusBody);
  const hlg = await classify(plus, { color_transfer: 'arib-std-b67' });
  assert.equal(hlg.outputNumber, 2);
  assert.match(hlg.logs.at(-1), /requires a supported HDR10 base layer/);
  const hybrid = await classify(Buffer.concat([plus, Buffer.from('000000017c0180', 'hex')]));
  assert.equal(hybrid.outputNumber, 2);
  assert.match(hybrid.logs.at(-1), /Dolby Vision or layered video/);
});

test('Prep bypasses the in-place statistics tagger when UHD video will be copied', () => {
  const prep = JSON.parse(fs.readFileSync(
    new URL('../../tdarr/flows/baseline/2 - Prep.json', import.meta.url), 'utf8',
  ));
  const destinations = source => Object.fromEntries(prep.flowEdges
    .filter(edge => edge.source === source).map(edge => [edge.sourceHandle, edge.target]));
  const gate = prep.flowPlugins.find(plugin => plugin.id === 'uhdPrepTag');
  assert.equal(gate.pluginName, 'checkFlowVariable');
  assert.deepEqual(gate.inputsDB, {
    variable: '{{{args.variables.user.uhd_video_copy}}}', value: 'true', condition: '==',
  });
  assert.equal(destinations('AZnEHlAaQ')['1'], gate.id);
  assert.equal(prep.flowPlugins.find(plugin => plugin.id === destinations(gate.id)['2']).pluginName, 'runMkvPropEdit');
  assert.equal(destinations(gate.id)['1'], 'wpTkxtpa6');
});

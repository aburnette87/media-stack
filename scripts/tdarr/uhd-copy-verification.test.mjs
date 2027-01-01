import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import path from 'node:path';
import { createInterface } from 'node:readline';
import { Readable } from 'node:stream';
import test from 'node:test';

const flow = JSON.parse(fs.readFileSync(
  new URL('../../tdarr/flows/baseline/5 - Save File.json', import.meta.url), 'utf8',
));
const code = flow.flowPlugins.find(p => p.id === 'uhdVerify1').inputsDB.code;
const source = '/sanitized/tdarr/media/movies/uhd/Fixture.mkv';
const candidate = '/cache/Fixture.mkv';
const configuration = Buffer.concat([
  Buffer.from('012220000000b0000000000099f000fcfdfafa00000f02', 'hex'),
  Buffer.from('a000010003400101a7000100034e0180', 'hex'),
]);

function hexdump(data) {
  const lines = [];
  for (let offset = 0; offset < data.length; offset += 16) {
    const groups = data.subarray(offset, offset + 16).toString('hex').match(/.{1,4}/g).join(' ');
    lines.push(`${offset.toString(16).padStart(8, '0')}: ${groups.padEnd(39)}  ........`);
  }
  return '\n' + lines.join('\n') + '\n';
}

async function verify({
  original = configuration, copied, packetHash = 'a', time = '0.042000',
  sourceSize = 3, candidateSize = 3, candidateSignal,
}) {
  const stat = { dev: 1, ino: 2, size: 3, mtimeMs: 4, ctimeMs: 5, nlink: 1, isFile: () => true };
  const logs = [];
  const packetTimeouts = [];
  const dependencies = {
    fs: {
      promises: {
        lstat: async file => ({ ...stat, size: file === source ? sourceSize : candidateSize }),
        realpath: async file => file,
      },
      createReadStream: () => Readable.from([Buffer.from('fixture')]),
    },
    path: path.posix,
    crypto: { createHash },
    readline: { createInterface },
    util: { promisify: () => async (_binary, args) => {
      const data = args.at(-1) === source ? original : copied;
      const extradataHash = 'SHA256:' + createHash('sha256').update(data).digest('hex');
      return { stdout: JSON.stringify({ streams: [{
        index: 0, codec_type: 'video', codec_name: 'hevc', width: 3840, height: 2160,
        extradata: hexdump(data), extradata_size: data.length, extradata_hash: extradataHash,
      }] }) };
    } },
    child_process: { spawn: (_binary, args, options) => {
      const process = new EventEmitter();
      const isSource = args.at(-1) === source;
      packetTimeouts.push(options.timeout);
      process.stdout = Readable.from([
        'packet|pts_time=0.000000|duration_time=0.041000|data_hash=SHA256:' + 'a'.repeat(64) + '\n',
        'packet|pts_time=' + (isSource ? '0.042000' : time) + '|duration_time=0.041000|data_hash=SHA256:'
          + (isSource ? 'a' : packetHash).repeat(64) + '\n',
      ]);
      process.stdout.on('end', () => {
        const signal = isSource ? undefined : candidateSignal;
        process.emit('close', signal ? null : 0, signal);
      });
      return process;
    } },
  };
  const module = { exports: {} };
  new Function('module', 'require', code)(module, name => dependencies[name]);
  const result = await module.exports({
    inputFileObj: { _id: candidate }, originalLibraryFile: { _id: source }, jobLog: line => logs.push(line),
    variables: { user: { uhd_video_policy: { mode: 'copy', source, fingerprint: `1:2:${sourceSize}:4:5` } } },
  });
  return { ...result, logs, packetTimeouts };
}

test('packet scans use each file size and a killed working-file probe blocks staging', async () => {
  const result = await verify({
    copied: remuxedConfiguration(), sourceSize: 80 * 1024 ** 3,
    candidateSize: 90 * 1024 ** 3, candidateSignal: 'SIGKILL',
  });
  assert.deepEqual(result.packetTimeouts, [5240000, 5880000]);
  assert.equal(result.outputNumber, 2);
  assert.match(result.logs.at(-1), /Working file video packet probe killed \(deadline 5880 seconds\)/);
  assert.equal(result.variables.user.uhd_verified_copy, undefined);
});

function remuxedConfiguration() {
  const copied = Buffer.from(configuration);
  copied[23] &= 127;
  copied[31] &= 127;
  return copied;
}

test('Matroska codec-private array completeness can be cleared on an otherwise identical copy', async () => {
  const result = await verify({ copied: remuxedConfiguration(), time: '0.042000' });
  assert.equal(result.outputNumber, 1, result.logs.join('\n'));
  assert.match(result.logs.at(-1), /Verified 2 copied video packets/);
});

test('HEVC byte changes and new completeness assertions still block staging', async () => {
  const copied = remuxedConfiguration();
  copied[copied.length - 1] ^= 1;
  const changedSei = await verify({ copied, time: '0.042000' });
  assert.equal(changedSei.outputNumber, 2);
  assert.match(changedSei.logs.at(-1), /codec data differs beyond array completeness flags/);
  const asserted = await verify({ original: remuxedConfiguration(), copied: configuration, time: '0.042000' });
  assert.equal(asserted.outputNumber, 2);
});

test('allowed completeness flags do not permit packet or timestamp changes', async () => {
  const copied = remuxedConfiguration();
  const changedPacket = await verify({ copied, time: '0.042000', packetHash: 'b' });
  assert.equal(changedPacket.outputNumber, 2);
  assert.match(changedPacket.logs.at(-1), /packet bytes differ/);
  const changedTiming = await verify({ copied, time: '0.043000' });
  assert.equal(changedTiming.outputNumber, 2);
  assert.match(changedTiming.logs.at(-1), /relative timestamps or packet durations differ/);
});

test('Save File routes verified UHD copies around legacy track-statistics writes', () => {
  const destinations = source => Object.fromEntries(flow.flowEdges
    .filter(edge => edge.source === source).map(edge => [edge.sourceHandle, edge.target]));
  const gate = flow.flowPlugins.find(p => p.id === 'uhdSaveTag');
  assert.equal(gate.pluginName, 'checkFlowVariable');
  assert.deepEqual(gate.inputsDB, {
    variable: '{{{args.variables.user.uhd_video_copy}}}', value: 'true', condition: '==',
  });
  assert.equal(destinations('uhdVerify1')['1'], 'CXtJf1P-D');
  assert.equal(destinations('djauVgTtM')['1'], gate.id);
  assert.equal(destinations(gate.id)['1'], 'NsPaSlbgC');
  assert.equal(destinations(gate.id)['2'], '3lzJCICtW');
  assert.equal(destinations('PHgETIBKh')['1'], 'markNorm13');
  assert.equal(destinations('markNorm13')['1'], 'radCapCtx1');
});

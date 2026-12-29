import assert from 'node:assert/strict';
import { EventEmitter } from 'node:events';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';

const flow = JSON.parse(fs.readFileSync(
  new URL('../../tdarr/flows/baseline/3 - Audio.json', import.meta.url), 'utf8',
));
const sourceFile = '/sanitized/tdarr/media/movies/Fixture.mkv';

function fixture(t, { channels = 6, probeMatches = true } = {}) {
  const workDir = fs.mkdtempSync(path.join(os.tmpdir(), 'tdarr-dts-'));
  const workingFile = path.join(workDir, 'Fixture.mkv');
  fs.writeFileSync(workingFile, 'working file identity fixture');
  t.after(() => {
    fs.unlinkSync(workingFile);
    fs.rmdirSync(workDir);
  });
  const streams = [
    { index: 0, codec_type: 'video', codec_name: 'h264' },
    ...['eng', 'jpn'].map((language, index) => ({
      index: index + 1,
      codec_type: 'audio',
      codec_name: 'dts',
      channels: language === 'jpn' ? channels : 6,
      sample_rate: '48000',
      tags: { language },
    })),
    { index: 3, codec_type: 'subtitle', codec_name: 'hdmv_pgs_subtitle', tags: { language: 'eng' } },
  ];
  const probed = streams.filter((stream) => stream.codec_type === 'audio').map((stream) => ({
    ...stream,
    channel_layout: stream.channels === 8 ? '7.1' : '5.1(side)',
    profile: 'DTS-HD MA',
    sample_fmt: 's32p',
    bits_per_raw_sample: '24',
  }));
  if (!probeMatches) probed[0].tags = { language: 'jpn' };

  const movie = {
    id: 1, title: 'Fixture', originalLanguage: { name: 'Japanese' },
    movieFile: { id: 1, path: '/sanitized/manager/movies/Fixture.mkv' },
  };
  const http = {
    get(_url, _options, callback) {
      queueMicrotask(() => {
        const response = new EventEmitter();
        response.statusCode = 200;
        callback(response);
        response.emit('data', Buffer.from(JSON.stringify([movie])));
        response.emit('end');
      });
      return new EventEmitter();
    },
  };
  const capabilities = {
    '-version': 'ffmpeg version fixture',
    '-dispositions': 'default forced',
    'muxer=matroska': 'Muxer matroska',
    'decoder=dts': 'Decoder dca [DCA]',
    'encoder=truehd': 'Encoder truehd\nSupported sample rates: 48000\nSupported sample formats: s32p\nSupported channel layouts: 5.1(side)',
    'encoder=eac3': 'Encoder eac3\nSupported sample rates: 48000\nSupported sample formats: fltp\nSupported channel layouts: 5.1(side)',
    'encoder=aac': 'Encoder aac\nSupported sample rates: 48000\nSupported sample formats: fltp',
  };
  const dependencies = {
    fs, path, http, url: { URL },
    util: { promisify: () => async (_binary, args) => {
      assert.equal(args.at(-1), workingFile);
      return { stdout: JSON.stringify({ streams: probed }) };
    } },
    child_process: { execFile: (_binary, args, _options, callback) => {
      assert.ok(Object.hasOwn(capabilities, args.at(-1)));
      callback(null, capabilities[args.at(-1)], '');
    } },
  };
  let variables = {};
  async function run(id, editScan = () => {}) {
    const scan = structuredClone(streams);
    editScan(scan);
    const module = { exports: {} };
    const code = flow.flowPlugins.find((plugin) => plugin.id === id).inputsDB.code;
    new Function('module', 'require', 'process', code)(
      module, (name) => {
        assert.ok(Object.hasOwn(dependencies, name), name);
        return dependencies[name];
      }, { env: { RADARR_API_KEY: 'fixture' } },
    );
    const result = await module.exports({
      workDir,
      inputFileObj: { _id: workingFile, ffProbeData: { streams: scan } },
      originalLibraryFile: { _id: sourceFile },
      variables: structuredClone(variables),
      ffmpegPath: 'fixture-ffmpeg',
      jobLog() {},
    });
    variables = result.variables;
    return result;
  }
  return { run, workingFile };
}

test('verified DTS metadata survives independent scans through command activation', async (t) => {
  const { run } = fixture(t);
  const result = await run('XNyyRIFaP');
  assert.equal(result.outputNumber, 1);
  const planned = await run('8GWAQX94H');
  assert.deepEqual(planned.variables.user.audio_plan.audio.map((track) => [
    track.language, track.codec, track.channelLayout,
  ]), [
    ['jpn', 'truehd', '5.1(side)'], ['eng', 'eac3', '5.1(side)'], ['eng', 'aac', 'stereo'],
  ]);
  assert.equal(planned.variables.user.audio_plan.subtitles[0].sourceStreamIndex, 3);
  assert.equal((await run('EPWFfbL7J')).outputNumber, 1);
  const execution = (await run('5_SJWENb0')).variables;
  assert.ok(execution.user.audio_execution_request.activated);
  assert.ok(execution.ffmpegCommand.streams[1].outputArgs.includes('s32p'));
  assert.equal(result.outputFileObj.ffProbeData.streams[1].profile, undefined);
});

test('a later scan with conflicting layout or bit depth is rejected', async (t) => {
  const { run } = fixture(t);
  await run('XNyyRIFaP');
  await assert.rejects(run('8GWAQX94H', (scan) => {
    scan[1].channel_layout = '5.1';
  }), /DTS probe metadata changed at stream 1/);
  await run('8GWAQX94H');
  await assert.rejects(run('EPWFfbL7J', (scan) => {
    scan[2].bits_per_raw_sample = '16';
  }), /DTS probe metadata changed at stream 2/);
});

test('a changed working file invalidates the probe before command activation', async (t) => {
  const { run, workingFile } = fixture(t);
  await run('XNyyRIFaP');
  await run('8GWAQX94H');
  await run('EPWFfbL7J');
  fs.appendFileSync(workingFile, 'changed');
  await assert.rejects(run('5_SJWENb0'), /Working file changed since the DTS probe/);
});

test('a probe with mismatched stream tags cannot supply DTS metadata', async (t) => {
  const { run } = fixture(t, { probeMatches: false });
  await run('XNyyRIFaP');
  await run('8GWAQX94H');
  const result = await run('EPWFfbL7J');
  assert.equal(result.outputNumber, 2);
  assert.ok(result.variables.user.audio_command_preview.blockingIssues.includes('source_layout_missing_stream_1'));
});

test('the verified eight-channel DTS path still copies the original track', async (t) => {
  const { run } = fixture(t, { channels: 8 });
  await run('XNyyRIFaP');
  const result = await run('8GWAQX94H');
  const track = result.variables.user.audio_plan.audio[0];
  assert.deepEqual([track.action, track.codec, track.channelLayout], ['copy', 'dts', '7.1']);
  assert.equal((await run('EPWFfbL7J')).outputNumber, 1);
});

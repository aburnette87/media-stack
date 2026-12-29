/**
 * GENERATED FILE — DO NOT EDIT DIRECTLY (Tdarr customFunction sync)
 *
 * Flow: 5 - Save File
 * Node: Save File - Write processing policy marker
 * Node ID: markNorm13
 * Source: tdarr/flows/baseline/5 - Save File.json
 *
 * Regenerate: npm run tdarr:js:generate
 */

/*
 * Save File - Write processing policy marker
 * Tdarr customFunction: output 1 continue, output 2 stop/retain file.
 * Place BEFORE Capture Import Context / Prepare Content Approval.
 */

module.exports = async (args) => {
  const fs = require('fs').promises;
  const path = require('path');
  const exec = require('util').promisify(require('child_process').execFile);
  const KEY = 'TDARR_PROCESSING_POLICY',
    VALUE = 'movies-v1';
  args.variables = args.variables || {};
  const user = (args.variables.user = args.variables.user || {});
  const lib = (args.userVariables || {}).library || {};
  let out = args.inputFileObj,
    temp;
  const result = (n) => ({
    outputFileObj: out,
    outputNumber: n,
    variables: args.variables,
  });
  const check = (ok, text) => {
    if (!ok) throw new Error(text);
  };
  const run = async (binary, argv) => {
    try {
      return (
        await exec(binary, argv, {
          timeout: 120000,
          maxBuffer: 16 * 1024 * 1024,
        })
      ).stdout;
    } catch (e) {
      throw new Error(
        `${path.basename(binary)} failed (${e.code || 'timeout'}); retain file for inspection`,
      );
    }
  };
  const probe = async (file) =>
    JSON.parse(
      await run(String(lib.tdarr_ffprobe_path || 'ffprobe'), [
        '-v',
        'error',
        '-show_format',
        '-show_streams',
        '-of',
        'json',
        file,
      ]),
    );
  const markers = (data) =>
    Object.entries((data.format || {}).tags || {}).filter(
      ([k]) => k.toUpperCase() === KEY,
    );
  try {
    const source = String((args.originalLibraryFile || {})._id || '');
    if (!source.startsWith('/sanitized/tdarr/media/movies/')) return result(1);
    if (
      String(lib.test_mode).toLowerCase() === 'true' ||
      String(lib.radarr_import_enabled).toLowerCase() !== 'true'
    )
      return result(1);
    check(
      args.variables.healthCheck === 'Success',
      'Successful health check required before marking',
    );
    const file = String(out._id || '');
    check(
      path.isAbsolute(file) &&
        path.normalize(file) === file &&
        /\.mkv$/i.test(file),
      'Expected absolute MKV working-file path',
    );
    const st = await fs.lstat(file);
    check(
      st.isFile() && !st.isSymbolicLink() && st.nlink === 1 && st.size > 0,
      'Marker requires an independent regular working file',
    );
    const real = await fs.realpath(file);
    check(
      !real.startsWith('/sanitized/tdarr/media/movies/') &&
        real !== (await fs.realpath(source)),
      'Refusing to mark an original library file',
    );
    check(
      !user.radarr_review_approval &&
        !user.radarr_review_pending &&
        !user.radarr_import_context,
      'Marker must precede approval and import context',
    );
    const copy = user.uhd_verified_copy;
    const hashFile = async () => {
      const digest = require('crypto').createHash('sha256');
      for await (const chunk of require('fs').createReadStream(file))
        digest.update(chunk);
      return digest.digest('hex');
    };
    if (user.uhd_video_policy?.mode === 'copy') {
      check(
        copy?.source === source && (await hashFile()) === copy.sha256,
        'UHD copy changed before marking',
      );
    }
    const before = await probe(file);
    const found = markers(before);
    check(
      found.length === 0 || (found.length === 1 && found[0][1] === VALUE),
      'Different processing policy present; review required',
    );
    temp = await fs.mkdtemp(path.join(require('os').tmpdir(), 'tdarr-tags-'));
    const xmlPath = path.join(temp, 'tags.xml');
    const extract = String(lib.tdarr_mkvextract_path || 'mkvextract');
    const edit = String(lib.tdarr_mkvpropedit_path || 'mkvpropedit');
    await run(extract, [file, 'tags', xmlPath]);
    let xml;
    try {
      xml = await fs.readFile(xmlPath, 'utf8');
    } catch (e) {
      if (e.code !== 'ENOENT') throw e;
      xml = '<?xml version="1.0" encoding="UTF-8"?>\n<Tags>\n</Tags>\n';
    }
    const count = (
      xml.match(/<Name>\s*TDARR_PROCESSING_POLICY\s*<\/Name>/gi) || []
    ).length;
    check(
      count === found.length,
      'Conflicting or track-specific processing marker; review required',
    );
    if (!found.length) {
      check(
        (xml.match(/<\/Tags>/g) || []).length === 1,
        'Unexpected extracted tags XML',
      );
      const tag = `<Tag><Targets/><Simple><Name>${KEY}</Name><String>${VALUE}</String></Simple></Tag>\n`;
      await fs.writeFile(
        xmlPath,
        xml.replace('</Tags>', tag + '</Tags>'),
        'utf8',
      );
      await run(edit, [file, '--tags', `all:${xmlPath}`]);
      // Container metadata only: preserve the working file's timestamps.
      await fs.utimes(file, st.atime, st.mtime);
    }
    const after = await probe(file);
    const verified = markers(after);
    check(
      verified.length === 1 && verified[0][1] === VALUE,
      'Marker readback failed',
    );
    const layout = (data) =>
      (data.streams || []).map((s) => ({
        index: s.index,
        codec: s.codec_name,
        type: s.codec_type,
        width: s.width,
        height: s.height,
        channels: s.channels,
        disposition: s.disposition,
        tags: s.tags,
      }));
    check(
      JSON.stringify(layout(before)) === JSON.stringify(layout(after)),
      'Stream metadata changed unexpectedly',
    );
    const oldTags = { ...((before.format || {}).tags || {}) };
    const newTags = (after.format || {}).tags || {};
    check(
      Object.entries(oldTags).every(([k, v]) => newTags[k] === v),
      'Existing global tag changed unexpectedly',
    );
    out = { ...out, ffProbeData: { ...(out.ffProbeData || {}), ...after } };
    if (copy?.source === source) copy.sha256 = await hashFile();
    user.tdarr_processing_policy = VALUE;
    args.jobLog(
      `[Processing marker] Verified ${KEY}=${VALUE}; approval and import hashes will include this marker.`,
    );
    return result(1);
  } catch (e) {
    user.tdarr_marker_error = String(e.message || e);
    args.jobLog(`[Processing marker] STOP: ${user.tdarr_marker_error}`);
    return result(2);
  } finally {
    if (temp) await fs.rm(temp, { recursive: true, force: true });
  }
};

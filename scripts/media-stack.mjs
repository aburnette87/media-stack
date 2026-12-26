import { readFile, mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { parseEnv, parseArgs } from 'node:util';

const { values } = parseArgs({ options: {
  inventory: { type: 'boolean' },
  root: { type: 'string', default: fileURLToPath(new URL('..', import.meta.url)) },
}});
const root = resolve(values.root);
const env = parseEnv(await readFile(resolve(root, '.env'), 'utf8').catch((error) => {
  if (error.code === 'ENOENT') return '';
  throw new Error('Unable to read local environment');
}));
const secrets = Object.entries(env)
  .filter(([key, value]) => value && /(?:TOKEN|KEY|PASSWORD|USERNAME)$/.test(key))
  .map(([, value]) => value);
const fields = (object, keys) => Object.fromEntries(keys.split(' ')
  .filter((key) => Object.hasOwn(object ?? {}, key))
  .map((key) => [key, object[key]]));
const rows = (keys) => (list) => list.map((entry) => fields(entry, keys));
const version = (value) => {
  const candidate = String(value ?? '');
  return /^v?\d+(\.\d+){1,4}(?:[-+][a-z\d.-]+)?$/i.test(candidate) &&
    !secrets.some((secret) => candidate === secret) ? candidate : undefined;
};

class ProbeError extends Error {
  constructor(code) { super(code); this.code = code; }
}

// The caller supplies only fixed routes and the qBittorrent session login.
function client(base, auth) {
  return async (route, { query, form, format = 'json', session = false } = {}) => {
    const url = new URL(base.href);
    url.pathname = url.pathname.replace(/\/+$/, '') + '/' + route;
    for (const [key, value] of Object.entries(query ?? {})) url.searchParams.set(key, value);
    let response;
    try {
      response = await fetch(url, {
        method: form ? 'POST' : 'GET',
        headers: { Accept: 'application/json, application/xml, text/plain', ...auth },
        body: form && new URLSearchParams(form),
        redirect: 'manual',
        signal: AbortSignal.timeout(6000),
      });
    } catch (error) {
      throw new ProbeError(error.name === 'TimeoutError' ? 'Network timeout' :
        ['EACCES', 'EPERM'].includes(error.cause?.code) ? 'Network access denied' : 'Network error');
    }
    if (!response.ok) throw new ProbeError('HTTP ' + response.status);
    try {
      const body = await response.text();
      if (session) {
        const cookie = response.headers.getSetCookie()
          .map((entry) => entry.split(';', 1)[0])
          .find((entry) => /^(?:SID|QBIT_SID|QBT_SID_\d+)=[^\s;]+$/.test(entry));
        if (response.status === 204 || body.trim() === 'Ok.') return cookie;
        throw new ProbeError('Login rejected');
      }
      if (format === 'text') return body.trim();
      if (format === 'plex' && body.trimStart().startsWith('<')) {
        return { MediaContainer: JSON.parse(execFileSync('python', ['-c',
          'import json, sys, xml.etree.ElementTree as E\n' +
          'def obj(n):\n r = dict(n.attrib)\n for c in n: r.setdefault(c.tag, []).append(obj(c))\n return r\n' +
          'print(json.dumps(obj(E.fromstring(sys.stdin.buffer.read()))))',
        ], { input: body, encoding: 'utf8', stdio: ['pipe', 'pipe', 'ignore'], timeout: 6000 })) };
      }
      return JSON.parse(body);
    } catch (error) {
      if (error instanceof ProbeError) throw error;
      throw new ProbeError('Unexpected response or unavailable XML parser');
    }
  };
}

const managerInventory = (sonarr) => [
  ['Root folders', 'rootfolder', rows('id path accessible freeSpace')],
  ['Quality profiles and upgrade scoring', 'qualityprofile', rows('id name upgradeAllowed cutoff minFormatScore cutoffFormatScore minUpgradeFormatScore formatItems items language')],
  ['Quality definitions', 'qualitydefinition', rows('quality title weight minSize maxSize preferredSize')],
  ['Custom formats', 'customformat', (entries) => entries.map((entry) => ({
    ...fields(entry, 'id name includeCustomFormatWhenRenaming'),
    specifications: entry.specifications.map((spec) => ({
      ...fields(spec, 'name implementation negate required'),
      fields: rows('name value')(spec.fields.filter((field) =>
        /^(?:value|language|source|resolution|qualityModifier|indexerFlag|type|exceptLanguage)$/.test(field.name) &&
        ['number', 'boolean', 'string'].includes(typeof field.value))),
    })),
  }))],
  ['Naming', 'config/naming', (data) => fields(data, 'renameMovies renameEpisodes replaceIllegalCharacters colonReplacementFormat standardMovieFormat movieFolderFormat standardEpisodeFormat dailyEpisodeFormat animeEpisodeFormat seriesFolderFormat seasonFolderFormat specialsFolderFormat multiEpisodeStyle includeSeriesTitle includeEpisodeTitle includeQuality includeEpisodeNumber')],
  ['Media management and import', 'config/mediamanagement', (data) => fields(data, 'autoUnmonitorPreviouslyDownloadedEpisodes autoUnmonitorPreviouslyDownloadedMovies useHardlinks importExtraFiles extraFileExtensions enableMediaInfo setPermissions chmodFolder skipFreeSpaceCheck minimumFreeSpace copyUsingHardlinks propersAndRepacks rescanAfterRefresh refreshMovieInfo updateDelay createEmptySeriesFolders deleteEmptyFolders createEmptyMovieFolders fileDate recycleBinCleanupDays episodeTitleRequired importFilesScriptEnabled downloadPropersAndRepacks')],
  ['Completed download handling', 'config/downloadclient', (data) => fields(data, 'enableCompletedDownloadHandling removeCompletedDownloads retryFailedDownloads autoRedownloadFailed removeFailedDownloads')],
  ['Download clients', 'downloadclient', (entries) => entries.map((entry) => ({
    ...fields(entry, 'id implementation protocol enable priority tags removeCompletedDownloads removeFailedDownloads'),
    fields: rows('name value')(entry.fields.filter((field) =>
      /^(?:host|port|useSsl|urlBase|movieCategory|tvCategory|animeCategory|recentMoviePriority|olderMoviePriority|recentTvPriority|olderTvPriority|initialState)$/.test(field.name))),
  }))],
  ['Remote path mappings', 'remotepathmapping', rows('host remotePath localPath')],
  ['Languages', 'language', rows('id name')],
  ['Monitoring and upgrade counts', sonarr ? 'series' : 'movie', (entries) => ({
    total: entries.length,
    monitored: entries.filter((entry) => entry.monitored === true).length,
    profiles: Object.entries(Object.groupBy(entries, (entry) => entry.qualityProfileId))
      .map(([id, group]) => ({
        id: Number(id),
        total: group.length,
        monitored: group.filter((entry) => entry.monitored === true).length,
      })),

  })],
];
const apps = [
  { name: 'Plex', key: 'PLEX', credentials: ['TOKEN'] },
  { name: 'Radarr', key: 'RADARR', credentials: ['API_KEY'], arr: 'v3', inventory: managerInventory(false) },
  { name: 'Sonarr', key: 'SONARR', credentials: ['API_KEY'], arr: 'v3', inventory: managerInventory(true) },
  { name: 'Sonarr-Anime', key: 'SONARR_ANIME', credentials: ['API_KEY'], arr: 'v3', inventory: managerInventory(true) },
  { name: 'Prowlarr', key: 'PROWLARR', credentials: ['API_KEY'], arr: 'v1', inventory: [
    ['Indexers', 'indexer', rows('id name implementation enable protocol priority appProfileId tags supportsRss supportsSearch supportsRedirect capabilities')],
    ['Application integrations and synchronization', 'applications', rows('id name implementation syncLevel tags')],
    ['Synchronization profiles', 'appprofile', rows('id name enableRss enableAutomaticSearch enableInteractiveSearch minimumSeeders')],
    ['Health warning types', 'health', rows('source type')],
  ] },
  { name: 'Overseerr', key: 'OVERSEERR', credentials: ['API_KEY'] },
  { name: 'SABnzbd', key: 'SABNZBD', credentials: ['API_KEY'] },
  { name: 'qBittorrent', key: 'QBITTORRENT', credentials: ['USERNAME', 'PASSWORD'] },
  { name: 'Tdarr', key: 'TDARR', credentials: [] },
];

const wantedPlexPrefs = new Set(('TranscoderQuality TranscoderTempDirectory TranscoderDefaultThrottleBuffer ' +
  'TranscoderH264BackgroundPreset TranscoderH264OptionsOverride TranscoderToneMapping ' +
  'HardwareAcceleratedCodecs HardwareAcceleratedEncoders HardwareDevicePath DisableVideoTranscoding ' +
  'TranscoderCanOnlyRemuxVideo TranscoderMaxSessions WanTotalMaxUploadRate WanPerStreamMaxUploadRate ' +
  'autoEmptyTrashOnScan FSEventLibraryUpdatesEnabled FSEventLibraryPartialScanEnabled ' +
  'ScheduledLibraryUpdatesEnabled ScheduledLibraryUpdateInterval TranscoderThrottleBuffer ' +
  'TranscoderVideoResolutionLimit TranscoderHEVCEncoding TranscoderHEVCEncodingMode TranscodeCountLimit ' +
  'ButlerTaskUpgradeMediaAnalysis ButlerTaskDeepMediaAnalysis GenerateIndexFilesDuringAnalysis LoudnessAnalysisBehavior ' +
  'GenerateBIFBehavior GenerateChapterThumbBehavior GenerateIntroMarkerBehavior GenerateCreditsMarkerBehavior ' +
  'GenerateAdMarkerBehavior GenerateVoiceActivityBehavior GenerateLoudnessBehavior').split(' '));
const overseerrServices = rows('id name hostname port useSsl baseUrl isDefault is4k activeProfileId activeProfileName activeDirectory activeAnimeProfileId activeAnimeDirectory activeLanguageProfileId activeAnimeLanguageProfileId enableSeasonFolders externalUrl tags animeTags preventSearch');

async function qbittorrentInventory(read, section, preferences) {
    await section('Web API version', async () => version(await read('api/v2/app/webapiVersion', { format: 'text' })));
    await section('Download, automatic management, queue, speed and sharing policies', async () =>
      fields(preferences ?? await read('api/v2/app/preferences'), 'save_path temp_path_enabled temp_path incomplete_files_ext preallocate_all auto_tmm_enabled category_changed_tmm_enabled save_path_changed_tmm_enabled category_save_path_changed_tmm_enabled use_subcategories queueing_enabled max_active_downloads max_active_torrents max_active_uploads dont_count_slow_torrents slow_torrent_dl_rate_threshold slow_torrent_ul_rate_threshold slow_torrent_inactive_timer max_ratio_enabled max_ratio max_ratio_act max_seeding_time_enabled max_seeding_time max_inactive_seeding_time_enabled max_inactive_seeding_time add_stopped torrent_content_layout add_to_top_of_queue dl_limit up_limit alt_dl_limit alt_up_limit scheduler_enabled schedule_from_hour schedule_from_min schedule_to_hour schedule_to_min scheduler_days autorun_enabled save_resume_data_interval'));
    await section('Categories', async () => rows('name savePath downloadPath')(
      Object.values(await read('api/v2/torrents/categories'))));
    await section('Alternative speed limits currently active', async () =>
      (await read('api/v2/transfer/speedLimitsMode', { format: 'text' })) === '1');
    await section('Observed completed download paths', async () => {
      const completed = await read('api/v2/torrents/info', { query: { filter: 'completed' } });
      const categories = new Set(['movies', 'tv', 'anime']);
      const byCategory = Object.groupBy(completed.filter((entry) =>
        categories.has(entry.category) && typeof entry.save_path === 'string'), (entry) => entry.category);
      return Object.fromEntries(Object.entries(byCategory).map(([category, entries]) => [category,
        Object.entries(Object.groupBy(entries, (entry) => entry.save_path))
          .map(([path, group]) => ({ path, count: group.length })),
      ]));
    });
}

async function probe(app, result, base, collect) {
  const { key } = app;
  const configuredKey = env[key + '_API_KEY'];
  const authValue = key === 'TDARR' ? configuredKey?.trim() : configuredKey;
  const headers = key === 'PLEX' ? { 'X-Plex-Token': env.PLEX_TOKEN } :
    authValue && key !== 'SABNZBD' ? { 'X-Api-Key': authValue } : {};
  let read = client(base, headers);
  const output = {};
  async function section(name, load) {
    if (!collect) return;
    try { output[name] = { data: await load() }; }
    catch (error) { output[name] = { status: error instanceof ProbeError ? error.code : 'Unexpected data shape' }; }
  }
  const proven = (authentication, installed) => {
    result.api = 'Available';
    result.connectivity = 'Verified';
    result.authentication = authentication;
    result.version = version(installed) ?? 'Unknown';
  };
  const checkedJson = (payload, property) => {
    if (!payload || typeof payload !== 'object' || !(property in payload)) {
      throw new ProbeError('Unexpected API response');
    }
    return payload[property];
  };

  if (app.arr) {
    const prefix = 'api/' + app.arr + '/';
    const status = await read(prefix + 'system/status');
    if (!version(status?.version)) throw new ProbeError('Unexpected API response');
    proven('Key accepted by system status', status.version);
    for (const [name, route, project] of app.inventory) {
      await section(name, async () => project(await read(prefix + route)));
    }
  } else if (key === 'PLEX') {
    const plex = async (route) => checkedJson(await read(route, { format: 'plex' }), 'MediaContainer');
    const identity = await plex('identity');
    if (!version(identity?.version)) throw new ProbeError('Unexpected API response');
    result.version = version(identity.version);
    result.api = 'Available';
    const libraries = await plex('library/sections');
    proven('Token accepted by library route', identity.version);
    await section('Libraries and filesystem locations', () => (libraries.Directory ?? []).map((entry) => ({
      ...fields(entry, 'key title type scanner agent language'),
      locations: rows('id path')(entry.Location ?? []),
    })));
    await section('Transcoder, playback and analysis preferences', async () => {
      const prefs = checkedJson(await plex(':/prefs'), 'Setting');
      return rows('id value default type')(prefs.filter((pref) => wantedPlexPrefs.has(pref.id)));
    });
  } else if (key === 'OVERSEERR') {
    const status = await read('api/v1/status');
    if (!version(status?.version)) throw new ProbeError('Unexpected API response');
    result.version = version(status.version);
    result.api = 'Available';
    const main = await read('api/v1/settings/main');
    if (!main || !Object.hasOwn(main, 'defaultPermissions')) throw new ProbeError('Unexpected API response');
    proven('Key accepted by admin settings', status.version);
    await section('Request policy and default permission bitmask', () => fields(main,
      'defaultPermissions localLogin plexLogin newPlexLogin mediaRequestLimit movieRequestLimit seriesRequestLimit'));
    for (const service of ['radarr', 'sonarr']) {
      await section(service + ' service defaults, profiles and root folders', async () =>
        overseerrServices(await read('api/v1/settings/' + service)));
    }
    await section('Plex integration', async () => fields(await read('api/v1/settings/plex'),
      'name ip port useSsl libraries').libraries?.map((entry) => fields(entry, 'id name enabled type')) ?? []);
    await section('Plex connection', async () => fields(await read('api/v1/settings/plex'), 'name ip port useSsl'));
  } else if (key === 'SABNZBD') {
    const api = async (mode, query = {}) => {
      const data = await read('api', { query: { mode, output: 'json', apikey: authValue, ...query } });
      if (typeof data?.error === 'string') throw new ProbeError(/api.?key|auth|access denied/i.test(data.error) ? 'Credential rejected' : 'API error');
      return data;
    };
    const status = await api('version');
    if (!version(status?.version)) throw new ProbeError('Unexpected API response');
    result.version = version(status.version);
    result.api = 'Available';
    const config = await api('get_config');
    if (!config?.config || !Object.hasOwn(config.config, 'misc')) throw new ProbeError('Unexpected API response');
    proven('Key accepted by config route', status.version);
    await section('Directories, limits, repair and post-processing', () => fields(config.config.misc,
      'download_dir complete_dir admin_dir dirscan_dir script_dir download_free complete_free download_limit speedlimit bandwidth_max bandwidth_perc quota_size quota_period quota_day quota_resume enable_unrar enable_unzip enable_7zip enable_par_cleanup enable_filejoin enable_tsjoin enable_recursive unpack_check ignore_samples par2_multicore fast_fail direct_unpack pause_on_post_processing pre_check check_new_dupes history_retention post_process fast_fail nice ionice'));
    await section('Categories', () => rows('name order pp script dir priority')(config.config.categories));
    await section('Server transport and limits', () => rows('host port ssl ssl_verify connections timeout enable priority optional retention required')(config.config.servers));
  } else if (key === 'QBITTORRENT') {
    headers.Origin = base.origin;
    headers.Referer = base.href;
    const cookie = await read('api/v2/auth/login', { session: true, form: {
      username: env.QBITTORRENT_USERNAME,
      password: env.QBITTORRENT_PASSWORD,
    } });
    if (cookie) headers.Cookie = cookie;
    const installed = await read('api/v2/app/version', { format: 'text' });
    if (!version(installed)) throw new ProbeError('Unexpected API response');
    if (cookie) {
      proven('Session login and version verified', installed);
      await qbittorrentInventory(read, section);
    } else {
      const preferences = await read('api/v2/app/preferences');
      if (typeof preferences?.save_path !== 'string') throw new ProbeError('Unexpected preferences response');
      proven('Read access verified without a session; credentials unverified', installed);
      await qbittorrentInventory(read, section, preferences);
    }
  } else {
    const status = await read('api/v2/status');
    if (!version(status?.version)) throw new ProbeError('Unexpected API response');
    result.version = version(status.version);
    result.api = 'Available';
    let nodes;
    try { nodes = await read('api/v2/get-nodes'); }
    catch (error) {
      if (!authValue && /HTTP (401|403)/.test(error.code ?? '')) result.missing.push('TDARR_API_KEY');
      throw error;
    }
    if (!nodes || typeof nodes !== 'object' || nodes.error) throw new ProbeError('Unexpected API response');
    proven(authValue ? 'Key accepted by node route' : 'No key required by node route', status.version);
    // Keep the audited flow and library inventories under their existing review process.
    await section('Current version and node route', () => ({ version: result.version, nodeRoute: 'Available' }));
  }
  return output;
}

function sanitize(value) {
  if (typeof value === 'string') {
    return secrets.some((secret) => value.includes(secret)) ||
      /[a-z][a-z\d+.-]*:\/\/|(?:api.?key|token|passkey|password|authorization|cookie)\s*[=:]/i.test(value)
      ? '[redacted]' : value;
  }
  if (Array.isArray(value)) return value.map(sanitize);
  if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value)
    .filter(([key]) => !/(?:password|cookie|token|passkey|api.?key|authorization|secret)/i.test(key))
    .map(([key, item]) => [key, sanitize(item)]));
  return value;
}

const snapshots = await Promise.all(apps.map(async (app) => {
  const urlKey = app.key + '_URL';
  const missing = [urlKey, ...app.credentials.map((key) => app.key + '_' + key)]
    .filter((key) => !env[key]);
  const result = { application: app.name, version: 'Unknown', api: 'Unverified',
    authentication: 'Unverified', connectivity: 'Not attempted', missing };
  let data;
  if (env[urlKey]) {
    try {
      const base = new URL(env[urlKey]);
      if (!['http:', 'https:'].includes(base.protocol) || base.username || base.password ||
          base.search || base.hash) throw new ProbeError('Invalid base URL');
      if (missing.length === 0) {
        data = await probe(app, result, base, values.inventory);
      } else {
        const read = client(base, {});
        if (app.key === 'SABNZBD') {
          const reply = await read('api', { query: { mode: 'version', output: 'json' } });
          if (!version(reply?.version)) throw new ProbeError('Unexpected version response');
          result.version = version(reply.version);
          result.api = 'Version route available';
        } else if (app.key === 'QBITTORRENT') {
          const installed = await read('api/v2/app/version', { format: 'text' });
          if (!version(installed)) throw new ProbeError('Unexpected version response');
          result.version = version(installed);
          result.api = 'Version route available';
          const preferences = await read('api/v2/app/preferences').catch(() => undefined);
          if (typeof preferences?.save_path === 'string') {
            result.authentication = 'Preferences readable without a session; login untested';
            result.api = 'Version and preferences available';
          }
          if (values.inventory) {
            data = {};
            await qbittorrentInventory(read, async (name, load) => {
              try { data[name] = { data: await load() }; }
              catch (error) { data[name] = { status: error instanceof ProbeError ? error.code : 'Unexpected data shape' }; }
            }, preferences);
          }
        } else if (app.key === 'PROWLARR') {
          const ping = await read('ping');
          if (ping?.status !== 'OK') throw new ProbeError('Unexpected ping response');
          result.api = 'Ping route available';
        } else {
          result.connectivity = 'Awaiting credentials';
          return { result, data, key: app.key.toLowerCase().replaceAll('_', '-') };
        }
        result.connectivity = app.key === 'PROWLARR' ? 'Ping route reached' : 'Version route reached';
      }
    } catch (error) {
      const status = error instanceof ProbeError ? error.code : 'Invalid base URL or response';
      result.connectivity = status;
      if (/^HTTP (401|403)$|^Login rejected|^Credential rejected/.test(status)) {
        result.authentication = 'Rejected or restricted';
      }
    }
  }
  return { result, data, key: app.key.toLowerCase().replaceAll('_', '-') };
}));

const collectedAt = new Date().toISOString();
if (values.inventory) {
  const outputDir = resolve(root, 'docs', 'inventory', 'local');
  await mkdir(outputDir, { recursive: true });
  await Promise.all(snapshots.map(({ result, data, key }) =>
    writeFile(resolve(outputDir, key + '.json'), JSON.stringify({
      collectedAt, ...result, sections: sanitize(data ?? {}),
    }, null, 2) + '\n')));
}
console.log(JSON.stringify({ collectedAt, applications: snapshots.map(({ result }) => result) }, null, 2));

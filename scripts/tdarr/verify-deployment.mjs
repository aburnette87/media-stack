import { createServer } from 'node:http';
import { parseArgs } from 'node:util';
import { pathToFileURL } from 'node:url';
import { configuration, printError } from './deployment-config.mjs';
import { observe, unavailable } from './deployment.mjs';

export function serveDeployment({ store, api, port, interval = 30_000 }) {
  let snapshot = unavailable();
  let pending;
  function refresh() {
    pending ??= observe(store, api).then((view) => {
      if (view.status === 'unreachable' && view.attempt?.id === snapshot.attempt?.id && snapshot.verifiedAt) {
        view.verifiedAt = snapshot.verifiedAt;
        view.verification = snapshot.verification;
      }
      snapshot = view;
    }).catch(() => { snapshot = unavailable(); }).finally(() => { pending = undefined; });
    return pending;
  }

  const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    if (req.url !== '/deployment.json') { res.writeHead(404).end(); return; }
    if (req.method !== 'GET') { res.writeHead(405, { Allow: 'GET' }).end(); return; }
    let view;
    try {
      const current = await store.read();
      if (current.attempt?.id !== snapshot.attempt?.id || current.attempt?.status !== snapshot.attempt?.status) {
        await refresh();
      }
      view = snapshot;
    } catch { view = unavailable(); }
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' }).end(JSON.stringify(view));
  });
  const timer = setInterval(refresh, interval);
  server.once('close', () => clearInterval(timer));
  server.listen(port, '127.0.0.1', refresh);
  return server;
}

async function main() {
  const { values } = parseArgs({ options: {
    'env-file': { type: 'string' }, 'serve-port': { type: 'string' },
  } });
  const config = await configuration(values['env-file']);
  if (values['serve-port'] !== undefined) {
    const port = Number(values['serve-port']);
    if (!/^\d+$/.test(values['serve-port']) || port < 1 || port > 65535) throw new Error('Choose a valid loopback port.');
    serveDeployment({ ...config, port }).once('error', printError);
    return;
  }
  const view = await observe(config.store, config.api).catch(() => unavailable());
  console.log(JSON.stringify(view, null, 2));
  if (view.status !== 'verified') process.exitCode = 1;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) main().catch(printError);

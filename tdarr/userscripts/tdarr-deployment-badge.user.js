// ==UserScript==
// @name         Tdarr deployment badge
// @namespace    https://github.com/aburnette87/media-stack
// @version      1.1.0
// @description  Show verified flow deployment metadata on the Tdarr Home dashboard.
// @match        https://tdarr.example.invalid/*
// @grant        none
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
  'use strict';

  // Copy the script privately and set both @match and the exact origin (including port).
  const sites = {
    'https://tdarr.example.invalid': { base: '/', metadata: '/deployment.json' },
  };
  const id = 'media-stack-tdarr-deployment';
  const installed = Symbol.for(id);
  const maxAge = 180_000;
  const compactWidth = 112;
  const labels = {
    verified: 'Verified', in_progress: 'Deploying', drift: 'Configuration drift',
    mixed: 'Mixed flow versions', partial: 'Partial deployment', failed: 'Deployment failed',
    unreachable: 'Tdarr unreachable', unavailable: 'Deployment metadata unavailable', stale: 'Deployment state stale',
  };
  const colors = {
    main: '#75d9a2', development: '#ffb46e', in_progress: '#8ac6ff', failure: '#ff8e97', unknown: '#b5c1cc',
  };
  const rowLabels = { match: 'Verified', previous: 'Previous version', changed: 'Changed', missing: 'Missing' };

  function appearance(view, now = Date.now()) {
    if (view?.schemaVersion !== 1 || !Object.hasOwn(labels, view.status)) {
      return { label: labels.unavailable, color: colors.unknown };
    }
    const age = now - Date.parse(view.observedAt);
    const status = !Number.isFinite(age) || age < -maxAge || age > maxAge ? 'stale' : view.status;
    let color = colors.unknown;
    if (status === 'verified') {
      color = view.attempt?.branch === 'main' && !view.attempt.dirty ? colors.main : colors.development;
    } else if (status === 'in_progress') color = colors.in_progress;
    else if (['mixed', 'drift', 'partial', 'failed'].includes(status)) color = colors.failure;
    return { label: labels[status], color };
  }

  function localTime(iso) {
    return iso && Number.isFinite(Date.parse(iso)) ? new Date(iso).toLocaleString() : 'Unavailable';
  }

  function sizeBadge(summary) {
    const width = summary.getBoundingClientRect().width;
    const compact = width > 0 && width < compactWidth;
    summary.firstElementChild.style.display = compact ? 'none' : 'block';
    summary.style.backgroundColor = compact ? summary.style.borderColor : '#212529';
  }

  function fill(badge, view, state) {
    const doc = badge.ownerDocument;
    const [summary, panel] = badge.children;
    const { label, color } = state;
    const info = view?.attempt;
    const sha = typeof info?.commit === 'string' ? info.commit : '';
    summary.style.color = color;
    summary.style.borderColor = color;
    const [heading, branchLine] = summary.firstElementChild.children;
    heading.firstElementChild.textContent = '● ' + label;
    heading.lastElementChild.textContent = sha.slice(0, 8);
    branchLine.textContent = info?.branch ?? '';
    const text = ['● ' + label, info?.branch, sha.slice(0, 8)].filter(Boolean).join(' · ');
    summary.title = text;
    summary.setAttribute('aria-label', text);
    panel.replaceChildren();
    function line(name, value) {
      const dt = doc.createElement('dt');
      dt.textContent = name;
      dt.style.color = '#b5c1cc';
      const dd = doc.createElement('dd');
      dd.textContent = value;
      dd.style.margin = '0 0 .45rem';
      panel.append(dt, dd);
      return dd;
    }

    if (info) {
      line('Repository', info.repository);
      line('Branch', info.branch);
      line('Commit', sha);
      line('Pull request', info.pullRequest ? '#' + info.pullRequest : 'Unavailable');
      line('Deployed at', localTime(info.deployedAt));
      line('Attempt started', localTime(info.startedAt));
      line('Initiator', info.initiator);
      line('Environment', info.environment);
      if (info.dirty) line('Source', 'Uncommitted flow snapshot based on the displayed commit');
      if (info.rendered) line('Environment configuration', 'Private literal substitutions');
      if (info.rollbackOf) line('Restored deployment', info.rollbackOf);
      const old = view.lastVerified;
      if (old && old.id !== info.id) {
        line('Last successful deployment', old.branch + ' · ' + old.commit + ' · ' + localTime(old.deployedAt));
      }
    }
    line('Last verification', localTime(view?.verifiedAt));
    for (const flow of Array.isArray(info?.flows) ? info.flows : []) {
      const row = Array.isArray(view.verification) && view.verification.find((entry) => entry.id === flow.id);
      line(flow.name, rowLabels[row?.result] ?? 'Pending verification');
    }
    if (info?.repository !== 'aburnette87/media-stack' || !/^[a-f0-9]{40}$/.test(sha) ||
        typeof info.branch !== 'string' || !/^[\w./-]+$/.test(info.branch) ||
        info.branch.split('/').some((part) => !part || part === '.' || part === '..')) return;
    const base = 'https://github.com/aburnette87/media-stack/';
    const links = line('GitHub', '');
    function link(name, url) {
      const anchor = doc.createElement('a');
      anchor.textContent = name;
      anchor.href = url;
      anchor.target = '_blank';
      anchor.rel = 'noopener noreferrer';
      anchor.style.cssText = 'display:inline-block;color:#8ac6ff;background:transparent;padding:.1rem 0;margin-right:.75rem';
      links.append(anchor);
    }
    link('Branch', base + 'tree/' + info.branch.split('/').map(encodeURIComponent).join('/'));
    link('Commit', base + 'commit/' + sha);
    if (Number.isSafeInteger(info.pullRequest) && info.pullRequest > 0) link('PR', base + 'pull/' + info.pullRequest);
  }

  function mount(win, site, view, now = Date.now()) {
    const doc = win.document;
    let badge = doc.getElementById(id);
    const url = win.location;
    const onHome = url.pathname.replace(/\/?$/, '/') === site.base && ['', '#/'].includes(url.hash);
    const anchor = onHome && [...doc.querySelectorAll('#root nav a[href], #root [role="navigation"] a[href]')]
      .find((link) => {
        const destination = new URL(link.href, url.href);
        return destination.origin === url.origin && destination.pathname.replace(/\/?$/, '/') === site.base &&
          destination.hash === '#/';
      });
    if (!anchor) { badge?.remove(); return; }
    if (!badge) {
      badge = doc.createElement('details');
      badge.id = id;
      badge.style.cssText = 'margin:.25rem .4rem;color-scheme:dark;font:inherit;min-width:0';
      const summary = doc.createElement('summary');
      summary.style.cssText = 'display:block;box-sizing:border-box;height:2.5rem;cursor:pointer;' +
        'border:1px solid;border-radius:.35rem;padding:.2rem .4rem;overflow:hidden;font-size:.75rem;line-height:1rem';
      const label = doc.createElement('span');
      label.setAttribute('aria-hidden', 'true');
      const heading = doc.createElement('span');
      heading.style.cssText = 'display:flex;justify-content:space-between;gap:.35rem';
      const status = doc.createElement('span');
      const ellipsis = 'overflow:hidden;text-overflow:ellipsis;white-space:nowrap;min-width:0';
      status.style.cssText = ellipsis;
      const branch = doc.createElement('span');
      branch.style.cssText = 'display:block;' + ellipsis;
      const commit = doc.createElement('span');
      commit.style.cssText = 'flex-shrink:0;font-family:monospace';
      heading.append(status, commit);
      label.append(heading, branch);
      summary.append(label);
      const panel = doc.createElement('dl');
      panel.style.cssText = 'position:fixed;z-index:1100;top:1rem;right:1rem;width:min(28rem, calc(100vw - 2rem));' +
        'max-height:calc(100vh - 2rem);overflow:auto;background:#212529;color:#f1f3f5;border:1px solid #495057;' +
        'border-radius:.5rem;padding:1rem;margin:0;box-shadow:0 .5rem 1.5rem #0008;overflow-wrap:anywhere';
      // Provide an always-visible close control inside the fixed panel on narrow screens.
      badge.append(summary, panel);
      badge.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && badge.open) { badge.open = false; summary.focus(); }
      });
      anchor.before(badge);
    } else if (anchor.previousElementSibling !== badge) {
      anchor.before(badge);
    }
    const state = appearance(view, now);
    if (badge.deploymentView !== view || badge.deploymentLabel !== state.label) {
      badge.deploymentView = view;
      badge.deploymentLabel = state.label;
      fill(badge, view, state);
      const close = doc.createElement('button');
      close.type = 'button';
      close.textContent = 'Close deployment details';
      close.style.cssText = 'font:inherit;color:inherit;background:#343a40;border:1px solid #6c757d;border-radius:.3rem';
      close.addEventListener('click', () => { badge.open = false; badge.firstElementChild.focus(); });
      badge.lastElementChild.append(close);
    }
    sizeBadge(badge.firstElementChild);
    return badge;
  }

  function start(win, configuredSites = sites) {
    const site = Object.hasOwn(configuredSites, win.location.origin) && configuredSites[win.location.origin];
    if (!site || !site.base.startsWith('/') || !site.base.endsWith('/') ||
        !site.metadata.startsWith(site.base) || win[installed]) return;
    const endpoint = new URL(site.metadata, win.location.origin);
    if (endpoint.origin !== win.location.origin || !endpoint.pathname.startsWith(site.base)) return;
    win[installed] = true;
    let view;
    let scheduled = false;
    let reading = false;
    let observedSummary;
    const resize = typeof win.ResizeObserver === 'function' && new win.ResizeObserver(schedule);
    function schedule() {
      if (scheduled) return;
      scheduled = true;
      win.requestAnimationFrame(() => {
        scheduled = false;
        const summary = mount(win, site, view)?.firstElementChild;
        if (resize && summary !== observedSummary) {
          resize.disconnect();
          if (summary) resize.observe(summary);
          observedSummary = summary;
        }
      });
    }
    async function refresh() {
      if (reading) return;
      reading = true;
      try {
        const response = await win.fetch(endpoint.href,
          { cache: 'no-store', credentials: 'same-origin', redirect: 'error', signal: AbortSignal.timeout(8000) });
        view = response.ok ? await response.json() : null;
      } catch { view = null; }
      finally { reading = false; schedule(); }
    }
    new win.MutationObserver(schedule).observe(win.document.documentElement, { childList: true, subtree: true });
    win.addEventListener('hashchange', schedule);
    win.addEventListener('popstate', schedule);
    win.setInterval(refresh, 15_000);
    schedule();
    void refresh();
  }

  if (typeof module === 'object' && module.exports) module.exports = { appearance, mount, start };
  else start(window);
})();

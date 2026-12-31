import { test } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import badge from '../../tdarr/userscripts/tdarr-deployment-badge.user.js';

const { appearance, mount, start } = badge;
const site = { base: '/tdarr/', metadata: '/tdarr/deployment.json' };
const origin = 'https://tdarr.example.invalid';
const fixture = '<div id="root"><nav><a href="#/">Home</a><button>Overview</button><a href="#/flows/">Flows</a></nav></div>';
const id = 'media-stack-tdarr-deployment';
const commit = 'abcdef01'.repeat(5);
const observedAt = '2026-12-29T15:00:00.000Z';
const now = Date.parse(observedAt);
const view = {
  schemaVersion: 1, status: 'verified', observedAt, verifiedAt: observedAt,
  attempt: { repository: 'aburnette87/media-stack', branch: 'feature/fixture', commit, pullRequest: 10,
    deployedAt: observedAt, initiator: 'Fixture Operator', environment: 'fixture',
    flows: [{ id: 'flow-1', name: '1 - Input' }] },
  verification: [{ id: 'flow-1', result: 'match' }],
};

test('renders deployment details, uses local time, and keeps one badge across route and DOM changes', () => {
  const dom = new JSDOM(fixture, { url: origin + '/tdarr/#/' });
  const win = dom.window;
  const doc = win.document;
  try {
    const first = mount(win, site, view, now);
    assert.equal(first.firstElementChild.getAttribute('aria-label'), '● Verified · feature/fixture · abcdef01');
    assert.equal(first.nextElementSibling.textContent, 'Home');
    assert.equal(first.nextElementSibling.nextElementSibling.textContent, 'Overview');
    assert.match(first.textContent, /Fixture Operator/);
    assert.ok(first.textContent.includes(new Date(observedAt).toLocaleString()));
    assert.ok(first.textContent.includes(commit));
    assert.deepEqual([...first.querySelectorAll('a')].map((link) => link.href), [
      'https://github.com/aburnette87/media-stack/tree/feature/fixture',
      'https://github.com/aburnette87/media-stack/commit/' + commit,
      'https://github.com/aburnette87/media-stack/pull/10',
    ]);
    first.firstElementChild.click();
    assert.equal(first.open, true);
    assert.equal(mount(win, site, view, now), first);
    assert.equal(doc.querySelectorAll('#' + id).length, 1);
    first.querySelector('button').click();
    assert.equal(first.open, false);

    win.location.hash = '#/flows/';
    mount(win, site, view, now);
    assert.equal(doc.getElementById(id), null);
    win.location.hash = '#/';
    const second = mount(win, site, view, now);
    doc.body.innerHTML = fixture;
    assert.notEqual(mount(win, site, view, now), second);
    assert.equal(doc.querySelectorAll('#' + id).length, 1);
  } finally { win.close(); }
});

test('handles unavailable and stale metadata, and assigns the requested colors', () => {
  const style = (status, branch = 'main') =>
    appearance({ ...view, status, attempt: { ...view.attempt, branch } }, now);
  const unknown = appearance(null, now);
  assert.equal(unknown.label, 'Deployment metadata unavailable');
  assert.equal(appearance(view, now + 180_001).label, 'Deployment state stale');
  assert.equal(appearance(view, now + 180_001).color, unknown.color);
  assert.equal(style('unreachable').color, unknown.color);
  assert.equal(style('drift').color, style('failed').color);
  assert.equal(style('mixed').color, style('partial').color);
  assert.equal(new Set([style('verified').color, style('verified', 'feature/fixture').color,
    style('in_progress').color, style('failed').color, unknown.color]).size, 5);
});

test('switches to a fixed-height color box on sidebar resize and remounts on rerender', async () => {
  const dom = new JSDOM(fixture, { url: origin + '/tdarr/#/', pretendToBeVisual: true });
  const win = dom.window;
  const doc = win.document;
  let width = 224;
  let onResize;
  let observed;
  win.HTMLElement.prototype.getBoundingClientRect = () => ({ width });
  win.ResizeObserver = class {
    constructor(callback) { onResize = callback; }
    observe(target) { observed = target; }
    disconnect() { observed = undefined; }
  };
  const nextBadge = () => new Promise((resolve, reject) => {
    const timer = setTimeout(() => { observer.disconnect(); reject(new Error('Badge was not mounted')); }, 2000);
    const observer = new win.MutationObserver(() => {
      const current = doc.getElementById(id);
      if (current?.textContent.includes('feature/fixture')) {
        clearTimeout(timer);
        observer.disconnect();
        resolve(current);
      }
    });
    observer.observe(doc.body, { childList: true, subtree: true });
  });
  let calls = 0;
  win.fetch = async (url) => {
    assert.equal(url, origin + site.metadata);
    calls++;
    return Response.json({ ...view, observedAt: new Date().toISOString() });
  };
  try {
    start(win, { 'https://wrong.example.invalid': site });
    assert.equal(calls, 0);
    const firstBadge = nextBadge();
    start(win, { [origin]: site });
    const first = await firstBadge;
    const summary = first.firstElementChild;
    const height = summary.style.height;
    const label = summary.firstElementChild;
    assert.equal(observed, summary);
    assert.equal(label.style.display, 'block');
    width = 44;
    onResize();
    await new Promise((resolve) => win.requestAnimationFrame(resolve));
    assert.equal(label.style.display, 'none');
    assert.equal(summary.style.backgroundColor, summary.style.borderColor);
    assert.equal(summary.style.height, height);
    assert.match(summary.getAttribute('aria-label'), /feature\/fixture/);
    summary.click();
    assert.equal(first.open, true);
    width = 224;
    onResize();
    await new Promise((resolve) => win.requestAnimationFrame(resolve));
    assert.equal(label.style.display, 'block');
    assert.notEqual(summary.style.backgroundColor, summary.style.borderColor);
    assert.equal(summary.style.height, height);

    start(win, { [origin]: site });
    assert.equal(calls, 1);
    const rerender = nextBadge();
    doc.body.innerHTML = fixture;
    const remounted = await rerender;
    assert.notEqual(remounted, first);
    assert.equal(observed, remounted.firstElementChild);
    assert.equal(doc.querySelectorAll('#' + id).length, 1);
  } finally { win.close(); }
});

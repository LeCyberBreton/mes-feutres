/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The service worker template: it removes its own old caches only, and never keeps an address a host may redirect.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(__dirname, '../../src/html/sw.js'), 'utf8')
  .replace('{{cache}}', 'feutres-new').replace('{{build}}', 'new').replace('{{keep}}', "'./en.js'")
  .replace('{{files}}', ", './guide-fr.js?v=1'");

test('a new version drops its old caches and leaves those of other applications', async () => {
  const on = {}, deleted = [];
  const self = { addEventListener: (type, f) => { on[type] = f; }, clients: { claim: async () => { }, matchAll: async () => [] } };
  const caches = { keys: async () => ['feutres-old', 'feutres-new', 'autre-appli-v1', 'workbox-precache'], delete: async k => deleted.push(k) };
  vm.runInNewContext(source, { self, caches });
  let done;
  on.activate({ waitUntil: p => { done = p; } });
  await done;
  assert.deepStrictEqual(deleted, ['feutres-old']);
});

/** Runs the worker against a network and a cache; returns ask(address), the answer to a navigation, and the network's log. */
function worker(fetch, kept) {
  const on = {}, waits = [];
  const caches = { match: async r => kept[typeof r === 'string' ? r : new URL(r.url).pathname], open: async () => ({ put: async () => { } }) };
  const self = { addEventListener: (type, f) => { on[type] = f; } };
  const timer = (f, ms) => { waits.push(ms); return setTimeout(f, 1); };
  vm.runInNewContext(source, { self, caches, fetch, URL, Promise, Date, setTimeout: timer, location: new URL('https://example.com/'), Response: { error: () => 'error' } });
  const ask = url => { let answer; on.fetch({ request: { method: 'GET', url: 'https://example.com' + url, mode: 'navigate' }, respondWith: p => { answer = p; } }); return answer; };
  return { ask, waits };
}

test('a network that never answers does not block the app: the copy opens, and the next requests hardly wait', async () => {
  const { ask, waits } = worker(() => new Promise(() => { }), { './': 'copy' });
  assert.equal(await ask('/?go=cart'), 'copy');
  assert.equal(await ask('/'), 'copy');
  assert.deepEqual(waits, [2500, 200]);
});

test('without a network the copy opens; without a copy the answer is an error', async () => {
  const cut = () => Promise.reject(new Error('cut'));
  assert.equal(await worker(cut, { './': 'copy' }).ask('/'), 'copy');
  assert.equal(await worker(cut, {}).ask('/'), 'error');
});

test('a network that answers gives the latest version, and a slow one is awaited when there is no copy', async () => {
  assert.equal(await worker(async () => 'latest', { './': 'copy' }).ask('/'), 'latest');
  assert.equal(await worker(() => new Promise(ok => setTimeout(() => ok('latest'), 30)), {}).ask('/'), 'latest');
});

test('the page is kept under the folder address, not under index.html', () => {
  assert.doesNotMatch(source, /index\.html/);
  assert.match(source, /caches\.match\('\.\/'\)/);
});

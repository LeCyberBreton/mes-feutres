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

test('the page is kept under the folder address, not under index.html', () => {
  assert.doesNotMatch(source, /index\.html/);
  assert.match(source, /caches\.match\('\.\/'\)/);
});

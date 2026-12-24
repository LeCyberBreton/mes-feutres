/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Repository rules for src/js/mystery: size, header, JSDoc, naming, index.json, offline.
 */
'use strict';
const test = require('node:test');
const assert = require('node:assert');
const fs = require('fs');
const path = require('path');
const { ROOT } = require('./mystery/load');

/**
 * All .js files below a folder.
 * @param {string} dir folder
 * @returns {string[]} file paths
 */
function files(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? files(path.join(dir, e.name)) : e.name.endsWith('.js') ? [path.join(dir, e.name)] : []);
}

const all = files(ROOT), rel = (f) => path.relative(ROOT, f);

test('every file has at most 100 lines and 100 columns', () => {
  for (const f of all) {
    const lines = fs.readFileSync(f, 'utf8').split('\n');
    assert.ok(lines.length <= 101, rel(f) + ' has ' + lines.length + ' lines');
    lines.forEach((l, i) => assert.ok(l.length <= 100, rel(f) + ':' + (i + 1) + ' is too wide'));
  }
});

test('SPDX header and @file comment come first', () => {
  for (const f of all) {
    const s = fs.readFileSync(f, 'utf8');
    assert.ok(s.startsWith('/* SPDX-License-Identifier: AGPL-3.0-only */\n/* Mes feutres'), rel(f));
  }
});

test('only functions at top level, all prefixed mys, all documented, names unique', () => {
  const seen = new Set();
  for (const f of all) {
    const lines = fs.readFileSync(f, 'utf8').split('\n');
    lines.forEach((l, i) => {
      assert.ok(!/^(const|let|var|class)\s/.test(l), rel(f) + ':' + (i + 1) + ' top-level declaration');
      const m = /^(?:async )?function (\w+)\(/.exec(l);
      if (!m) return;
      assert.ok(/^mys[A-Z]/.test(m[1]), m[1] + ' lacks the mys prefix');
      assert.ok(!seen.has(m[1]), m[1] + ' defined twice');
      seen.add(m[1]);
      assert.ok(lines[i - 1].trim() === '*/', m[1] + ' has no JSDoc block');
    });
  }
});

test('index.json lists every file and folder of its directory, and nothing else', () => {
  const dirs = [ROOT, ...fs.readdirSync(ROOT, { withFileTypes: true })
    .filter((e) => e.isDirectory()).map((e) => path.join(ROOT, e.name))];
  for (const d of dirs) {
    const idx = JSON.parse(fs.readFileSync(path.join(d, 'index.json'), 'utf8'));
    assert.ok(typeof idx.about === 'string' && idx.about.length > 10, 'about in ' + d);
    const real = fs.readdirSync(d, { withFileTypes: true }).filter((e) => e.name !== 'index.json')
      .map((e) => e.name + (e.isDirectory() ? '/' : '')).sort();
    assert.deepStrictEqual(idx.order.slice().sort(), real, 'index.json of ' + d);
  }
});

test('no network access and no inline styles in the sources', () => {
  for (const f of all) {
    const s = fs.readFileSync(f, 'utf8');
    assert.ok(!/fetch\(|XMLHttpRequest|WebSocket|importScripts|\bimport\(/.test(s), rel(f));
    assert.ok(!/\.style\b|style=/.test(s), rel(f) + ' uses inline styles');
  }
});

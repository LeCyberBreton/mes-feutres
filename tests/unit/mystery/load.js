/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Test loader: concatenates src/js/mystery in index.json order and evaluates it in ONE
 * scope, exactly like the app build, then returns every top-level `mys*` function.
 */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '../../../src/js/mystery');

/**
 * List the source files of a folder, following its index.json "order" (folders recurse).
 * @param {string} dir folder
 * @param {string[]} acc output list
 * @returns {string[]} absolute file paths in build order
 */
function order(dir, acc) {
  const idx = JSON.parse(fs.readFileSync(path.join(dir, 'index.json'), 'utf8'));
  for (const name of idx.order) {
    const p = path.join(dir, name);
    if (fs.statSync(p).isDirectory()) order(p, acc);
    else acc.push(p);
  }
  return acc;
}

/**
 * Build the single-scope bundle text.
 * @returns {string} concatenated source
 */
function bundle() {
  const nets = ['face', 'body'].map((k) => k + ':' + fs.readFileSync(path.join(ROOT, '../../data/faces/' + k + '.json'), 'utf8'));
  return order(ROOT, []).map((f) => fs.readFileSync(f, 'utf8')).join('\n').replace('/*NETS*/{}/*END*/', () => '{' + nets.join(',') + '}');
}

/**
 * Evaluate the bundle and expose its functions.
 * @param {Object} [extra] globals to inject into the sandbox (for example a fake canvas)
 * @returns {Object} name → function
 */
function load(extra) {
  const code = bundle();
  const names = [...code.matchAll(/^(?:async )?function (mys\w+)/gm)].map((m) => m[1]);
  const globals = Object.assign({ performance, setTimeout }, extra || {});
  // new Function keeps ONE function scope (like the app build) and normal, fast global access;
  // a vm sandbox would make every `Math.x` lookup go through slow interceptors.
  const make = new Function(...Object.keys(globals), code + '\n;return {' + names.join(',') + '};');
  return make(...Object.values(globals));
}

module.exports = { load, order, bundle, ROOT };

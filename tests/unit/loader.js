/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Loads the application sources the way the build assembles them, so single functions can be called from a test.
 * Usage: const A = load(); A.hex2rgb('FF0000'); A.set('S', ...). Start-up code and global listeners are left out.
 */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const { installDom } = require('./dom-stub');

const SRC = path.join(__dirname, '..', '..', 'src') + path.sep;
const LEFT_OUT = ['boot/', 'ui/events/'];                 // start-up and global listeners: they act on a real page
const read = f => fs.readFileSync(f, 'utf8');

/**
 * Paths of the files below a source folder, in the order of its index.json files (the order of the build).
 * @param {string} root - source root, with a trailing separator
 * @param {string} [folder=''] - sub-folder
 * @returns {string[]}
 */
function ordered(root, folder = '') {
  const out = [];
  for (const e of JSON.parse(read(root + folder + 'index.json')).order) out.push(...(e.endsWith('/') ? ordered(root, folder + e) : [root + folder + e]));
  return out;
}

/**
 * The catalogue as the page embeds it: one folder per product, one file per set.
 * @returns {Object}
 */
function catalogue() {
  const root = SRC + 'data/catalog/', idx = JSON.parse(read(root + 'index.json'));
  const products = idx.order.map(folder => {
    const files = ordered(root, folder), product = JSON.parse(read(files[0]));
    product.sets = files.slice(1).map(f => JSON.parse(read(f)));
    return product;
  });
  return { v: idx.v, products };
}

/**
 * The French -> English dictionary, merged from the themed files.
 * @returns {Object}
 */
function english() {
  return Object.assign({}, ...ordered(SRC + 'data/i18n/en/').map(f => JSON.parse(read(f))));
}

/**
 * Loads the application and returns its scope: reading A.name gives the current value of any top-level name,
 * A.set(name, value) replaces one (to stub a function or to put a state in place).
 * @param {Object} [opt] - options
 * @param {string} [opt.language='fr-FR'] - browser language
 * @param {boolean} [opt.standalone=false] - run as the standalone page (local storage instead of the Claude database)
 * @returns {Proxy}
 */
function load(opt) {
  installDom(opt);
  const rel = f => f.slice(SRC.length + 3);
  const files = ordered(SRC + 'js/').filter(f => !LEFT_OUT.some(p => rel(f).startsWith(p)));
  let code = files.map(read).join('\n').replace('/*EN*/{}/*END*/', JSON.stringify(english()));
  if (opt && opt.standalone) code = code.replace('/*STANDALONE*/false', '/*STANDALONE*/true');
  const body = `'use strict'; let __v; const CAT = ${JSON.stringify(catalogue())};\n${code}\nreturn { get: n => eval(n), set: (n, v) => { __v = v; eval(n + ' = __v'); } };`;
  const scope = new Function(body)();
  return new Proxy({}, {
    get: (_, name) => (name === 'set' ? scope.set : typeof name === 'symbol' ? undefined : (() => { try { return scope.get(name); } catch (e) { return undefined; } })())
  });
}

module.exports = { load, ordered, catalogue, english, SRC };

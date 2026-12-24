/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Builds ONE self-contained HTML page (module code + demo photo + synthetic collection)
 * that times the conversion on a real phone. Nothing is downloaded when the page runs.
 * Usage: node tools/bench/mystery/phone.js [out.html]  (default: dist/mystery/phone_benchmark.html)
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { bundle } = require('../../../tests/unit/mystery/load');
const { collection } = require('../../../tests/unit/mystery/scene');

/**
 * Read a text file next to this script.
 * @param {string} name file name
 * @returns {string} content
 */
function read(name) {
  return fs.readFileSync(path.join(__dirname, name), 'utf8');
}

/**
 * Assemble the page.
 * @returns {string} HTML text
 */
function build() {
  const jpeg = fs.readFileSync(path.join(__dirname, 'demo/coffee_a4.jpg')).toString('base64');
  // Replacement functions: a string replacement would interpret `$&` sequences in the code.
  return read('phone_page.html')
    .replace('/*STYLE*/', () => read('phone_style.css'))
    .replace('/*MODULE*/', () => bundle())
    .replace('/*CATALOG*/', () => JSON.stringify(collection()))
    .replace('/*DEMO*/', () => jpeg)
    .replace('/*PAGE*/', () => PAGE.map(read).join('\n'));
}

const PAGE = ['phone_util.js', 'phone_view.js', 'phone_save.js', 'phone_page.js'];
const out = process.argv[2] || path.join(__dirname, '../../../dist/mystery/phone_benchmark.html');
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, build());
console.log(out + ' ' + Math.round(fs.statSync(out).size / 1024) + ' KB');

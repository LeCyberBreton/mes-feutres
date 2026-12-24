/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: runs the photo reader on charts photographed in every condition of SCENES and prints how well it does.
 * Usage: node tools/bench/run.js [--pages 4] [--only hurried,blur] [--json] [--check]
 * With --check the results are compared with thresholds.json and the exit code is 1 when a limit is not respected.
 */
'use strict';
const { load } = require('../../tests/unit/loader');
const { SCENES } = require('./scenes');
const { makePage, readPage, W, H } = require('./page');
const { scorePage, summarise, check } = require('./score');

/**
 * Runs the bench.
 * @param {{pages?: number, only?: string[]}} [o] - how many pages per scene (4), and which scenes (all)
 * @returns {Array<{name: string, about: string, pages: number}&Object>} one line per scene (see summarise())
 */
function run(o) {
  o = o || {};
  const A = load(); A.set('S', A.norm({})); A.set('M', A.buildModel());
  return SCENES.filter(s => !o.only || o.only.includes(s.name)).map(scene => {
    const pages = Array.from({ length: o.pages || 4 }, (x, seed) => { const p = makePage(A, scene, seed); return scorePage(A, readPage(A, p.img, scene.exact), p.truth, W, H); });
    return Object.assign({ name: scene.name, about: scene.about, pages: pages.length }, summarise(pages));
  });
}

/**
 * The results as a table of text.
 * @param {Array<Object>} rows - from run()
 * @returns {string}
 */
function table(rows) {
  const pct = v => (Math.round(v * 1000) / 10).toFixed(1).padStart(5), f = (v, n) => v.toFixed(n).padStart(5);
  return ['scene          found  false  dE avg  dE p95   top1   top3  order'].concat(rows.map(r =>
    `${r.name.padEnd(14)} ${pct(r.recall)}% ${f(r.fp, 2)}  ${f(r.de, 2)}   ${f(r.de95, 2)}  ${pct(r.top1)}% ${pct(r.top3)}% ${pct(r.order)}%`)).join('\n');
}

if (require.main === module) {
  const arg = k => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : null; };
  const rows = run({ pages: +arg('pages') || 4, only: arg('only') ? arg('only').split(',') : null });
  console.log(process.argv.includes('--json') ? JSON.stringify(rows, null, 2) : table(rows));
  if (process.argv.includes('--check')) {
    const bad = check(rows, require('./thresholds.json'));
    console.log(bad.length ? '\nOutside the limits of thresholds.json:\n  ' + bad.join('\n  ') : '\nAll scenes are within the limits of thresholds.json.');
    process.exitCode = bad.length ? 1 : 0;
  }
}

module.exports = { run, table };

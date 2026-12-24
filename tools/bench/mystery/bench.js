/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Node benchmark of the photo → A4 pipeline: median time per stage and output size.
 * Usage: node tools/bench/mystery/bench.js [--rgb file.rgb --w 640 --h 905] [--runs 5]
 *        [--preset fast|normal|fine] [--colors 14] [--out dir] [--cat catalog.json]
 *        [--over '{"minAreaMm2": 9}']
 * Without --rgb a synthetic picture is used. The raw file is interleaved RGB bytes.
 * The first run (cold JIT) is reported as `coldMs`, the median of the next runs as `medianMs`.
 */
'use strict';
const fs = require('fs');
const path = require('path');
const { load } = require('../../../tests/unit/mystery/load');
const { scene, collection } = require('../../../tests/unit/mystery/scene');

/**
 * Parse `--key value` arguments.
 * @param {string[]} argv arguments after the script name
 * @returns {Object} key → value
 */
function args(argv) {
  const o = {};
  for (let i = 0; i < argv.length; i += 2) o[argv[i].replace(/^--/, '')] = argv[i + 1];
  return o;
}

/**
 * Median of a list of numbers.
 * @param {number[]} a values
 * @returns {number} median
 */
function median(a) {
  const s = a.slice().sort((x, y) => x - y);
  return s[Math.floor(s.length / 2)];
}

/**
 * Write the files of the last run (page, PDF, lines only, preview, number boxes).
 * @param {Object} m loaded module functions
 * @param {Object} last result of the last run
 * @param {string} dir output folder
 */
function writeOut(m, last, dir) {
  fs.mkdirSync(dir, { recursive: true });
  const put = (name, data) => fs.writeFileSync(path.join(dir, name), data);
  put('page.svg', last.svg);
  put('page.pdf', Buffer.from(m.mysPdf(last.draw)));
  put('lines_only.svg', last.svg.replace(/<use [^>]*\/>/g, ''));
  const pal = last.draw.rows.map((r) => ({ rgb: r.rgb }));
  const rgba = m.mysPreview(last.labels, last.w, last.h, pal);
  const ppm = Buffer.alloc(last.w * last.h * 3);
  for (let i = 0, j = 0; i < rgba.length; i += 4, j += 3) {
    ppm[j] = rgba[i];
    ppm[j + 1] = rgba[i + 1];
    ppm[j + 2] = rgba[i + 2];
  }
  put('preview.ppm', Buffer.concat([Buffer.from('P6\n' + last.w + ' ' + last.h + '\n255\n'), ppm]));
  const d = last.draw;
  put('numbers.json', JSON.stringify({ box: d.box, nums: d.nums, adv: d.glyphs.adv, o: d.o }));
}

const a = args(process.argv.slice(2));
const m = load();
const w = +a.w || 330, h = +a.h || 450, runs = +a.runs || 5;
const grid = a.rgb
  ? { w, h, rgb: new Uint8ClampedArray(fs.readFileSync(a.rgb)) }
  : scene(w, h, 5);
const items = a.cat ? JSON.parse(fs.readFileSync(a.cat, 'utf8')) : collection();
const over = Object.assign({ preset: a.preset || 'normal' }, a.over ? JSON.parse(a.over) : {});
if (a.colors) over.colors = +a.colors;
const all = [];
let last, cold;
for (let i = 0; i < runs + 1; i++) {
  last = m.mysBuild(grid, items, over);
  if (i === 0) cold = last.stats.total; // first run: JIT not warm yet, as on a first conversion
  else all.push(last.stats.ms);
}
const med = {};
let sum = 0;
for (const s of m.mysStages()) {
  med[s] = median(all.map((x) => x[s]));
  sum += med[s];
}
const st = Object.assign({}, last.stats);
delete st.ms;
const report = { grid: w + 'x' + h, preset: over.preset, runs, coldMs: cold, medianMs: med };
Object.assign(report, { totalMs: Math.round(sum), stats: st });
console.log(JSON.stringify(report, null, 1));
if (a.out) writeOut(m, last, a.out);

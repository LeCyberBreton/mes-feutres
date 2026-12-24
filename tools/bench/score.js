/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Bench: marks a reading against the right answer, and sums the pages of a scene up.
 */
'use strict';

const mean = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0;
const quantile = (a, q) => a.length ? a.slice().sort((x, y) => x - y)[Math.min(a.length - 1, Math.floor(q * a.length))] : 0;

/**
 * Marks one reading: which swatches were found (within 0.6 of a radius of the right place), how far off their colour is, whether the right marker is among the
 * nearest one or three, how many swatches were invented, and whether the reading order is the order of the page.
 * @param {Object} A - the application, loaded in Node
 * @param {Object} det - the detection
 * @param {Object[]} truth - from makePage()
 * @param {number} W - picture width
 * @param {number} H - picture height
 * @returns {{total: number, found: number, fp: number, errs: number[], top1: number, top3: number, order: boolean}}
 */
function scorePage(A, det, truth, W, H) {
  const used = new Set(), hits = [];
  det.swatches.forEach(s => {
    const px = s.x * W, py = s.y * H;
    let best = -1, bd = 1e9;
    truth.forEach((t, i) => { const d = Math.hypot(px - t.x, py - t.y); if (!used.has(i) && d < 0.6 * t.r && d < bd) { bd = d; best = i; } });
    if (best >= 0) { used.add(best); hits.push({ s, i: best }); }
  });
  const errs = hits.map(h => A.dE00(A.hex2lab(h.s.hex), A.hex2lab(truth[h.i].marker.color)));
  const rank = hits.map(h => A.nearest(h.s.hex, { n: 3 }).map(x => x.m.key === truth[h.i].marker.key || A.dE00(A.hex2lab(x.m.color), A.hex2lab(truth[h.i].marker.color)) < 0.8));
  return {
    total: truth.length, found: hits.length, fp: det.swatches.length - hits.length, errs, top1: rank.filter(r => r[0]).length, top3: rank.filter(r => r.some(Boolean)).length,
    order: hits.every((h, k) => !k || h.i > hits[k - 1].i)
  };
}

/**
 * Sums the pages of a scene up.
 * @param {Array<Object>} pages - results of scorePage()
 * @returns {{recall: number, fp: number, de: number, de95: number, top1: number, top3: number, order: number}} recall, top1 and top3 are fractions of the swatches; fp is per page; order is the fraction of pages in the right order
 */
function summarise(pages) {
  const sum = k => pages.reduce((s, p) => s + p[k], 0), found = sum('found'), errs = pages.flatMap(p => p.errs);
  return { recall: found / sum('total'), fp: sum('fp') / pages.length, de: mean(errs), de95: quantile(errs, 0.95), top1: sum('top1') / Math.max(1, found), top3: sum('top3') / Math.max(1, found), order: pages.filter(p => p.order).length / pages.length };
}

/** Which way each measure is limited: recall, top3 and order must stay above their limit, fp and de below it. */
const LIMITS = { recall: 'min', top3: 'min', order: 'min', fp: 'max', de: 'max' };

/**
 * Compares the rows of a run with thresholds.json: the limits of a scene replace the default ones.
 * @param {Array<Object>} rows - from run()
 * @param {Object} limits - the content of thresholds.json: { default: {...}, sceneName: {...} }
 * @returns {string[]} one sentence per limit that is not respected (empty when all is well)
 */
function check(rows, limits) {
  const out = [];
  for (const r of rows) {
    const lim = Object.assign({}, limits.default, limits[r.name]);
    for (const k of Object.keys(LIMITS)) {
      const min = LIMITS[k] === 'min';
      if (lim[k] !== undefined && (min ? r[k] < lim[k] : r[k] > lim[k])) out.push(`${r.name}: ${k} ${r[k].toFixed(3)} is ${min ? 'under' : 'over'} ${lim[k]}`);
    }
  }
  return out;
}

module.exports = { scorePage, summarise, check };

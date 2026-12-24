/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The 12-colour mosaic on a product card.
 */

/**
 * Twelve small squares sampling the colours of a set.
 * @param {?MarkerSet} set - the set
 * @returns {string}
 */
function mosaicHTML(set) {
  const cols = [];
  if (set) for (const n of set.list) { const c = mInfo(set, n).color; if (c) cols.push(c); }
  let h = '';
  for (let i = 0; i < 12; i++) {
    if (cols.length) { const c = cols[Math.floor(i * cols.length / 12)]; h += `<i class="${cc(c)}"></i>`; }
    else h += '<i class="u"></i>';
  }
  return `<div class="mosaic">${h}</div>`;
}

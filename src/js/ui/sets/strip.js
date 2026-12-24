/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file A short row of colour spots that stands for a set.
 */

/**
 * A row of small colour spots sampled along a set, so that a set can be recognised in a list.
 * @param {MarkerSet} set - the set
 * @param {number} n - how many spots
 * @returns {string}
 */
function stripHTML(set, n) {
  const cols = set.list.map(k => mInfo(set, k).color).filter(Boolean);
  let h = '';
  if (cols.length) for (let i = 0; i < n; i++) h += `<i class="mini ${cc(cols[Math.floor(i * cols.length / n)])}"></i>`;
  return `<span class="strip" aria-hidden="true">${h}</span>`;
}

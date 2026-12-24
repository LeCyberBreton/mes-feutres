/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file A queue that always gives the smallest entry first.
 */

/**
 * Add an entry.
 * @param {number[][]} h queue, changed
 * @param {number[]} e entry; its first number is its rank
 */
function mysHeapPut(h, e) {
  let i = h.length;
  h.push(e);
  while (i) {
    const p = (i - 1) >> 1;
    if (h[p][0] <= e[0]) break;
    h[i] = h[p];
    i = p;
  }
  h[i] = e;
}

/**
 * Take the smallest entry out.
 * @param {number[][]} h queue, changed (not empty)
 * @returns {number[]} the entry
 */
function mysHeapTake(h) {
  const top = h[0], e = h.pop(), n = h.length;
  if (!n) return top;
  let i = 0;
  for (;;) {
    let c = 2 * i + 1;
    if (c >= n) break;
    if (c + 1 < n && h[c + 1][0] < h[c][0]) c++;
    if (h[c][0] >= e[0]) break;
    h[i] = h[c];
    i = c;
  }
  h[i] = e;
  return top;
}

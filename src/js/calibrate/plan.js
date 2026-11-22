/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Mesurer ma gamme » : which markers to measure, how the strokes read on the photo are paired with them, and the patch that saves the colours.
 */

/** How many markers can be measured on one sheet of paper, and how many are proposed at first. */
const CAL = { max: 40, first: 12 };

/**
 * The markers of a set that have a colour of their own (measured or set by hand).
 * @param {MarkerSet} set - a set
 * @returns {number}
 */
const calOwn = set => set.list.filter(n => isHex(S.c[set.id + ':' + n])).length;

/**
 * The markers to measure first: the next ones of the set without a colour of their own (the first ones when all have one).
 * @param {MarkerSet} set - a set
 * @returns {string[]} at most CAL.first numbers
 */
function calFirst(set) {
  const todo = set.list.filter(n => !isHex(S.c[set.id + ':' + n]));
  return (todo.length ? todo : set.list).slice(0, CAL.first);
}

/**
 * Reads the numbers typed (« 600-611, 620 »), keeping those that exist in the set.
 * @param {MarkerSet} set - a set
 * @param {string} text - what was typed
 * @returns {{list: string[], unknown: string[]}} the numbers to measure (CAL.max at most) and the pieces that are not in the set
 */
function calParse(set, text) {
  const p = parseSpec(text), known = new Set(set.list);
  return { list: p.list.filter(n => known.has(n)).slice(0, CAL.max), unknown: p.errors.concat(p.list.filter(n => !known.has(n))) };
}

/**
 * The first pairing: the strokes in reading order, one per marker; the strokes in excess go on extra rows.
 * @param {number} n - how many markers
 * @param {number} k - how many strokes
 * @returns {number[]} for each row, the index of its stroke, -1 for none
 */
const calSlots = (n, k) => Array.from({ length: Math.max(n, k) }, (x, i) => i < k ? i : -1);

/**
 * Removes the empty rows at the end that have no marker.
 * @param {number[]} a - the rows
 * @param {number} n - how many markers
 * @returns {number[]}
 */
function calTrim(a, n) { while (a.length > n && a[a.length - 1] < 0) a.pop(); return a; }

/**
 * Two rows swap their strokes.
 * @param {number[]} a - the rows
 * @param {number} i - one row
 * @param {number} j - the other
 * @returns {number[]} new rows
 */
function calSwap(a, i, j) { const b = a.slice(); b[i] = a[j]; b[j] = a[i]; return b; }

/**
 * The marker of row i has no stroke: the strokes from that row on move down one row.
 * @param {number[]} a - the rows
 * @param {number} i - the row
 * @param {number} n - how many markers
 * @returns {number[]} new rows
 */
function calGap(a, i, n) { const b = a.slice(); b.splice(i, 0, -1); return calTrim(b, n); }

/**
 * The stroke of row i is not one of the markers (a mark, a stain): it is dropped and the strokes after it move up one row.
 * @param {number[]} a - the rows
 * @param {number} i - the row
 * @param {number} n - how many markers
 * @returns {number[]} new rows
 */
function calDrop(a, i, n) { const b = a.slice(); b.splice(i, 1); while (b.length < n) b.push(-1); return b; }

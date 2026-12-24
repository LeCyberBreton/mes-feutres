/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file parseSpec(): reads a list of marker numbers such as « 1-120, 130 ».
 */

/**
 * The text tidied before it is cut into pieces: spaces around the dash of a range are dropped
 * (« 1 - 120 » is « 1-120 ») and letters typed apart from their number join it (« BG 101 » is « BG101 »).
 * @param {string} str - the typed list
 * @returns {string}
 */
const specTidy = str => String(str || '')
  .replace(/(^|[\s,;])([A-Za-z]+)\s+(?=\d)/g, '$1$2')
  .replace(/([0-9A-Za-z])\s*([-–—])\s*(?=[0-9A-Za-z])/g, '$1$2');

/**
 * The numbers of one range: « 1-120 », « 001-010 » (the zeros kept), « BG101-BG110 » (the same letters
 * on both ends).
 * @param {string} t - one piece of the list
 * @returns {?string[]} the numbers, [] for a range written backwards or too long, null when it is not a range
 */
function specRange(t) {
  const m = /^(\d+)[-–—](\d+)$/.exec(t) || /^([A-Za-z]+)(\d+)[-–—]\1(\d+)$/.exec(t);
  if (!m) return null;
  const pre = m.length > 3 ? m[1] : '', s1 = m[m.length - 2], s2 = m[m.length - 1], a = +s1, b = +s2;
  const w = (s1.length > 1 && s1[0] === '0') ? s1.length : ((s2.length > 1 && s2[0] === '0') ? s2.length : 0);
  if (b < a || b - a > 3000) return [];
  const out = [];
  for (let i = a; i <= b; i++) out.push(pre + (w ? String(i).padStart(w, '0') : String(i)));
  return out;
}

/**
 * Reads a list of marker numbers: "1-120", "001-010, 013-188", "5, 8, 12", "BG101", "BG101-BG120".
 * Duplicates are dropped.
 * @param {string} str - the typed list
 * @returns {{list: string[], errors: string[]}} the numbers and the pieces that were not understood
 */
function parseSpec(str) {
  const list = [], seen = new Set(), errors = [];
  const add = n => { if (!seen.has(n)) { seen.add(n); list.push(n); } };
  for (const t of specTidy(str).split(/[\s,;]+/).filter(Boolean)) {
    const r = specRange(t);
    if (r) { if (r.length) r.forEach(add); else errors.push(t); }
    else if (/^[0-9A-Za-z._+]+$/.test(t) || /^[A-Za-z][0-9A-Za-z._+-]*$/.test(t)) add(t);
    else errors.push(t);
    if (list.length > 5000) { errors.push('…'); break; }
  }
  return { list, errors };
}

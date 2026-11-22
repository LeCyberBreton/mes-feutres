/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file parseSpec(): reads a list of marker numbers such as « 1-120, 130 ».
 */

/**
 * Reads a list of marker numbers: "1-120", "001-010, 013-188", "5, 8, 12", "BG101". Duplicates are
 * dropped.
 * @param {string} str - the typed list
 * @returns {{list: string[], errors: string[]}} the numbers and the pieces that were not understood
 */
function parseSpec(str) {
  const list = [], seen = new Set(), errors = [];
  const add = n => { if (!seen.has(n)) { seen.add(n); list.push(n); } };
  for (const t of String(str || '').split(/[\s,;]+/).filter(Boolean)) {
    const m = /^(\d+)[-–—](\d+)$/.exec(t);
    if (m) {
      const a = +m[1], b = +m[2];
      const w = (m[1].length > 1 && m[1][0] === '0') ? m[1].length : ((m[2].length > 1 && m[2][0] === '0') ? m[2].length : 0);
      if (b < a || b - a > 3000) { errors.push(t); continue; }
      for (let i = a; i <= b; i++) add(w ? String(i).padStart(w, '0') : String(i));
    } else if (/^[0-9A-Za-z._+]+$/.test(t) || /^[A-Za-z][0-9A-Za-z._+-]*$/.test(t)) add(t);
    else errors.push(t);
    if (list.length > 5000) { errors.push('…'); break; }
  }
  return { list, errors };
}

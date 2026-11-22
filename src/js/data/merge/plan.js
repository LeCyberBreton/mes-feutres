/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file mergePlan(): what a backup would bring into the current state, as ready-to-apply patches.
 */

/**
 * What the backup would bring into the current state: keep = only what is missing here; all = also
 * the backup's value where both differ; cat = entries concerned per category; rows = the stock
 * entries that differ; add and diff = totals.
 * @param {State} cur - the current state
 * @param {State} bk - the state read from the backup
 * @returns {{keep: Patch, all: Patch, cat: Object, rows: Array, add: number, diff: number}}
 */
function mergePlan(cur, bk) {
  const keep = {}, over = {}, ent = {}, rows = [];
  const note = (cat, id, kind) => {
    const k = cat + '\u0001' + id, e = ent[k] || (ent[k] = { cat, kind: '' });
    if (kind === 'diff') e.kind = 'diff'; else if (!e.kind) e.kind = 'add';
  };
  const walk = (c, b, path) => {
    for (const k in b) {
      if (unsafeKey(k) || (!path.length && MG_KEYS.indexOf(k) < 0)) continue;
      const bv = b[k]; if (bv === undefined) continue;
      const cv = isObj(c) ? c[k] : undefined, p = path.concat(k);
      if (isObj(bv)) { walk(cv, bv, p); continue; }
      if (mgEmpty(bv)) continue;                                   /* nothing to bring over */
      const root = p[0], cat = root === 'p' ? 'e' : root, id = p.slice(1, root === 'k' ? 3 : 2).join('/'), st = root === 's';
      const a = st ? mgStock(cv) : cv, bb = st ? mgStock(bv) : bv;
      if (mgEmpty(a)) {
        if (k === 'z') { mgPut(over, p, bv); note(cat, id, 'diff'); }      /* the backup deleted it: only when the backup wins */
        else { mgPut(keep, p, bv); note(cat, id, 'add'); }
      } else if (!mgSame(a, bb)) {
        mgPut(over, p, bv); note(cat, id, 'diff');
        if (st && rows.length < 500) rows.push({ key: p[1], a, b: bb });
      }
    }
  };
  walk(cur, bk, []);
  const cat = {}; let add = 0, diff = 0;
  for (const k in ent) { const e = ent[k], c = cat[e.cat] || (cat[e.cat] = { add: 0, diff: 0 }); c[e.kind]++; if (e.kind === 'diff') diff++; else add++; }
  return { keep, all: applyPatch(clone(keep), over), cat, rows, add, diff };
}

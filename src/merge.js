/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/* ===================== merging a backup into the data you already have ===================== */
/* Pure functions (no screen, no storage): they compare two states and build patches that `change()` can apply and undo. */
const MG_KEYS = ['s', 'c', 'e', 'p', 'j', 'k', 'm'];          /* the parts of a state a backup can bring over (flags like "welcome shown" stay local) */
const mgEmpty = v => v == null || v === '' || v === 0 || v === false || (Array.isArray(v) && v.every(x => !x));
const mgSame = (a, b) => JSON.stringify(a == null ? null : a) === JSON.stringify(b == null ? null : b);
const mgStock = v => Array.isArray(v) ? [v[0] | 0, v[1] ? 1 : 0, v[2] ? 1 : 0] : [0, 0, 0];
function mgPut(o, path, v) {
  let t = o;
  for (let i = 0; i < path.length - 1; i++) { if (!isObj(t[path[i]])) t[path[i]] = {}; t = t[path[i]]; }
  t[path[path.length - 1]] = clone(v);
}
/* What the backup `bk` would bring into the state `cur`.
   keep : only what is missing here (nothing you have is touched)
   all  : the same, plus the backup's value wherever both have one and they differ (a deletion in the backup counts as a difference)
   cat  : { s|c|e|j|k|m : { add, diff } } number of entries concerned (e = sets and products together, m = favourites and notes)
   rows : the stock entries that differ, [{ key, a: [reserve, out, buyLater] here, b: … in the backup }]
   add, diff : the totals */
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

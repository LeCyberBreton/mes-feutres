/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file A marker's full information (stock, colour, favourite, note) and the lookup by layer or key.
 */

/**
 * Everything known about one marker: stock, whether it is on the shopping list, colour (the person's own first), favourite and note.
 * @param {MarkerSet} set - the set
 * @param {string} num - number on the cap
 * @returns {Marker}
 */
function mInfo(set, num) {
  const key = set.id + ':' + num;
  const st = S.s[key], c = S.c[key], mk = S.m[key];
  return { key, set, num, r: st ? (st[0] | 0) : 0, o: st && st[1] ? 1 : 0, b: st && st[2] ? 1 : 0, c: !!(st && (st[2] || (st[1] && !kSkip(key)))), fav: isObj(mk) && mk.f ? 1 : 0, note: isObj(mk) ? mkNote(mk.n) : '', color: (isHex(c) ? c.toUpperCase() : '') || set.colors[num] || '' };
}

/**
 * True when an épuisé marker was taken off the shopping list (S.k.x): the person does not want to buy it again.
 * @param {string} key - "setId:number"
 * @returns {boolean}
 */
const kSkip = key => !!(S.k && isObj(S.k.x) && S.k.x[key]);

/**
 * The marker shown by a marker or colour sheet, or null when it no longer exists.
 * @param {Layer} L - the sheet (layer) the function works on
 * @returns {?Marker}
 */
function markerOf(L) {
  const set = M.smap[L.props.sid];
  return set && set.list.indexOf(L.props.num) >= 0 ? mInfo(set, L.props.num) : null;
}

/**
 * The marker of a "setId:number" key, or null.
 * @param {string} key - "setId:number"
 * @returns {?Marker}
 */
function markerByKey(key) {
  const i = String(key).indexOf(':'); if (i < 1) return null;
  const set = M.smap[key.slice(0, i)], num = key.slice(i + 1);
  return set && set.list.indexOf(num) >= 0 ? mInfo(set, num) : null;
}

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The suppliers (shops and sites, not the brands of the markers) and the price and link of each marker at each of them.
 */

/**
 * The suppliers of the person that were not deleted, by name.
 * @returns {Array<{id: string, n: string, w: string, sp: number, fr: number}>} id, name, web site ("" when
 *   none), shipping cost (sp) and the amount from which shipping is free (fr), 0 when not set
 */
function supList() {
  const out = [];
  for (const id in S.u || {}) {
    const u = S.u[id];
    if (isObj(u) && !u.z && typeof u.n === 'string' && u.n.trim()) out.push({ id, n: u.n.trim().slice(0, 40), w: supLink(u.w), sp: supNum(u.sp), fr: supNum(u.fr) });
  }
  return out.sort((a, b) => fold(a.n).localeCompare(fold(b.n)));
}

/**
 * An amount of money as typed or stored: a positive number under 10 000, rounded to the cent, else 0.
 * @param {*} v - what was typed or stored
 * @returns {number}
 */
const supNum = v => { const n = +String(v == null ? '' : v).replace(',', '.'); return n > 0 && n < 10000 ? Math.round(n * 100) / 100 : 0; };

/**
 * A web address kept as typed when it starts with http or https, else "" (nothing else is ever opened).
 * @param {*} l - what was typed
 * @returns {string}
 */
const supLink = l => (typeof l === 'string' && /^https?:\/\/\S+$/i.test(l.trim()) ? l.trim().slice(0, 500) : '');

/**
 * A price and a link as a record, both checked.
 * @param {*} rec - [price, link] as stored, or anything
 * @returns {{pr: number, ln: string}} pr 0 when there is no price
 */
function supRec(rec) {
  const pr = Array.isArray(rec) ? +String(rec[0]).replace(',', '.') : 0;
  return { pr: pr > 0 && pr < 100000 ? Math.round(pr * 100) / 100 : 0, ln: Array.isArray(rec) ? supLink(rec[1]) : '' };
}

/**
 * What a marker costs at a supplier: its own price and link (S.k.f), else the one of its set (S.k.h).
 * @param {Marker} m - the marker
 * @param {string} sid - supplier id
 * @returns {{pr: number, ln: string, own: boolean}} own: the marker has its own entry
 */
function supQuote(m, sid) {
  const k = S.k || {}, own = isObj(k.f) && isObj(k.f[m.key]) ? supRec(k.f[m.key][sid]) : { pr: 0, ln: '' };
  const set = isObj(k.h) && isObj(k.h[m.set.id]) ? supRec(k.h[m.set.id][sid]) : { pr: 0, ln: '' };
  return { pr: own.pr || set.pr, ln: own.ln || set.ln, own: !!(own.pr || own.ln) };
}

/**
 * The quotes of a marker at every supplier, with the cheapest marked.
 * @param {Marker} m - the marker
 * @returns {Array<{id: string, n: string, w: string, pr: number, ln: string, own: boolean, best: boolean}>}
 */
function supQuotes(m) {
  const rows = supList().map(s => Object.assign(s, supQuote(m, s.id))), priced = rows.filter(r => r.pr > 0);
  const min = priced.length ? Math.min(...priced.map(r => r.pr)) : 0;
  return rows.map(r => Object.assign(r, { best: r.pr > 0 && r.pr === min && priced.length > 1 }));
}

/**
 * How many markers have a price of their own at a supplier, plus how many sets have a default price.
 * @param {string} sid - supplier id
 * @returns {number}
 */
function supCount(sid) {
  const k = S.k || {}; let n = 0;
  for (const key in isObj(k.f) ? k.f : {}) if (supRec(k.f[key] && k.f[key][sid]).pr) n++;
  for (const set in isObj(k.h) ? k.h : {}) if (supRec(k.h[set] && k.h[set][sid]).pr) n++;
  return n;
}

/**
 * The patch that gives a supplier the price and the link of the prices kept in the shopping list per set
 * (S.k.g), once: the supplier « Ma boutique » (the id « shop », which stays even when deleted).
 * @returns {?Patch} null when there is nothing to bring over or it was done
 */
function supLegacy() {
  if (S.u && S.u.shop) return null;
  const h = {}, g = S.k && isObj(S.k.g) ? S.k.g : {};
  for (const set in g) { const r = supRec([g[set].pr, g[set].ln]); if (r.pr || r.ln) h[set] = { shop: [r.pr, r.ln] }; }
  return Object.keys(h).length ? { u: { shop: { n: T('Ma boutique') } }, k: { h } } : null;
}

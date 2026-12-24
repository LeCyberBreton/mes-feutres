/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file For each colour read on the page: the marker to use and the ideal one when it is épuisé.
 */

/**
 * The word for the distance between a colour read on a picture and a marker. A printed, photographed
 * colour is never exact, so the scale for a photo is generous; an exact colour has the usual scale.
 * @param {number} d - CIEDE2000 distance
 * @param {boolean} [exact] - the colour was read exactly (screenshot or PDF page)
 * @returns {string}
 */
const photoWord = (d, exact) => exact ? closeWord(d) : d <= 5 ? T('Très proche') : d <= 9 ? T('Proche') : d <= 14 ? T('À peu près') : T('Différent');

/**
 * One row per colour read on the page: the marker to use from your boxes, the ideal marker when you have
 * run out of it, and how sure the choice is (conf: sure, close, pick = chosen by hand, none). Only the
 * kinds of markers of the project are proposed (pjGroups), glitter sets never by themselves: a marker of
 * another kind, even one picked by hand earlier, is left out while the project does not use that kind,
 * except a glitter one, which the person chose and is kept (glits: the glitter ones to swap in, when asked for).
 * @param {Object} p - the project
 * @returns {Array<Object>}
 */
function pjRows(p) {
  const rows = [], taken = new Set(), exact = pjMode(p) === PJ_MODE.EXACT, kinds = pjGroups(p);
  pjList(p).forEach((e, i) => {
    const h0 = Array.isArray(e) ? String(e[0]).replace(/^#/, '') : '';       /* a page made before 2.15 kept "#rrggbb" */
    if (!isHex(h0)) return;
    const hex = h0.toUpperCase(), lab = hex2lab(hex), cands = nearest(hex, { n: 14, kinds: pjEntryKinds(p, e), notType: TYPE_GLIT }), best = cands[0] || null;
    let use = null, pick = false, ok = [];
    const mk = typeof e[1] === 'string' && e[1] ? markerByKey(e[1]) : null;
    if (mk && mk.color && (!kinds.length || kinds.includes(mk.set.product.kind) || isGlit(mk))) { use = { m: mk, d: dE00(lab, hex2lab(mk.color)) }; pick = true; }
    else {
      ok = cands.filter(c => !c.m.o);                                /* the markers you still have */
      if (ok.length) use = ok.find(c => !taken.has(c.m.key) && c.d <= ok[0].d + 2.5) || ok[0];   /* two colours of the page should not claim the same marker */
      if (use && use.d > 16 && best && best.m.o && best.d <= 10) use = null;      /* only a poor match in stock, while the ideal one is épuisé */
    }
    if (use) taken.add(use.m.key);
    const miss = !pick && best && best.m.o && best.d <= 16 && !(use && use.m.key === best.m.key) ? best : null;
    const cf = use && !pick ? pjConfidence(use, ok, exact) : { alt: null, gap: 99, sep: 0, conf: pick ? 'pick' : 'none' };
    rows.push({ i, n: e[4] | 0, dn: pjIsDone(p, e), sz: pjSizeOn(p) ? pjSizeClass(p, e) : '', hex, x: e[2], y: e[3], use, best, miss, pick, cands, glits: pjTouches(p) ? nearest(hex, { n: 4, type: TYPE_GLIT }) : [], exact, alt: cf.alt, gap: cf.gap, sep: cf.sep, conf: cf.conf });
  });
  return rows;
}

/**
 * Everything to buy for a project: the chosen or ideal markers that are épuisé or already on the
 * shopping list.
 * @param {Array} rows - rows from pjRows()
 * @returns {Marker[]}
 */
function pjNeeds(rows) {
  const seen = new Map();
  for (const r of rows) for (const x of [r.use, r.miss]) if (x && (x.m.o || x.m.b) && !seen.has(x.m.key)) seen.set(x.m.key, x.m);
  return Array.from(seen.values());
}

/**
 * The markers a project needs that are épuisé and not yet on the shopping list.
 * @param {Array} rows - rows from pjRows()
 * @returns {Object[]} markers
 */
const pjPending = rows => pjNeeds(rows).filter(m => m.o && !m.b);

/**
 * A marker as text: "Brand 123 (épuisé)".
 * @param {Marker} m - the marker (see mInfo)
 * @returns {string}
 */
const mLabel = m => `${m.set.product.brand} ${m.num}${m.o ? ' (' + T('épuisé') + ')' : ''}`;

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file filtered(): the markers of a set that match a filter, a search text, a colour family and a sort order.
 */

/**
 * The markers of a set that pass a filter, a search text and a colour family, in number or hue
 * order.
 * @param {MarkerSet} set - the set
 * @param {string} f - all | out | res | buy | nocol | fav | note
 * @param {string} q - search text
 * @param {string} sort - "num" or "hue"
 * @param {string} fam - colour family id, or ""
 * @returns {Marker[]}
 */
function filtered(set, f, q, sort, fam) {
  const qn = fold(String(q || '').trim()), qs = qn.replace(/\s+/g, ''), hy = qn.indexOf('-') >= 0;
  const out = [];
  for (const n of set.list) {
    const m = mInfo(set, n);
    if (f === 'out' && !m.o) continue;
    if (f === 'res' && !(m.r > 0)) continue;
    if (f === 'buy' && !m.b) continue;
    if (f === 'nocol' && m.color) continue;
    if (f === 'fav' && !m.fav) continue;
    if (f === 'note' && !m.note) continue;
    if (fam && !(m.color && famOf(m.color) === fam)) continue;
    if (qn) {
      if (/^\d+$/.test(qn)) { if (!n.includes(qn) && n.replace(/^0+/, '') !== qn.replace(/^0+/, '')) continue; }
      else {
        const fn = fold(n);
        if (!(fn.includes(qn) || (qs !== qn && fn.includes(qs)) || (!hy && qs.length > 1 && fn.replace(/-/g, '').includes(qs)) || (m.color && fold(colorName(m.color)).includes(LANG === 'en' ? qn.replace(/grey/g, 'gray') : qn)) || (m.note && fold(m.note).includes(qn)))) continue;
      }
    }
    out.push(m);
  }
  if (sort === 'hue') { const k = new Map(out.map(m => [m, sortKey(m.color)])); out.sort((a, b) => cmpKey(k.get(a), k.get(b))); }
  return out;
}

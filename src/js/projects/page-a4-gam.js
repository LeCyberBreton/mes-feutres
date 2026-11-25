/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the card « Gammes à combiner » of the settings (several kinds of markers on one page).
 */

/**
 * The kinds a new page starts with: those of the latest project that combines some, else its single kind.
 * @returns {string[]} values of MKINDS
 */
function paStartKinds() {
  const x = pjStartExtra();
  return x.gr && x.gr.length ? x.gr : [pjStartGroup()].filter(Boolean);
}

/**
 * The card of the settings: a switch for each kind of marker you have, and the glitter option; nothing
 * when you have one kind and no glitter set.
 * @param {Object} p - the props of the sheet (kinds, touch)
 * @returns {string}
 */
function paGammesHTML(p) {
  const ks = pjKinds(), glit = !!typeCounts()[TYPE_GLIT]; if (ks.length < 2 && !glit) return '';
  const n = p.kinds.reduce((a, k) => a + pjGammeCount(k), 0);
  const rows = ks.length < 2 ? '' : ks.map(k => pjGamRow('pagam', k, p.kinds.includes(k), esc(kindLabel(k)), plural(pjGammeCount(k), T('feutre'), T('feutres')))).join('');
  const touch = glit ? pjGamRow('patouch', '1', p.touch, T('Pailleté en touches'), T('Jamais choisi tout seul : tu remplaces toi-même un feutre')) : '';
  return `<div class="cardbox pj-gam"><div class="rowx"><span class="lbl">${ks.length < 2 ? T('Pailleté') : T('Gammes à combiner')}<small>${plural(n, T('feutre pris en compte'), T('feutres pris en compte'))}</small></span></div>${rows}${touch}</div>${paSizeSetHTML(p)}`;
}

Object.assign(ACT, {
  /** Adds a range to the page, or takes it out (one at least stays). */
  pagam(t, L) {
    const k = t.dataset.v, cur = L.props.kinds, next = MKINDS.filter(x => (x === k ? !cur.includes(k) : cur.includes(x)));
    if (!next.length) { toast(T('Garde au moins une gamme')); return; }
    L.props.kinds = next; KINDS.pa.update(L);
  },
  /** Switches the option « Pailleté en touches » of the page. */
  patouch(t, L) { L.props.touch = !L.props.touch; KINDS.pa.update(L); }
});

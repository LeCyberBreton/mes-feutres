/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The ranges (« gammes ») a project combines: several kinds of markers on one coloring, and the
 * option that lets you swap a marker for a glitter one by hand. Glitter sets are never proposed by themselves.
 */

/**
 * The kinds a project combines, in the order of MKINDS: its field gr when it has one (the kinds you
 * still have markers of), otherwise its single kind.
 * @param {?Object} p - the project, or null for none
 * @returns {string[]} values of MKINDS, [] when no marker has a colour
 */
function pjGroups(p) {
  const ks = pjKinds(), a = p && Array.isArray(p.gr) ? ks.filter(k => p.gr.includes(k)) : [];
  const g = a.length ? '' : pjGroup(p);
  return g ? [g] : a;
}

/**
 * Whether the project lets you swap a marker for a glitter one (its field pa).
 * @param {?Object} p - the project
 * @returns {boolean}
 */
const pjTouches = p => !!(p && p.pa);

/**
 * How many markers a kind has that a coloring can propose on its own (glitter ones left out).
 * @param {string} kind - a value of MKINDS
 * @returns {number}
 */
const pjGammeCount = kind => colIndex().filter(e => e.m.set.product.kind === kind && !isGlit(e.m)).length;

/**
 * The ranges and the glitter option to start a new project with: those of the latest project that has
 * them (you tend to colour with the same markers), nothing otherwise.
 * @returns {{gr?: string[], pa?: number}}
 */
function pjStartExtra() {
  const last = pjAll().find(p => Array.isArray(p.gr) && p.gr.length);
  return last ? { gr: pjKinds().filter(k => last.gr.includes(k)), pa: last.pa ? 1 : 0 } : {};
}

/**
 * One line of the card: a name, what it holds, and its switch.
 * @param {string} act - data-act of the switch
 * @param {string} v - data-v of the switch
 * @param {boolean} on - the switch is on
 * @param {string} name - what it is
 * @param {string} small - the line under the name
 * @returns {string}
 */
const pjGamRow = (act, v, on, name, small) => `<div class="rowx"><span class="lbl">${name}<small>${small}</small></span><button class="sw" role="switch" aria-checked="${on}" aria-label="${esc(name)}" data-act="${act}" data-v="${v}"></button></div>`;

/**
 * The card « Gammes à combiner » of a project: a switch for each kind of marker you have, and the glitter
 * option; nothing when there is one kind and no glitter set.
 * @param {Object} p - the project
 * @returns {string}
 */
function pjGammesHTML(p) {
  const ks = pjKinds(), glit = !!typeCounts()[TYPE_GLIT]; if (ks.length < 2 && !glit) return '';
  const on = pjGroups(p), n = on.reduce((a, k) => a + pjGammeCount(k), 0);
  const rows = ks.length < 2 ? '' : ks.map(k => pjGamRow('pjgam', k, on.includes(k), esc(kindLabel(k)), plural(pjGammeCount(k), T('feutre'), T('feutres')))).join('');
  const touch = glit ? pjGamRow('pjtouch', '1', pjTouches(p), T('Pailleté en touches'), T('Jamais choisi tout seul : tu remplaces toi-même un feutre')) : '';
  return `<div class="cardbox pj-gam"><div class="rowx"><span class="lbl">${ks.length < 2 ? T('Pailleté') : T('Gammes à combiner')}<small>${plural(n, T('feutre pris en compte'), T('feutres pris en compte'))}</small></span></div>${rows}${touch}</div>${pjSizeHTML(p)}`;
}

Object.assign(ACT, {
  /** Adds a range to the project, or takes it out (one at least stays), with undo. */
  pjgam(t, L) {
    const p = pjGet(L.props.id), k = t.dataset.v; if (!p || !pjKinds().includes(k)) return;
    const cur = pjGroups(p), next = MKINDS.filter(x => (x === k ? !cur.includes(k) : cur.includes(x)));
    if (!next.length) { toast(T('Garde au moins une gamme')); return; }
    pjSet(L, { gr: next, g: next[0] }, T('Gammes modifiées'));
  },
  /** Switches the option « Pailleté en touches » of the project, with undo. */
  pjtouch(t, L) { const p = pjGet(L.props.id); if (p) pjSet(L, { pa: pjTouches(p) ? 0 : 1 }, T('Option pailleté modifiée')); }
});

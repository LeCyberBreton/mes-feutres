/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The kind of markers a project proposes: one at a time, acrylics are never mixed with alcohol markers.
 */

/**
 * The kinds a project can choose from: those of which you have markers with a known colour.
 * @returns {string[]} values of MKINDS
 */
const pjKinds = () => MKINDS.filter(k => kindStats()[k]);

/**
 * The kind of which you have the most markers in stock (the first one in a tie).
 * @param {string[]} ks - the kinds to choose from, at least one
 * @returns {string} one of them
 */
const pjMostOwned = ks => ks.reduce((a, k) => (kindStats()[k].have > kindStats()[a].have ? k : a), ks[0]);

/**
 * The kind of markers a project proposes: the one it was given (field g) while you have markers of
 * that kind, otherwise the kind of the first marker picked by hand, otherwise the kind of which you
 * have the most.
 * @param {?Object} p - the project, or null for none
 * @returns {string} a value of MKINDS, or "" when no marker has a colour
 */
function pjGroup(p) {
  const ks = pjKinds(); if (!ks.length) return '';
  if (p && ks.includes(p.g)) return p.g;
  for (const e of p ? pjList(p) : []) {
    const m = Array.isArray(e) && e[1] ? markerByKey(e[1]) : null;
    if (m && ks.includes(m.set.product.kind)) return m.set.product.kind;
  }
  return pjMostOwned(ks);
}

/**
 * The kind to give to a new project: the one of the latest project that has one (you tend to colour
 * with the same markers), otherwise the kind of which you have the most.
 * @returns {string} a value of MKINDS, or "" when no marker has a colour
 */
function pjStartGroup() {
  const ks = pjKinds(), last = pjAll().find(p => ks.includes(p.g));
  return last ? last.g : (ks.length ? pjMostOwned(ks) : '');
}

/**
 * The switch between the kinds of markers, with a line that says they are not mixed; nothing when
 * there is only one kind to choose from.
 * @param {Object} p - the project
 * @returns {string}
 */
function pjGroupHTML(p) {
  const ks = pjKinds(); if (ks.length < 2) return '';
  return pjSeg('pjfam', pjGroup(p), ks.map(k => [k, esc(kindLabel(k))])) + `<p class="hint tight">${T('Un seul type de feutres par coloriage, sans mélange.')}</p>`;
}

Object.assign(ACT, {
  /** Chooses the kind of markers the project proposes (data-v), with undo. */
  pjfam(t, L) {
    const p = pjGet(L.props.id), k = t.dataset.v;
    if (p && pjKinds().includes(k) && k !== pjGroup(p)) pjSet(L, { g: k }, T('Type de feutres modifié'));
  }
});

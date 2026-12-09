/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The numbers already coloured in a project: one touch on a number marks it, the rows still to colour
 * come first, a bar shows how far the colouring is, and the project can then be marked as finished.
 * Kept in the project as `dn` (key of a colour → 1, 0 once unmarked).
 */

/**
 * The key of a colour of the project that stays the same when other colours are removed or read again:
 * its number on an A4 page, otherwise its place on the photo.
 * @param {Array} e - an entry of p.p
 * @returns {string}
 */
function pjDoneKey(e) {
  return (e[4] | 0) ? 'n' + (e[4] | 0) : String(e[2]) + ',' + String(e[3]);
}

/**
 * Whether a colour of the project is marked as coloured.
 * @param {Object} p - the project
 * @param {Array} e - an entry of p.p
 * @returns {boolean}
 */
function pjIsDone(p, e) {
  return !!(p && p.dn && typeof p.dn === 'object' && p.dn[pjDoneKey(e)]);
}

/**
 * The rows in the order to show them: the colours still to colour first, then the ones done.
 * @param {Array} rows - rows from pjRows()
 * @returns {Array}
 */
const pjDoneOrder = rows => rows.filter(r => !r.dn).concat(rows.filter(r => r.dn));

/**
 * The bar of progress above the rows, the way to « À la table », and when everything is coloured the offer
 * to mark the project as finished.
 * @param {Object} p - the project
 * @param {Array} rows - rows from pjRows()
 * @returns {string} HTML
 */
function pjProgHTML(p, rows) {
  if (!rows.length) return '';
  const done = rows.filter(r => r.dn).length, all = rows.length, pct = Math.round(100 * done / all);
  const fin = done === all && (p.st | 0) !== 1 ? `<div class="pj-fin">${ic('check')}<span>${T('Tout est colorié !')}</span><button class="pillbtn main" data-act="pjst" data-v="1">${T('Marquer terminé')}</button></div>` : '';
  return `<div class="pj-prog"><div class="pj-pt"><b>${T('Colorié : {0} sur {1}', done, all)}</b><small>${done ? '' : T('Touche un numéro une fois colorié.')}</small></div>` +
    `<button class="pillbtn" data-act="pjtable">${ic('list')}${T('À la table')}</button></div>` +
    `<div class="pj-pbar" role="progressbar" aria-valuemin="0" aria-valuemax="${all}" aria-valuenow="${done}" aria-label="${esc(T('Avancement du coloriage'))}"><i class="${dynPct('w', 'width', pct)}"></i></div>${fin}`;
}

/**
 * The button at the start of a row: the number of the page (or a circle), ticked once coloured.
 * @param {Object} r - a row from pjRows()
 * @returns {string} HTML
 */
function pjDoneBtn(r) {
  const name = r.n ? T('N° {0} colorié', r.n) : T('Couleur coloriée');
  return `<button class="pj-ck${r.dn ? ' on' : ''}" role="checkbox" aria-checked="${!!r.dn}" aria-label="${esc(name)}" data-act="pjdone" data-i="${r.i}">${r.n ? `<b class="pj-no">${r.n}</b>` : ''}${ic('check')}</button>`;
}

Object.assign(ACT, {
  /** Marks a colour of the project as coloured, or not any more (from the project or from « À la table »). */
  pjdone(t, L) {
    const p = pjGet(L.props.id), e = p && pjList(p)[+t.dataset.i]; if (!e) return;
    change({ j: { [p.id]: { dn: { [pjDoneKey(e)]: pjIsDone(p, e) ? 0 : 1 } } } });
  }
});

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The coloured dot of a marker (number label, stock badges).
 */

/**
 * The number label inside a dot: "BG902" shows a small "BG" above "902"; long labels use a smaller
 * font.
 * @param {string} n - the number
 * @returns {string}
 */
function numHTML(n) {
  n = String(n);
  const m = /^([A-Za-z]{1,4})[ -]?(\d{1,4}(?:\.\d)?)$/.exec(n);
  if (m) return `<span class="pf"><small>${esc(m[1])}</small>${esc(m[2])}</span>`;
  return n.length > 5 ? `<span class="lg">${esc(n)}</span>` : esc(n);
}

/**
 * The button of one marker: a coloured dot with its number and stock badges.
 * @param {Marker} m - the marker (see mInfo)
 * @param {string} [act="mk"] - data-act of the button
 * @returns {string}
 */
function dotHTML(m, act) {
  const c = m.color, set = m.set;
  const lab = `${set.product.brand} ${m.num}${m.o ? ', ' + T('épuisé') : ''}${m.r ? ', ' + T('réserve {0}', m.r) : ''}${m.b ? ', ' + T('à acheter') : ''}${m.fav ? ', ' + T('favori') : ''}${m.note ? ', ' + T('avec une note') : ''}`;
  return `<button class="dotb" data-act="${typeof act === 'string' ? act : 'mk'}" data-set="${esc(set.id)}" data-num="${esc(m.num)}" aria-label="${esc(lab)}"><span class="dot${c ? ccs(c) : ' unk'}${m.o ? ' out' : ''}">${numHTML(m.num)}</span>${m.o ? '<i class="bo">×</i>' : (m.r > 0 ? `<i class="br">${m.r}</i>` : '')}${m.b ? `<i class="bb">${ic('bag')}</i>` : ''}${m.fav ? `<i class="bf">${ic('star', 'fill')}</i>` : ''}</button>`;
}

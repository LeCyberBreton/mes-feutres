/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The mode « Par taille » in the project sheet: the card under the ranges, and the size of each colour in its row.
 */

/**
 * The card of the mode « Par taille »: the choice between « Par couleur » and « Par taille », for the
 * second one the two ranges, the photo of the whole coloring and the threshold; nothing for a page made
 * by the app, or with one range.
 * @param {Object} p - the project
 * @returns {string}
 */
function pjSizeHTML(p) {
  if (p.a || pjGroups(p).length < 2) return '';
  const r = pjRp(p), opts = pjGroups(p).map(k => [k, esc(kindLabel(k))]);
  const head = `<div class="cardbox pj-gam"><div class="rowx"><span class="lbl">${T('Choisir les feutres')}</span></div><div class="rowx">${pjSeg('pjrp', r.mode, [['color', T('Par couleur')], ['size', T('Par taille')]])}</div>`;
  if (!pjSizeOn(p)) return head + '</div>';
  const known = pjList(p).some(e => typeof e[7] === 'number');
  const photo = `<div class="rowx"><span class="lbl">${T('Photo du coloriage en entier')}<small>${known ? T('Tailles estimées sur la photo, prise comme une page A4 : touche « petite » ou « grande » sur une ligne pour la corriger.') : T('Facultative : elle donne la taille des zones de chaque couleur (estimation, comme si la photo cadrait une page A4).')}</small></span><label class="pillbtn">${known ? T('Changer') : T('Ajouter')}<input type="file" accept="image/*" data-in="pjfull" hidden></label></div>`;
  const slider = known ? `<div class="rowx"><span class="lbl">${T('Seuil de taille')}<small><span data-pj="th">${r.th}</span> mm²</small></span><input type="range" class="pa-rng" min="20" max="2000" step="10" value="${r.th}" data-in="pjth" aria-label="${esc(T('Seuil de taille'))}"></div>` : '';
  return head + `<div class="rowx"><span class="lbl">${T('Petites zones')}</span>${pjSeg('pjsm', r.sm, opts)}</div><div class="rowx"><span class="lbl">${T('Grandes zones')}</span>${pjSeg('pjbg', r.bg, opts)}</div>` + photo + slider + '</div>';
}

/**
 * The size of a colour in its row: « petite » or « grande », a button that changes it; nothing outside the mode.
 * @param {Object} r - a row of pjRows()
 * @returns {string}
 */
const pjSizeChip = r => r.sz ? `<button class="zc" data-act="pjszt" data-i="${r.i}" aria-label="${esc(T('Changer la taille de cette zone'))}">${r.sz === 's' ? T('petite') : T('grande')}</button>` : '';

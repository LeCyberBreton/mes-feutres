/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Markup of the editor: preview, hex field, tabs, sliders.
 */

/**
 * The number shown on the big preview dot of the editor.
 * @param {Layer} L - the sheet (layer) the function works on
 * @returns {string}
 */
const edNum = L => L.kind === 'find' ? '' : L.kind === 'qc' ? (((M.smap[L.props.sid] || { list: [] }).list)[L.props.idx] || '') : L.props.num;

/** Index of each slider (h, s, l) in an [h, s, l] array. */
const HK = { h: 0, s: 1, l: 2 };

/**
 * Markup of the editor: preview, hex field, tabs, palette, sliders and photo panel.
 * @param {Layer} L - the sheet (layer) the function works on
 * @param {string} [mid] - markup placed under the preview
 * @returns {string}
 */
function edHTML(L, mid) {
  const tab = L.props.tab, hint = L.kind === 'qc'
    ? T('Touche une couleur : elle est enregistrée et on passe au numéro suivant.')
    : L.kind === 'find' ? T('Touche une couleur, ajuste-la ou prends une photo : les feutres les plus proches s’affichent plus haut.')
    : T('Touche la couleur la plus proche, puis ajuste-la dans « Réglage fin ».');
  const slider = (k, label, max) => `<div class="sl"><div class="slh"><span>${label}</span><b data-r="val-${k}"></b></div>
    <div class="slr"><button class="stp" data-hold="${k}:-1" aria-label="${T('{0} : moins', label)}">${ic('minus')}</button>
    <input type="range" class="grad" min="0" max="${max}" step="1" data-in="sl" data-k="${k}" aria-label="${label}">
    <button class="stp" data-hold="${k}:1" aria-label="${T('{0} : plus', label)}">${ic('plus')}</button></div></div>`;
  return `${L.kind === 'find' ? '<div class="fstick">' : ''}<div class="edtop"><div class="edprev" data-r="edprev"></div>
      <div class="edinfo"><label class="hexin"><span>#</span><input type="text" data-in="hex" placeholder="RRGGBB" maxlength="7" autocomplete="off" autocapitalize="characters" spellcheck="false" aria-label="${T('Code couleur hexadécimal')}"></label>
      <div class="edname" data-r="edname"></div></div></div>${mid || ''}${L.kind === 'find' ? '</div>' : ''}
    <div class="tabs" role="tablist">${[['pal', T('Palette')], ['fine', T('Réglage fin')], ['photo', T('Photo')]].map(([k, l]) => `<button role="tab" class="tab${tab === k ? ' on' : ''}" data-act="ctab" data-t="${k}" aria-selected="${tab === k}">${l}</button>`).join('')}</div>
    <div class="tp" data-p="pal"${tab === 'pal' ? '' : ' hidden'}><div class="pal">${palHTML('', L.kind === 'qc' ? 'qpick' : 'cpal')}</div><p class="hint tight">${hint}</p></div>
    <div class="tp" data-p="fine"${tab === 'fine' ? '' : ' hidden'}>${slider('h', T('Teinte'), 359)}${slider('s', T('Intensité'), 100)}${slider('l', T('Luminosité'), 100)}
      <p class="hint tight">${T('Glisse le curseur, ou touche − / + (maintiens pour aller plus vite) pour ajuster d’un cran.')}</p></div>
    <div class="tp" data-p="photo"${tab === 'photo' ? '' : ' hidden'}><div class="ph" data-r="ph"></div></div>`;
}

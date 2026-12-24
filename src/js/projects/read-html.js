/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The card « Lecture des couleurs » of a project: source of the picture, white balance and what each choice means.
 */

/**
 * The name of each reading mode, in the order of PJ_MODE.
 * @returns {string[]}
 */
const pjModeNames = () => [T('Photo · balance des blancs automatique'), T('Photo · sans correction'), T('Photo · blanc choisi à la main'), T('Capture d’écran ou PDF · couleurs exactes')];

/**
 * A group of buttons (a segmented control) that sends data-v to a handler.
 * @param {string} act - data-act of the buttons
 * @param {number} cur - value of the button that is on
 * @param {Array<Array>} items - [value, label] of each button
 * @returns {string}
 */
const pjSeg = (act, cur, items) => `<div class="seg">${items.map(([v, l]) => `<button class="${cur === v ? 'on' : ''}" data-act="${act}" data-v="${v}" aria-pressed="${cur === v}">${l}</button>`).join('')}</div>`;

/**
 * The sentence that explains the current reading mode, with the colour it relies on when there is one.
 * @param {Object} p - the project
 * @param {Layer} L - the sheet of the project (L.props.wbPick: waiting for a tap on something white)
 * @returns {string}
 */
function pjReadNote(p, L) {
  const m = pjMode(p), chip = hex => `<i class="mini${ccs(hex)}"></i><b>#${esc(hex)}</b> `;
  if (L.props.wbPick) return `<p class="pj-rn on">${T('Touche une zone blanche de la photo.')}</p>`;
  if (m === PJ_MODE.AUTO) return `<p class="pj-rn">${PJ.det && PJ.det.paper ? chip(PJ.det.paper) : ''}${T('Le papier sert de blanc : la lampe et les ombres sont corrigées.')}</p>`;
  if (m === PJ_MODE.HAND) return `<p class="pj-rn">${isHex(p.w) ? chip(p.w) : ''}${T('Le blanc que tu as touché sert de référence.')} <button class="lnk" data-act="pjwhite">${T('Changer de blanc')}</button></p>`;
  if (m === PJ_MODE.NONE) return `<p class="pj-rn">${T('Couleurs telles que l’appareil les a vues, sans aucune correction.')}</p>`;
  return `<p class="pj-rn">${T('Les couleurs sont lues telles quelles : elles sont exactes.')}</p>`;
}

/**
 * The card « Lecture des couleurs »: a line that says how the colours were read and, when the photo is
 * still in memory, the controls to change it.
 * @param {Object} p - the project
 * @param {Layer} L - the sheet of the project (L.props.rdOpen: the controls are shown)
 * @returns {string}
 */
function pjReadHTML(p, L) {
  if (p.a) return paReadHTML(p, L);
  const m = pjMode(p), can = pjCanRead(p), open = can && !!L.props.rdOpen;
  const head = `<button class="pj-rh" data-act="pjrd"${can ? '' : ' disabled'}>${ic('sliders')}<span class="lbl">${T('Lecture des couleurs')}<small>${pjModeNames()[m]}</small></span>${can ? ic('caret') : ''}</button>`;
  if (!open) return `<div class="cardbox pj-read">${head}</div>`;
  const src = pjSeg('pjsrc', m === PJ_MODE.EXACT ? 1 : 0, [[0, T('Photo')], [1, T('Capture d’écran')]]);
  const wb = m === PJ_MODE.EXACT ? '' : `<span class="pj-rl">${T('Balance des blancs')}</span>${pjSeg('pjwb', L.props.wbPick ? PJ_MODE.HAND : m, [[PJ_MODE.AUTO, T('Auto')], [PJ_MODE.HAND, T('Manuelle')], [PJ_MODE.NONE, T('Aucune')]])}`;
  return `<div class="cardbox pj-read open">${head}<div class="pj-rb"><span class="pj-rl">${T('Source de l’image')}</span>${src}${wb}${pjReadNote(p, L)}</div></div>`;
}

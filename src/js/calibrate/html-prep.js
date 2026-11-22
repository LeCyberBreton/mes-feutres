/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Mesurer ma gamme » : the first screen (which markers, how to draw the patches, the photo button) and the screen shown while the photo is read.
 */

/**
 * The line under the field of numbers: how many markers, from which to which, what is not in the set, and what will be replaced.
 * @param {MarkerSet} set - the set
 * @param {{list: string[], unknown: string[]}} r - the numbers typed, from calParse()
 * @returns {string}
 */
function calHintHTML(set, r) {
  const l = r.list, mine = l.filter(n => isHex(S.c[set.id + ':' + n])).length;
  const parts = [l.length ? plural(l.length, T('feutre'), T('feutres')) + ' : ' + esc(l[0]) + (l.length > 1 ? ' → ' + esc(l[l.length - 1]) : '') : T('Aucun numéro valide : écris par exemple 1-12.')];
  if (r.unknown.length) parts.push(T('pas dans ce coffret : {0}', esc(r.unknown.slice(0, 4).join(', '))));
  return parts.join(' · ') + (mine ? '<br>' + T('{0} ont déjà une couleur à toi : la mesure la remplace (tu pourras annuler).', plural(mine, T('feutre'), T('feutres'))) : '');
}

/**
 * The first screen of « Mesurer ma gamme ».
 * @param {Layer} L - the sheet « calib »
 * @param {MarkerSet} set - the set
 * @returns {string}
 */
function calPrepHTML(L, set) {
  const r = calParse(set, L.props.text);
  return `<div class="cardbox cal-card"><h3>${T('Quels feutres ?')}</h3>
    <label class="field"><span>${T('Numéros à mesurer')}</span><input type="text" data-in="calnums" value="${esc(L.props.text)}" placeholder="${esc(calSpec(set.list.slice(0, CAL.first)))}" autocomplete="off" autocapitalize="characters" spellcheck="false" enterkeyhint="done"><small data-r="calhint">${calHintHTML(set, r)}</small></label></div>
  <div class="cardbox cal-card"><h3>${T('Comment faire')}</h3><ol class="cal-steps">
    <li>${T('Sur du papier blanc, colorie un petit aplat d’environ 1 × 3 cm avec chaque feutre, dans l’ordre des numéros, en colonne de haut en bas.')}</li>
    <li>${T('Laisse 1 cm entre deux aplats. Une seule couche, comme tu colories d’habitude.')}</li>
    <li>${T('Photographie la feuille d’en haut, bien droite, en pleine lumière, sans ombre ni reflet.')}</li>
    <li>${T('Je corrige la lumière avec le papier et je lis la couleur de l’encre. Tu vérifies avant d’enregistrer.')}</li></ol>
    <p class="hint tight">${T('Le blanc et les encres très pâles ne se mesurent pas sur du papier blanc.')}</p></div>
  <div class="cal-go"><button class="pillbtn main" data-act="calpick"${r.list.length ? '' : ' disabled'}>${ic('camera')}${T('Choisir la photo')}</button></div>`;
}

/**
 * The screen shown while the photo is read.
 * @returns {string}
 */
const calBusyHTML = () => `<div class="pj-busy"><i class="spin"></i></div><p class="hint tight cal-wait">${T('Je repère les aplats et je lis leur couleur.')}</p>`;

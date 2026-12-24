/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The legend of the dots shown in the guide.
 */

/**
 * The legend of the dots shown in the guide.
 * @returns {string}
 */
function legendHTML() {
  const dot = (c, n, extra, cls) => `<span class="dotb"><span class="dot${ccs(c)}${cls || ''}">${n}</span>${extra || ''}</span>`;
  const row = (d, txt) => `<div class="lg">${d}<p>${txt}</p></div>`;
  return '<div class="legend">' +
    row(dot('D4857A', '12'), T('Un feutre : la pastille a sa couleur et son numéro.')) +
    row(dot('6FA3D8', '27', '<i class="br">2</i>'), T('Le rond bleu indique combien d’exemplaires tu as <b>en réserve</b>.')) +
    row(dot('E5B04B', '41', '<i class="bo">×</i>', ' out'), T('Pastille pâle avec une croix : le feutre est <b>épuisé</b>.')) +
    row(dot('', '58', '', ' unk'), T('Pastille grise en pointillés : sa <b>couleur n’est pas encore définie</b>.')) +
    row(dot('8DBB6A', '63', `<i class="bb">${ic('bag')}</i>`), T('Petit sac : à <b>racheter plus tard</b>.')) + '</div>';
}

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The page of a page project: the page to colour (touched, it opens up close), in the tone chosen,
 * and one row of short buttons: PDF, SVG, legend (second page) and solution.
 */

/**
 * One short button with its icon; the full name is read aloud.
 * @param {string} act - action
 * @param {string} icon - icon name
 * @param {string} label - text shown
 * @param {string} name - full name, read aloud
 * @returns {string} HTML
 */
const paPjBtn = (act, icon, label, name) => `<button class="pillbtn" data-act="${act}" aria-label="${esc(name)}" title="${esc(name)}">${ic(icon)}${label}</button>`;

/**
 * The markup of the blank page in the project sheet, with the buttons that save it again.
 * @param {Object} p - the project
 * @param {?(Object|number)} pg - the page kept on the device (see paProjView)
 * @returns {string}
 */
function paProjHTML(p, pg) {
  const src = pg && pg.url ? pg.url : p.t; if (!src) return '';
  const pic = `<button class="pa-pv" data-act="pjimg" aria-label="${esc(T('Agrandir le coloriage'))}"><img class="pa-pg" src="${esc(src)}" alt="${esc(T('Coloriage à imprimer'))}">${ic('expand')}</button>`;
  const btns = pg && pg.url ? `<div class="pj-btns pa-pb">${paPjBtn('pjpdf', 'down', 'PDF', T('Enregistrer le PDF'))}${paPjBtn('pjsvg', 'image', 'SVG', T('Enregistrer le SVG'))}` +
    `${pg.leg ? paPjBtn('pjleg', 'list', T('Légende'), T('Enregistrer la légende (SVG)')) : ''}${pg.sol ? paPjBtn('pjsol', 'spark', T('Solution'), T('Voir la solution')) : ''}</div>`
    : pg === null ? `<p class="hint2">${T('Le coloriage complet est gardé seulement sur l’appareil qui l’a créé.')}</p>` : '';
  return `${paProjToneHTML(p, pg)}<div class="pa-pj">${pic}${btns}</div>`;
}

Object.assign(ACT, {
  /** Saves again the PDF of the page of the open project. */
  pjpdf(t, L) { const pg = L.props.pg; if (pg && pg.pdf) deliver(paFileName('pdf'), 'application/pdf', pg.pdf); },
  /** Saves again the SVG of the page of the open project. */
  pjsvg(t, L) { const pg = L.props.pg; if (pg && pg.svg) deliver(paFileName('svg'), 'image/svg+xml', pg.svg); },
  /** Saves the legend page (pages of more than 30 colours) of the open project as an SVG. */
  pjleg(t, L) { const pg = L.props.pg; if (pg && pg.leg) deliver(paFileName('svg').replace('.svg', LANG === 'en' ? '-legend.svg' : '-legende.svg'), 'image/svg+xml', pg.leg); },
  /** Opens the solution of the page of the open project, behind its two checks. */
  pjsol(t, L) { const pg = L.props.pg, p = pjGet(L.props.id); if (pg && pg.sol && p) paSolOpen(pg.sol, pjName(p), pg.svg, pg.leg); }
});

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The home screen « Que veux-tu faire ? »: the three choices, the project to go on with, then the other projects.
 */

/**
 * What a choice shows: icon, title, a few words, arrow.
 * @param {string} icon - name of the icon
 * @param {string} title - the choice
 * @param {string} text - a few words under the title
 * @returns {string}
 */
const pjChoice = (icon, title, text) => `<span class="pj-ci">${ic(icon)}</span><span class="pj-ct"><b>${title}</b><small>${text}</small></span><span class="chev">${ic('next')}</span>`;

/**
 * The three choices, always there: find the markers of a coloring page, turn a photo into a page, see the markers.
 * @returns {string}
 */
function pjChoicesHTML() {
  const sets = M.prods.reduce((n, P) => n + P.sets.length, 0);
  return `<section class="pj-ask"><h2>${T('Que veux-tu faire ?')}</h2>` +
    `<button class="pj-cl" data-act="pjfind">${pjChoice('camera', T('Trouver les feutres d’un coloriage'), T('Avec une photo de sa palette de couleurs'))}</button>` +
    `<button class="pj-cl" data-act="pa">${pjChoice('image', T('Transformer ma photo en coloriage'), T('Ma photo mystère'))}</button>` +
    `<button class="pj-cl" data-act="tab" data-k="col">${pjChoice('edit', T('Voir mes feutres'), plural(sets, T('coffret'), T('coffrets')))}</button></section>`;
}

/**
 * How far a project is: « 7 sur 18 coloriées » once a colour is ticked, otherwise the number of colours.
 * @param {Object} p - the project
 * @param {boolean} [wide] - room for the whole sentence; without it « 7 sur 18 », never cut under a small thumbnail
 * @returns {string}
 */
function pjFar(p, wide) {
  const all = pjList(p), done = all.filter(e => pjIsDone(p, e)).length;
  if (!done) return plural(all.length, T('couleur'), T('couleurs'));
  return wide ? T('{0} sur {1} coloriées', done, all.length) : T('{0} sur {1}', done, all.length);
}

/**
 * A project: its thumbnail (ticked once finished), its name, how far it is.
 * @param {Object} p - the project
 * @param {string} [cls] - « pj-go » for the wide card of the project to go on with
 * @returns {string}
 */
const pjCard = (p, cls) => `<button class="pj-card${cls ? ' ' + cls : ''}" data-act="pj" data-id="${esc(p.id)}"><span class="pj-th">${p.t ? `<img src="${esc(p.t)}" alt="">` : ic('image')}${p.st === 1 ? `<i class="pj-ok">${ic('check')}</i>` : ''}</span><span class="pj-ct"><b>${esc(pjName(p))}</b><small>${pjFar(p, !!cls)}</small></span>${cls ? `<span class="chev">${ic('next')}</span>` : ''}</button>`;

/**
 * The home screen: the choices, « Continuer » with the newest project that is not finished, then the others.
 * @returns {string}
 */
function projHomeHTML() {
  if (ui.hq.trim()) return '';
  const list = pjAll(), go = list.find(p => p.st !== 1), rest = list.filter(p => p !== go);
  return pjChoicesHTML() +
    (go ? `<section class="pj-next"><h3>${T('Continuer')}</h3>${pjCard(go, 'pj-go')}</section>` : '') +
    (rest.length ? `<section class="pj-strip"><h3>${T('Mes autres projets')}</h3><div class="pj-scroll">${rest.map(p => pjCard(p)).join('')}</div></section>` : '');
}

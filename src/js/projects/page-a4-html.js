/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Ma photo mystère » : what the sheet shows at each step (settings, calculation, result).
 */

/**
 * One line of settings: a label and a switch between choices.
 * @param {string} label - the setting
 * @param {string} seg - the switch (HTML)
 * @returns {string}
 */
const paRow = (label, seg) => `<div class="pa-row"><b>${label}</b>${seg}</div>`;

/**
 * The settings step: the photo first, then the two settings that matter most (fineness and number of
 * colours), the others folded under « Plus d'options » with a one-line summary; the floating button
 * chooses the photo, then computes the page.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
function paSetHTML(p) {
  const ready = !!p.img, pick = (cls, inner) => `<label class="${cls}">${inner}<input type="file" accept="image/*" data-in="pafile" hidden></label>`;
  const photo = ready ? `<div class="pa-ph"><img src="${esc(p.thumb || p.view)}" alt="${esc(T('La photo choisie'))}"><div class="pa-phb">${pick('pillbtn', ic('image') + T('Changer de photo'))}<button class="pillbtn" data-act="pawarp">${ic('expand')}${p.straight ? T('Redressée · modifier') : T('Redresser')}</button></div></div>`
    : pick('pa-ph0', `${ic('camera')}<b>${T('Choisir une photo')}</b><small>${T('Une photo nette, bien éclairée, prise bien en face.')}</small>`);
  return '<div class="pa-set">' + paPrevBackHTML(p) + photo +
    paRow(T('Finesse'), pjSeg('papre', p.preset, [['normal', T('Normal')], ['precise', T('Précis')], ['ultra', T('Ultra')], ['lead', T('Vitrail')], ['face', T('Visages')]])) +
    paRow('', `<small class="pa-tip">${paTip(p.preset)}</small>`) +
    paRow(T('Nombre de couleurs'), pjSeg('pacol', String(p.colors), PA_COLORS.map(n => [String(n), String(n)]))) +
    (p.colors > 30 ? paRow('', `<small class="pa-tip">${T('Au-delà de 30 couleurs, la légende passe sur une 2ᵉ page. Seules les couleurs utiles sont gardées : souvent moins que demandé.')}</small>`) : '') +
    (paDigitMm(p) < 2 ? paRow('', `<small class="pa-tip pa-loupe">${ic('search')}${T('Chiffres d’environ {0} mm : à colorier avec une loupe et un bon éclairage.', String(paDigitMm(p)).replace('.', LANG === 'en' ? '.' : ','))}</small>`) : '') +
    paMoreHTML(p) +
    `<p class="hint2">${T('Le calcul se fait sur ton téléphone : la photo ne quitte pas l’appareil.')}</p></div>`;
}

/**
 * What a stage of the calculation does, in a few words (the stages of mysStages, in order).
 * @param {number} n - the stage, from 1
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
const paStageName = (n, p) => ({
  ink: p.preset === 'face' ? T('Repérage des visages') : T('Repérage des traits'), smooth: T('Lissage de la photo'), palette: T('Choix des feutres'),
  assign: T('Coloriage des pixels'), mode: T('Nettoyage des taches'), merge: T('Regroupement des zones'),
  trace: T('Tracé des contours'), fit: T('Lissage des courbes'), draw: T('Mise en page'), svg: T('Écriture du fichier')
})[mysStages()[n - 1]] || '';

/**
 * The calculation step: the stage and what it does, a progress bar, what to do meanwhile and a cancel button.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
const paBusyHTML = p => `<div class="pa-busy"><p>${T('Calcul en cours · étape {0} sur {1}', p.n || 1, p.of || 9)}<br><small>${paStageName(p.n || 1, p)}</small></p><progress max="${p.of || 9}" value="${p.n || 1}"></progress><p class="hint2">${AWAKE.no ? T('Reste dans l’appli et touche l’écran de temps en temps : ton téléphone peut se mettre en veille.') : T('L’écran reste allumé. Reste dans l’appli jusqu’à la fin.')}</p></div><div class="pad"><button class="btn ghost" data-act="pacancel">${T('Interrompre le calcul')}</button></div>`;

/**
 * The result step: the tone, the page (touched, it opens enlarged), its figures and the solution; the
 * floating button saves.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
function paDoneHTML(p) {
  const s = p.res.stats, stats = `${plural(s.colors, T('couleur'), T('couleurs'))} · ${plural(s.zones, T('zone'), T('zones'))}${p.res.leg ? ' · ' + T('légende en page 2') : ''}`, f = s.faces;
  return `${paToneHTML(p.tone, 'patone')}${paWhiteHTML(p.res.svg, p.noWhite, 'pawn')}<div class="pa-done"><div class="pa-pgw"><button class="pa-pv" data-act="pazoom" aria-label="${esc(T('Agrandir le coloriage'))}"><img class="pa-pg" src="${esc(p.url)}" alt="${T('Ma photo mystère')}">${ic('expand')}</button>${paHatchHTML(p)}</div>
    <div class="pa-meta"><small>${stats}${f ? '<br>' + (f[0] ? plural(f[0], T('visage'), T('visages')) + (f[1] < 35 ? ' · ' + T('petits sur la page : recadre avec « Redresser » pour plus de détails') : '') : T('Aucun visage repéré : photo traitée d’un seul tenant')) : ''}</small><span class="pa-mb">${paFilmHTML(p)}<button class="pillbtn" data-act="pasol">${ic('spark')}${T('Solution')}</button></span></div>
    ${paPrevHTML(p)}${paSizeDoneHTML(p)}</div>`;
}

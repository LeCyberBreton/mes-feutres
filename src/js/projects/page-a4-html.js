/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : what the sheet shows at each step (settings, calculation, result).
 */

/**
 * One line of settings: a label and a switch between choices.
 * @param {string} label - the setting
 * @param {string} seg - the switch (HTML)
 * @returns {string}
 */
const paRow = (label, seg) => `<div class="pa-row"><b>${label}</b>${seg}</div>`;

/**
 * The settings step: ranges, orientation, fineness, number of colours, stock, photo, start.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
function paSetHTML(p) {
  const on = p.stock ? 'true' : 'false', ready = !!p.img;
  return '<div class="pa-set">' +
    paGammesHTML(p) +
    paRow(T('Orientation'), pjSeg('paori', p.orient, [['auto', T('Auto')], ['port', T('Portrait')], ['land', T('Paysage')]])) +
    paRow(T('Finesse'), pjSeg('papre', p.preset, [['normal', T('Normal')], ['fine', T('Fin')], ['precise', T('Précis')], ['ultra', T('Ultra')], ['lead', T('Vitrail')]])) +
    paRow('', `<small class="pa-tip">${paTip(p.preset)}</small>`) +
    paRow(T('Nombre de couleurs'), pjSeg('pacol', String(p.colors), PA_COLORS.map(n => [String(n), String(n)]))) +
    (p.colors > 30 ? paRow('', `<small class="pa-tip">${T('Au-delà de 30 couleurs, la légende passe sur une 2ᵉ page. Seules les couleurs utiles sont gardées : souvent moins que demandé.')}</small>`) : '') +
    paRow(T('Coloriage mystère (cellules en mm)'), pjSeg('pacell', String(p.cell || 0), [['0', T('Non')]].concat(PA_CELLS.map(n => [String(n), String(n)])))) +
    (p.cell ? paRow('', `<small class="pa-tip">${T('Chaque zone est découpée en cellules de cette taille : le dessin ne se devine qu’une fois colorié.')}</small>`) : '') +
    (paDigitMm(p) < 2 ? paRow('', `<small class="pa-tip pa-loupe">${ic('search')}${T('Chiffres d’environ {0} mm : à colorier avec une loupe et un bon éclairage.', String(paDigitMm(p)).replace('.', LANG === 'en' ? '.' : ','))}</small>`) : '') +
    `<div class="cardbox"><div class="rowx"><span class="lbl">${T('Seulement mes feutres en réserve')}<small>${T('Sinon, les feutres épuisés peuvent aussi servir')}</small></span>
      <button class="sw" role="switch" aria-checked="${on}" aria-label="${T('Seulement mes feutres en réserve')}" data-act="pastock"></button></div></div>` +
    `<div class="pad"><label class="btn ghost">${ready ? T('Changer de photo') : T('Choisir une photo')}<input type="file" accept="image/*" data-in="pafile" hidden></label></div>` +
    (ready ? `<div class="pad"><button class="btn ghost" data-act="pawarp">${p.straight ? T('Photo redressée · modifier') : T('Redresser la photo')}</button></div>` : '') +
    `<div class="pad"><button class="btn" data-act="pastart"${ready ? '' : ' disabled'}>${T('Calculer la page')}</button></div>` +
    `<p class="hint2">${T('Le calcul se fait sur ton téléphone : la photo ne quitte pas l’appareil.')}</p></div>`;
}

/**
 * What a stage of the calculation does, in a few words (the stages of mysStages, in order).
 * @param {number} n - the stage, from 1
 * @returns {string}
 */
const paStageName = n => ({
  ink: T('Repérage des traits'), smooth: T('Lissage de la photo'), palette: T('Choix des feutres'),
  assign: T('Coloriage des pixels'), mode: T('Nettoyage des taches'), merge: T('Regroupement des zones'),
  trace: T('Tracé des contours'), fit: T('Lissage des courbes'), draw: T('Mise en page'), svg: T('Écriture du fichier')
})[mysStages()[n - 1]] || '';

/**
 * The calculation step: the stage and what it does, a progress bar and a cancel button.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
const paBusyHTML = p => `<div class="pa-busy"><p>${T('Calcul en cours · étape {0} sur {1}', p.n || 1, p.of || 9)}<br><small>${paStageName(p.n || 1)}</small></p><progress max="${p.of || 9}" value="${p.n || 1}"></progress></div><div class="pad"><button class="btn ghost" data-act="pacancel">${T('Interrompre le calcul')}</button></div>`;

/**
 * The result step: the page, what it contains and the actions.
 * @param {Object} p - the props of the sheet
 * @returns {string}
 */
function paDoneHTML(p) {
  const s = p.res.stats;
  return `<div class="pad"><button class="btn" data-act="paproj"${p.saved ? ' disabled' : ''}>${p.saved ? T('Projet créé') : T('Créer un projet')}</button></div>
    ${paToneHTML(p.tone, 'patone')}<div class="pa-done"><img class="pa-pg" src="${esc(p.url)}" alt="${T('Page A4 à colorier')}">
    <p class="hint2">${plural(s.colors, T('couleur'), T('couleurs'))} · ${plural(s.zones, T('zone'), T('zones'))}${p.res.leg ? ' · ' + T('légende en page 2') : ''}</p></div>
    <div class="pad"><button class="btn ghost" data-act="papdf">${T('Enregistrer le PDF')}</button></div>
    <div class="pad"><button class="btn ghost" data-act="pasvg">${T('Enregistrer le SVG')}</button></div>
    ${p.res.leg ? `<div class="pad"><button class="btn ghost" data-act="pasvgleg">${T('Enregistrer la légende (SVG)')}</button></div>` : ''}
    <div class="pad"><button class="btn ghost" data-act="pasol">${ic('spark')}${T('Voir la solution')}</button></div>
    ${paSizeDoneHTML(p)}
    ${paCartHTML(p)}
    <div class="pad"><button class="btn ghost" data-act="paagain">${T('Autres réglages')}</button></div>`;
}

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The tour on the ranges of a project: combine them, choose by size, glitter, and the type of a set.
 */

/**
 * The card of a project that holds a given control.
 * @param {string} sel - selector of a control of the card
 * @returns {?Element} the card (class cardbox) around the control
 */
const tourCard = sel => { const e = tourQ(sel, tourTop()); return e ? e.closest('.cardbox') : null; };

/**
 * The steps of the tour « Gammes, tailles et pailleté ». They need a project: without one, the first step says
 * so and the others, whose controls are not there, are passed.
 * @returns {Array<Object>}
 */
function tourStepsRanges() {
  const A = [];
  A.push({ scene: 'proj', ok: T('Commencer'),
    title: T('Plusieurs gammes sur un coloriage'),
    text: pjAll().length ? T('Un projet peut proposer des feutres de plusieurs gammes à la fois. Cette visite en ouvre un.') : T('Un projet peut proposer des feutres de plusieurs gammes à la fois. Tu n’as pas encore de projet : scanne la palette d’un coloriage, puis relance cette visite.') });
  A.push({ scene: 'proj', el: () => tourCard('[data-act="pjgam"], [data-act="pjtouch"]'),
    title: T('Gammes à combiner'),
    text: T('Une carte par projet : coche acryliques, gel pens, alcool. Les propositions viennent de toutes les gammes cochées, une au moins reste cochée. Tes choix sont repris au projet suivant.') });
  A.push({ scene: 'proj', el: () => tourQ('[data-act="pjtouch"]', tourTop()) && tourQ('[data-act="pjtouch"]', tourTop()).closest('.rowx'),
    title: T('Pailleté en touches'),
    text: T('Un pailleté n’est jamais proposé tout seul. Avec cette option, le bouton ⇄ d’une ligne propose aussi des pailletés proches : tu choisis où en mettre, et ton choix est gardé.') });
  A.push({ scene: 'proj', el: () => tourCard('[data-act="pjrp"]') || tourCard('[data-act="pjgam"], [data-act="pjtouch"]'),
    title: T('Par couleur ou par taille'),
    text: T('Dès que deux gammes sont cochées, une carte propose de choisir Par couleur (le feutre le plus proche de chaque couleur) ou Par taille (une gamme pour les petites zones, une autre pour les grandes). Ajoute la photo du coloriage en entier pour mesurer la taille des zones de chaque couleur.') });
  A.push({ scene: 'proj', el: () => tourQ('.pjr .zc', tourTop()),
    title: T('Petite ou grande zone'),
    text: T('Chaque couleur mesurée porte sa taille. Touche-la pour la changer : ton choix passe avant le seuil.') });
  A.push({ scene: 'editset', el: () => tourQ('select[data-f="stype"]', tourTop()), ok: T('Terminer'),
    title: T('Le type d’un coffret'),
    text: T('Standard, pailleté, métallisé, fluo, pastel, ou un type à toi : c’est ce qui sépare un coffret pailleté des autres feutres de la même gamme. « Ajouter un type » crée le tien.') });
  return A;
}

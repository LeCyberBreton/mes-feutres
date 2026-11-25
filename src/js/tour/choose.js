/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The choice of a tour: the discovery of the app, and one tour on each theme.
 */

/**
 * Opens the menu of tours: the discovery (a minute), then the A4 page, the ranges of a project, the suppliers.
 */
function tourChoose() {
  openMenu([
    { t: T('Découverte de l’appli'), s: T('Une minute pour tout voir'), i: 'compass', fn: () => tourStart(false) },
    { t: T('Page A4 à colorier'), s: T('Réglages, mystère, taille des zones, solution'), i: 'palette', fn: () => tourStart(false, 'a4') },
    { t: T('Gammes, tailles et pailleté'), s: T('Combiner des feutres dans un projet'), i: 'swap', fn: () => tourStart(false, 'ranges') },
    { t: T('Fournisseurs et prix'), s: T('Où acheter, à quel prix, avec quel lien'), i: 'bag', fn: () => tourStart(false, 'shop') }
  ], T('Visites guidées'));
}

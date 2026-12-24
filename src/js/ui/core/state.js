/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Screen state: the search text, the open layers and the layer counter.
 */

/** Screen state: ui.hq is the text typed in the home search, ui.tab the section that is shown: « pro » (Accueil, when the app opens) or « col » (Feutres). */
const ui = { hq: '', tab: 'pro' };

/** The open sheets, bottom to top. */
const layers = [];

/** Counter that numbers the layers. */
let lid = 0;

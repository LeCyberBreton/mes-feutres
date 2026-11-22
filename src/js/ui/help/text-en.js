/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in English: the three parts put together.
 */

/**
 * The sections of the guide, in English.
 * @param {boolean} local - true when the data stays on this device
 * @returns {Array<Array>} [icon, title, html, open?]
 */
const helpSectionsEN = local => [].concat(helpStartEN(local), helpToolsEN(), helpMoreEN(local));

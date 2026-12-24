/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in English: the three parts put together.
 */

/**
 * The sections of the guide, in English.
 * @returns {Array<Array>} [icon, title, html, open?]
 */
const helpSectionsEN = () => [].concat(helpStartEN(), helpToolsEN(), helpMoreEN());

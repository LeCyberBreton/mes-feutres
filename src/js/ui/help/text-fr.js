/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The user guide in French: the three parts put together.
 */

/**
 * The sections of the guide, in French.
 * @param {boolean} local - true when the data stays on this device
 * @returns {Array<Array>} [icon, title, html, open?]
 */
const helpSectionsFR = local => [].concat(helpStartFR(local), helpToolsFR(), helpMoreFR(local));

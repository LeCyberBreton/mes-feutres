/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file ic(name) returns the <svg> markup of an icon.
 */

/**
 * Markup of an inline SVG icon drawn in the current text colour.
 * @param {string} n - icon name (a key of ICON)
 * @param {string} [cls] - extra CSS class
 * @returns {string}
 */
const ic = (n, cls) => `<svg class="ic${cls ? ' ' + cls : ''}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ''}</svg>`;

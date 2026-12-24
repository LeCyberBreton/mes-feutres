/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The header shared by the sheets: grab bar, title, subtitle and the close button.
 */

/**
 * The close button of a sheet; an object that renders itself at each use so a language change is
 * picked up.
 */
const closeBtn = { toString: () => `<button class="ibtn s" data-act="close" aria-label="${T('Fermer')}">${ic('x')}</button>` };   /* evaluated at each use, so a language change is picked up */

/**
 * Header of a sheet: grab bar, title, optional subtitle region and the close button.
 * @param {string} title - title (HTML)
 * @param {?string} sub - subtitle (HTML), null for none
 * @param {string} [extra] - buttons placed before the close button
 * @returns {string}
 */
const head = (title, sub, extra) => `<div class="grab"></div><div class="sh-head"><div class="sh-title"><div class="tt"><h2>${title}</h2>${sub != null ? `<p data-r="sub">${sub}</p>` : ''}</div>${extra || ''}${closeBtn}</div></div>`;

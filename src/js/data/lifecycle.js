/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Saves before the page is hidden or closed.
 */

/** Saves when the page is closed or goes away. */
function onPageHide() { flush(); }
window.addEventListener('pagehide', onPageHide);

/** Saves when the tab goes to the background. */
function onVisibilityChange() { if (document.hidden) flush(); }
document.addEventListener('visibilitychange', onVisibilityChange);

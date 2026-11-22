/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file HTML escaping, used by every template string that inserts a text.
 */

/**
 * Escapes a value for HTML text or attributes; null and undefined give an empty string.
 * @param {*} s - the value
 * @returns {string}
 */
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

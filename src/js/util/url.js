/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Web address helper: the host name shown on a shop link.
 */

/**
 * Host name of a web address without "www.", or the text itself when it is not an address.
 * @param {string} u - web address
 * @returns {string}
 */
const hostOf = u => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch (e) { return u; } };

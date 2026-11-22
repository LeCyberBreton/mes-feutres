/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file flag(): reads the flags kept for this device only (« welcome seen », « tour seen »).
 */

/**
 * Reads a flag kept for this device in S.f ("w": welcome seen, "t": tour seen).
 * @param {string} k - flag name
 * @returns {boolean}
 */
const flag = k => !!(S.f && S.f[k]);

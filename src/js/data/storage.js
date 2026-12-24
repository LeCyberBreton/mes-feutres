/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Safe wrappers around localStorage (it can throw in private mode) and the backup date mark.
 */

/**
 * localStorage.getItem that never throws (private mode, blocked storage).
 * @param {string} k - key
 * @returns {?string}
 */
const lsGet = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };

/**
 * localStorage.setItem that never throws.
 * @param {string} k - key
 * @param {string} v - value
 */
const lsSet = (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } };

/** Remembers that a backup was just made (hides the reminder). */
const markBackup = () => lsSet('feutres-bk', String(Date.now()));

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Plain-object helpers: deep clone, type test and the guard against hostile property names.
 */

/**
 * Deep copy of a JSON-compatible value.
 * @param {*} o - the value
 * @returns {*}
 */
const clone = o => JSON.parse(JSON.stringify(o));

/**
 * True for a plain object (not null, not an array).
 * @param {*} v - the value
 * @returns {boolean}
 */
const isObj = v => v !== null && typeof v === 'object' && !Array.isArray(v);

/**
 * True for property names that would reach the object prototype if a hostile backup used them: never
 * followed, never copied.
 * @param {string} k - property name
 * @returns {boolean}
 */
const unsafeKey = k => k === '__proto__' || k === 'constructor' || k === 'prototype';

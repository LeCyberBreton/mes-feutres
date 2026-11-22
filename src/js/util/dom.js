/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file DOM lookup shortcuts: $ (one element) and $$ (all elements, as an array).
 */

/**
 * First element matching a CSS selector.
 * @param {string} s - CSS selector
 * @param {ParentNode} [r=document] - where to search
 * @returns {?Element}
 */
const $ = (s, r) => (r || document).querySelector(s);

/**
 * All the elements matching a CSS selector, as a real array.
 * @param {string} s - CSS selector
 * @param {ParentNode} [r=document] - where to search
 * @returns {Element[]}
 */
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));

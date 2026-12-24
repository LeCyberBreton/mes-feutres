/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file What is stored for the shopping list: quantities, prices, links and the currency.
 */

/**
 * Quantity to buy of a marker: 1 to 99, default 1.
 * @param {string} key - "setId:number"
 * @returns {number}
 */
const kq = key => { const v = (S.k && S.k.q ? S.k.q[key] : 0) | 0; return v > 1 ? Math.min(99, v) : 1; };

/**
 * The price and link record of a set (S.k.g), or an empty object.
 * @param {string} sid - set id
 * @returns {Object}
 */
const kg = sid => (S.k && S.k.g && isObj(S.k.g[sid])) ? S.k.g[sid] : {};

/**
 * Price of one marker of a set; 0 when none.
 * @param {string} sid - set id
 * @returns {number}
 */
const kPrice = sid => { const v = +kg(sid).pr; return v > 0 ? v : 0; };

/**
 * Shop link of a set (http or https only), or "".
 * @param {string} sid - set id
 * @returns {string}
 */
const kLink = sid => { const l = kg(sid).ln; return typeof l === 'string' && /^https?:\/\//i.test(l) ? l : ''; };

/**
 * Currency symbol shared by the whole list (€ or $ by default).
 * @returns {string}
 */
const kCur = () => (S.k && typeof S.k.cu === 'string' ? S.k.cu.replace(/[<>&"'`\\]/g, '').trim().slice(0, 4) : '') || (LANG === 'en' ? '$' : '€');

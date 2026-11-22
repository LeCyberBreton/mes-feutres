/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Shape of a layer (sheet) and of a menu item.
 */

/**
 * A sheet on the layer stack.
 * @typedef {Object} Layer
 * @property {number} id
 * @property {string} kind - a key of KINDS
 * @property {Object} props - properties of this kind (sid, num, hex, filters…)
 * @property {HTMLElement} el - the dimmed background (class scrim)
 * @property {HTMLElement} sheet - the sheet itself
 */

/**
 * An entry of a menu sheet.
 * @typedef {Object} MenuItem
 * @property {string} t - text
 * @property {string} [s] - small text under it
 * @property {string} [k] - colour kind (res, out, buy, fav, find)
 * @property {string} [i] - icon name
 * @property {string} [c] - colour of a dot shown instead of the icon, "RRGGBB"
 * @property {boolean} [dg] - dangerous action (red)
 * @property {Function} fn - what to do
 */

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Region rendering: find the layer of an element and rewrite a [data-r] region only when its HTML changed.
 */

/**
 * The layer (sheet) an element belongs to, or null.
 * @param {Element} el - the element
 * @returns {?Layer}
 */
const layerOf = el => { const s = el.closest('.scrim'); return s ? layers.find(l => l.el === s) || null : null; };

/**
 * Sets the HTML of an element only when it changed, so untouched regions keep their focus and
 * scroll.
 * @param {Element} el - the element
 * @param {string} html - HTML markup
 */
function setHTML(el, html) { if (el && el.__h !== html) { el.innerHTML = html; el.__h = html; } }

/**
 * setHTML() on the region [data-r="name"] inside a root.
 * @param {ParentNode} root - element that contains the region
 * @param {string} name - region name
 * @param {string} html - HTML markup
 */
function setR(root, name, html) { setHTML($('[data-r="' + name + '"]', root), html); }

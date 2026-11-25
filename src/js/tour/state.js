/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The tour state and its small helpers.
 */

/** The tour state: steps, DOM nodes, timers and token of the current step. */
const TOUR = { on: false, i: 0, steps: [], root: null, card: null, hole: null, timers: [], tok: 0, y: 0, back: null, auto: false, pid: '', hv: false, theme: 'main' };

/**
 * Plans a function for later; the tour cancels them all when it stops.
 * @param {Function} fn - what to run
 * @param {number} ms - milliseconds
 */
const tourLater = (fn, ms) => { TOUR.timers.push(setTimeout(fn, ms)); };

/**
 * Looks an element up inside the tour's world (document by default).
 * @param {string} sel - CSS selector
 * @param {ParentNode} [root=document] - 
 * @returns {?Element}
 */
const tourQ = (sel, root) => $(sel, root || document);

/**
 * The element of the top sheet, or the document.
 * @returns {ParentNode}
 */
const tourTop = () => (layers.length ? layers[layers.length - 1].el : document);

/**
 * True when the tour was already seen on this device.
 * @returns {boolean}
 */
const tourSeen = () => flag('t');

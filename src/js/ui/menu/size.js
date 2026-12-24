/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Display of the texts and buttons: Normal or Grand, kept on this device.
 */

/** localStorage key of the display. */
const SIZE_KEY = 'feutres-size';

/**
 * The chosen display (Normal until the person chooses).
 * @returns {string} "normal" or "big"
 */
const getSize = () => (lsGet(SIZE_KEY) === 'big' ? 'big' : 'normal');

/** Applies the chosen display to the page (data-size). */
function applySize() { document.documentElement.setAttribute('data-size', getSize()); }

/**
 * Saves and applies a display.
 * @param {string} z - "normal" or "big"
 */
function setSize(z) { lsSet(SIZE_KEY, z === 'big' ? 'big' : 'normal'); applySize(); }

/**
 * Name of a display.
 * @param {string} z - "normal" or "big"
 * @returns {string}
 */
const sizeLabel = z => (z === 'big' ? T('Grand') : T('Normal'));

/** Opens the choice of the display. */
function openSizeMenu() {
  const now = getSize(), item = (z, s) => ({ t: sizeLabel(z), s, i: now === z ? 'check' : 'blank', fn: () => setSize(z) });
  openMenu([item('normal', T('Cinq pastilles par ligne')), item('big', T('Textes et boutons plus grands, quatre pastilles par ligne'))], T('Affichage'));
}

/**
 * The two displays as a pair of buttons (first step of the guided tour).
 * @returns {string}
 */
const sizeSegHTML = () => ['normal', 'big'].map(z => `<button type="button" data-t="${z}" aria-pressed="${getSize() === z}"${getSize() === z ? ' class="on"' : ''}>${sizeLabel(z)}</button>`).join('');

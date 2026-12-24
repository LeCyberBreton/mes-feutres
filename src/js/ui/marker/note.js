/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The note box of a marker card.
 */

/**
 * The note box of a marker card. It has a region of its own, built once per marker, so a refresh
 * never interrupts typing.
 * @param {Marker} m - the marker (see mInfo)
 * @returns {string}
 */
const noteHTML = m => `<div class="notebox"><label for="mk-note">${T('Note')}</label><textarea id="mk-note" data-in="note" data-key="${esc(m.key)}" rows="3" maxlength="${NOTE_MAX}" placeholder="${esc(T('Ex. : parfait pour les ciels, à racheter chez…'))}">${esc(m.note)}</textarea></div>`;

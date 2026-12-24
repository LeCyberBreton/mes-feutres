/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Favourites and notes (S.m) and the note being typed.
 */

/** Longest note kept, in characters. */
const NOTE_MAX = 500;

/**
 * A note limited to NOTE_MAX characters ("" for anything that is not text).
 * @param {*} v - the value
 * @returns {string}
 */
const mkNote = v => (typeof v === 'string' ? v.slice(0, NOTE_MAX) : '');

/**
 * Sets or clears the favourite star of a marker.
 * @param {string} key - "setId:number"
 * @param {boolean} on - the new state
 * @param {string} [msg] - message (none: no undo)
 */
function setFav(key, on, msg) { const p = { m: { [key]: { f: on ? 1 : 0 } } }; if (msg) changeU(p, msg); else change(p); }

/** The note being typed: marker key, text and save timer. */
const NOTE = { key: '', text: '', timer: 0 };

/**
 * Saves a note (trimmed) when it differs from the stored one.
 * @param {string} key - "setId:number"
 * @param {string} text - the note
 */
function noteSave(key, text) {
  text = mkNote(text).trim();
  if (text === mkNote(S.m && S.m[key] ? S.m[key].n : '')) return;
  change({ m: { [key]: { n: text } } });
}

/** Saves the note being typed at once (field left, card closed) and writes to storage. */
function noteFlush() {
  if (!NOTE.timer) return;
  clearTimeout(NOTE.timer); NOTE.timer = 0;
  noteSave(NOTE.key, NOTE.text);
  flush();
}

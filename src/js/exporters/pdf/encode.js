/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file PDF text encoding: Helvetica widths, Windows-1252 code points and string escaping.
 */

/*
 * Widths taken from the Helvetica metrics of the Adobe Core 14 AFM files:
 * Copyright (c) 1985, 1987, 1989, 1990, 1991, 1992, 1993, 1997 Adobe Systems Incorporated. All Rights Reserved.
 * Used under the Adobe Postscript AFM License (APAFML). Modified: only the character widths were kept. See THIRD-PARTY.md.
 */
/** Helvetica character widths (1/1000 em) from the space character on. */
const PDF_W = [278, 278, 355, 556, 556, 889, 667, 191, 333, 333, 389, 584, 278, 333, 278, 278, 556, 556, 556, 556, 556, 556, 556, 556, 556, 556, 278, 278, 584, 584, 584, 556, 1015, 667, 667, 722, 722, 667, 611, 778, 722, 278, 500, 667, 556, 833, 722, 778, 667, 778, 722, 667, 611, 722, 667, 944, 667, 667, 611, 278, 278, 278, 469, 556, 333, 556, 556, 500, 556, 556, 278, 556, 556, 222, 222, 500, 222, 833, 556, 556, 556, 556, 333, 500, 278, 556, 500, 722, 500, 500, 500, 334, 260, 334, 584];

/** Windows-1252 code points of the characters outside Latin-1. */
const PDF_CP = { '€': 128, '‚': 130, 'ƒ': 131, '„': 132, '…': 133, '†': 134, '‡': 135, 'ˆ': 136, '‰': 137, 'Š': 138, '‹': 139, 'Œ': 140, 'Ž': 142, '‘': 145, '’': 146, '“': 147, '”': 148, '•': 149, '–': 150, '—': 151, '˜': 152, '™': 153, 'š': 154, '›': 155, 'œ': 156, 'ž': 158, 'Ÿ': 159 };

/**
 * Windows-1252 code of a character; anything without one becomes "?".
 * @param {string} ch - one character
 * @returns {number}
 */
function pdfCode(ch) {
  const c = ch.charCodeAt(0);
  if ((c >= 32 && c < 127) || (c >= 160 && c < 256)) return c;
  return PDF_CP[ch] || (c === 9 || c === 10 || c === 13 ? 32 : 63);     /* anything else becomes "?" */
}

/**
 * Splits a text into characters (Unicode NFC).
 * @param {*} s - the text
 * @returns {string[]}
 */
const pdfChars = s => Array.from(String(s == null ? '' : s).normalize('NFC'));

/**
 * A text escaped for a PDF string literal.
 * @param {*} s - the text
 * @returns {string}
 */
const pdfStr = s => pdfChars(s).map(ch => { const c = pdfCode(ch); return c === 40 || c === 41 || c === 92 ? '\\' + String.fromCharCode(c) : c < 127 ? String.fromCharCode(c) : '\\' + c.toString(8).padStart(3, '0'); }).join('');

/**
 * Width of a text in points, in Helvetica.
 * @param {*} s - the text
 * @param {number} size - font size in points
 * @returns {number}
 */
const pdfWidth = (s, size) => pdfChars(s).reduce((w, ch) => { const c = pdfCode(ch); return w + (c >= 32 && c < 127 ? PDF_W[c - 32] : 556); }, 0) * size / 1000;

/**
 * Shortens a text with "..." until it fits a width.
 * @param {*} s - the text
 * @param {number} size - font size in points
 * @param {number} maxW - width in points
 * @returns {string}
 */
function pdfFit(s, size, maxW) {
  let a = pdfChars(s);
  if (pdfWidth(a.join(''), size) <= maxW) return a.join('');
  while (a.length > 1 && pdfWidth(a.join('') + '...', size) > maxW) a.pop();
  return a.join('') + '...';
}

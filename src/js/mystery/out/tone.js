/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Tone of the lines: the colour of the frame, the outlines and the digits of a page, changed
 * afterwards in its SVG and its PDF without drawing the page again (the legend stays black).
 */

/**
 * The start of the outline group of a page SVG: its class, then the stroke colour that changes.
 * @returns {string}
 */
function mysToneG() {
  return '<g class="mys-ink" fill="none" stroke="';
}

/**
 * A colour as "#rrggbb" (lower case), or "" when it is not one.
 * @param {string} hex colour, with or without "#"
 * @returns {string}
 */
function mysToneHex(hex) {
  const h = String(hex || '').replace(/^#/, '').toLowerCase();
  return /^[0-9a-f]{6}$/.test(h) ? '#' + h : '';
}

/**
 * The PDF stroke colour operator of a colour, always 20 bytes ("0.722 0.627 0.494 RG"), so that
 * changing the tone of a PDF never moves a byte (its offsets and lengths stay right).
 * @param {string} hex "#rrggbb"
 * @returns {string}
 */
function mysToneRG(hex) {
  const n = parseInt((mysToneHex(hex) || '#000000').slice(1), 16);
  return [16, 8, 0].map((s) => (((n >> s) & 255) / 255).toFixed(3)).join(' ') + ' RG';
}

/**
 * The SVG of a page with its lines and digits in another colour.
 * @param {string} svg page SVG written by mysSvg (or its solution)
 * @param {string} hex "#rrggbb"
 * @returns {string} the SVG, unchanged when the colour is not valid
 */
function mysToneSvg(svg, hex) {
  const h = mysToneHex(hex), s = String(svg || ''), g = mysToneG();
  if (!h) return s;
  return s.split(g).map((part, i) => (i ? part.replace(/^[^"]*/, h) : part)).join(g);
}

/**
 * The colour of the lines of a page SVG.
 * @param {string} svg page SVG
 * @returns {string} "#rrggbb", "" without an outline group of this kind (pages before 2.35)
 */
function mysToneOf(svg) {
  const s = String(svg || ''), at = s.indexOf(mysToneG());
  if (at < 0) return '';
  const v = s.slice(at + mysToneG().length).split('"')[0];
  return v === '#000' ? '#000000' : mysToneHex(v);
}

/**
 * True when the PDF bytes at i hold a tone operator ("d.ddd d.ddd d.ddd RG").
 * @param {Uint8Array} b PDF bytes
 * @param {number} i index of its first byte
 * @returns {boolean}
 */
function mysToneAt(b, i) {
  for (let k = 0; k < 20; k++) {
    const c = b[i + k], want = 'd.ddd d.ddd d.ddd RG'[k];
    if (want === 'd' ? !(c >= 48 && c <= 57) : c !== want.charCodeAt(0)) return false;
  }
  return true;
}

/**
 * The PDF of a page with its lines and digits in another colour (a copy, same length).
 * @param {Uint8Array} pdf PDF written by mysPdf
 * @param {string} hex "#rrggbb"
 * @returns {Uint8Array} the copy, or the same bytes when nothing can change (old page, bad colour)
 */
function mysTonePdf(pdf, hex) {
  if (!pdf || !mysToneHex(hex)) return pdf;
  const out = new Uint8Array(pdf), op = mysToneRG(hex);
  let n = 0;
  for (let i = 0; i + 20 <= out.length; i++) {
    if (out[i + 18] !== 82 || !mysToneAt(out, i)) continue;
    for (let k = 0; k < 20; k++) out[i + k] = op.charCodeAt(k);
    n++; i += 19;
  }
  return n ? out : pdf;
}

/**
 * True when the tone of this PDF can be changed (written by 2.35 or later).
 * @param {Uint8Array} pdf PDF bytes
 * @returns {boolean}
 */
function mysToneCan(pdf) { return !!pdf && mysTonePdf(pdf, '#010203') !== pdf; }

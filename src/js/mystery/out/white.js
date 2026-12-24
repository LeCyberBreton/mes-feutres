/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Numbers of the zones left white (paper or white marker): kept apart in the SVG and the PDF
 * so that they can be hidden and shown again without drawing the page again.
 */

/**
 * True for a palette entry that colours nothing visible: the paper, or a marker that is white.
 * @param {?{lab: number[], paper: (boolean|undefined)}} c palette entry
 * @returns {boolean}
 */
function mysIsWhite(c) {
  return !!c && (!!c.paper || (!!c.lab && c.lab[0] >= 96 && Math.hypot(c.lab[1], c.lab[2]) <= 5));
}

/**
 * The SVG of a page with the numbers of the white zones hidden or shown.
 * @param {string} svg page SVG
 * @param {boolean} hide true to hide them
 * @returns {string} the SVG, unchanged when it has no such numbers
 */
function mysWhiteSvg(svg, hide) {
  return String(svg || '').replace(/<g class="mys-wn"(?: display="none")?/,
    '<g class="mys-wn"' + (hide ? ' display="none"' : ''));
}

/**
 * The PDF of a page with the numbers of the white zones hidden or shown: in their marked block each
 * stroke « S » becomes « n » (path not painted) or back, so no byte moves.
 * @param {Uint8Array} pdf PDF written by mysPdf
 * @param {boolean} hide true to hide them
 * @returns {Uint8Array} a copy, or the same bytes when there is no such block or nothing changes
 */
function mysWhitePdf(pdf, hide) {
  if (!pdf) return pdf;
  const out = new Uint8Array(pdf), from = hide ? 83 : 110, to = hide ? 110 : 83;
  const is = (i, s) => {
    for (let k = 0; k < s.length; k++) if (out[i + k] !== s.charCodeAt(k)) return false;
    return true;
  };
  let inside = false, n = 0;
  for (let i = 0; i < out.length; i++) {
    if (out[i] === 37 && is(i, '%mys-wn\n')) inside = true;
    else if (out[i] === 37 && is(i, '%mys-nw\n')) inside = false;
    else if (inside && out[i] === from && out[i - 1] === 32 &&
      (out[i + 1] === 32 || out[i + 1] === 10)) { out[i] = to; n++; }
  }
  return n ? out : pdf;
}

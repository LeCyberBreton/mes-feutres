/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file PDF page content stream. Drawing happens in millimetres, y down, through one `cm`.
 */

/**
 * Stroked path of one curve (absolute cubics).
 * @param {Float32Array} c curve in mm [x0, y0, (c1x, c1y, c2x, c2y, x, y)...]
 * @param {boolean} closed close the sub-path
 * @returns {string} PDF operators
 */
function mysPdfPath(c, closed) {
  const f = (v) => mysFmt(Math.round(v * 100));
  let s = f(c[0]) + ' ' + f(c[1]) + ' m';
  for (let i = 2; i < c.length; i += 6) {
    s += ' ' + [0, 1, 2, 3, 4, 5].map((j) => f(c[i + j])).join(' ') + ' c';
  }
  return s + (closed ? ' h S' : ' S');
}

/**
 * Text as a PDF string literal (WinAnsi: characters above 255 become "?").
 * @param {string} s raw text
 * @returns {string} escaped literal with parentheses
 */
function mysPdfText(s) {
  const t = String(s).replace(/[^ -ÿ]/g, '?');
  return '(' + t.replace(/[\\()]/g, '\\$&') + ')';
}

/**
 * Build the content stream of a page.
 * @param {Object} d page model from mysDraw
 * @param {string} [part] "draw" (picture only), "leg" (legend only); both by default
 * @returns {string} content stream text
 */
function mysPdfContent(d, part) {
  const k = 72 / 25.4, f = (v) => mysFmt(Math.round(v * 100)), b = d.box, a = [];
  const dig = (n, adv) => n.s.split('').map((ch, i) => d.glyphs.polys[ch].map((l) => l.map((p, j) =>
    f(n.x + (n.k || 1) * (i * adv + p[0])) + ' ' + f(n.y + (n.k || 1) * p[1]) +
    (j ? ' l' : ' m')).join(' ') + ' S').join(' ')
  ).join(' ');
  a.push('q ' + k.toFixed(6) + ' 0 0 -' + k.toFixed(6) + ' 0 ' + (d.page.h * k).toFixed(3) + ' cm');
  a.push(mysToneRG('#000000') + ' 0 g 1 J 1 j ' + d.o.stroke + ' w 0 j');
  if (part !== 'leg') {
    a.push(f(b.x) + ' ' + f(b.y) + ' ' + f(b.w) + ' ' + f(b.h) + ' re S 1 j');
    d.curves.forEach((c) => a.push(mysPdfPath(c.c, c.closed)));
    a.push(d.o.numStroke + ' w');
    d.nums.filter((n) => !n.white).forEach((n) => a.push(dig(n, d.glyphs.adv)));
    const white = d.nums.filter((n) => n.white);
    if (white.length) a.push('%mys-wn', ...white.map((n) => dig(n, d.glyphs.adv)), '%mys-nw');
  }
  a.push('0 G ' + d.o.stroke + ' w 1 j');
  (part === 'draw' ? [] : d.rows).forEach((r) => {
    const c = r.rgb.map((v) => (v / 255).toFixed(3)).join(' ');
    a.push(c + ' rg ' + f(r.sx) + ' ' + f(r.sy) + ' ' + f(r.sw) + ' ' + f(r.sh) + ' re B 0 g');
    const num = f(r.nx) + ' ' + f(r.ny) + ' Tm ' + mysPdfText(r.n);
    a.push('BT /F2 ' + f(r.nf) + ' Tf 1 0 0 -1 ' + num + ' Tj ET');
    const lbl = f(r.lx) + ' ' + f(r.ly) + ' Tm ' + mysPdfText(r.label);
    a.push('BT /F1 ' + f(r.lf) + ' Tf 1 0 0 -1 ' + lbl + ' Tj ET');
    if (r.note) {
      const at = f(r.tx) + ' ' + f(r.ty) + ' Tm ' + mysPdfText(r.note);
      a.push('BT /F2 ' + f(r.lf) + ' Tf 1 0 0 -1 ' + at + ' Tj ET');
    }
  });
  a.push('Q');
  return a.join('\n');
}

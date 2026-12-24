/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: the marker that colours, and the row of markers under the page.
 */

/** The colours and the letters of the video (always light, whatever the theme). */
const FILM_LOOK = { bg: '#FBF6F1', ink: '#2A2522', soft: '#6B625C', brand: '#AD5A4D', font: 'ui-rounded,"SF Pro Rounded",system-ui,sans-serif' };

/**
 * Draws a rounded rectangle, filled.
 * @param {CanvasRenderingContext2D} g - where
 * @param {number} x - left
 * @param {number} y - top
 * @param {number} w - width
 * @param {number} h - height
 * @param {number|Array<number>} r - radius
 */
function filmRound(g, x, y, w, h, r) { g.beginPath(); g.roundRect(x, y, w, h, r); g.fill(); }

/**
 * Draws the marker, its tip on a point.
 * @param {CanvasRenderingContext2D} g - where
 * @param {number} x - the tip
 * @param {number} y - the tip
 * @param {string} hex - its colour
 * @param {number} a - its opacity
 */
function filmPen(g, x, y, hex, a) {
  const shape = (color, pts) => { g.fillStyle = color; g.beginPath(); pts.forEach(p => g.lineTo(p[0], p[1])); g.fill(); };
  g.save(); g.globalAlpha = a; g.translate(x, y); g.rotate(1.85);
  g.shadowColor = 'rgba(40,20,10,.35)'; g.shadowBlur = 22; g.shadowOffsetY = 14;
  g.fillStyle = '#fff'; filmRound(g, -29, -330, 58, 282, 20); g.shadowColor = 'transparent';
  shape(hex, [[-8, -10], [-4, -3], [0, 0], [4, -3], [8, -10], [12, -34], [-12, -34]]);
  shape('#3a332f', [[-14, -30], [14, -30], [27, -72], [-27, -72]]);
  g.fillStyle = hex; g.fillRect(-29, -132, 58, 44); filmRound(g, -29, -330, 58, 52, [20, 20, 0, 0]);
  g.fillStyle = 'rgba(0,0,0,.07)'; g.fillRect(9, -278, 20, 146);
  g.strokeStyle = 'rgba(60,40,30,.28)'; g.lineWidth = 2; g.beginPath(); g.roundRect(-29, -330, 58, 282, 20); g.stroke();
  g.restore();
}

/**
 * Draws the row of markers: those already used in full colour, the current one raised, and « Feutre 12 sur 30 ».
 * @param {CanvasRenderingContext2D} g - where
 * @param {number} y - its top
 * @param {Array<string>} list - the colours, in the order of the video
 * @param {number} rank - the current marker (-1 before the colouring)
 * @param {boolean} up - whether the current one is raised
 * @param {number} a - opacity of the row
 */
function filmRow(g, y, list, rank, up, a) {
  const n = list.length, s = Math.min(60, 900 / n), x0 = FILM.w / 2 - s * n / 2;
  list.forEach((hex, j) => {
    const cur = up && j === rank, m = cur && s < 20 ? -4 : Math.min(2, s * 0.1);
    g.globalAlpha = a * (j <= rank ? 1 : 0.28); g.fillStyle = hex;
    filmRound(g, x0 + j * s + m, y - (cur ? 13 : 0), s - 2 * m, cur ? 78 : 52, Math.min(7, s * 0.3));
    g.strokeStyle = 'rgba(60,40,30,.35)'; g.lineWidth = 1.5; if (s > 20 || cur) g.stroke();
  });
  g.globalAlpha = a; g.fillStyle = FILM_LOOK.soft; g.textAlign = 'center'; g.font = `600 36px ${FILM_LOOK.font}`;
  g.fillText(rank < 0 ? plural(n, T('feutre'), T('feutres')) : T('Feutre {0} sur {1}', rank + 1, n), FILM.w / 2, y + 122);
}

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: the sentence above the page, the photo that a line turns into a page, and the last picture.
 */

/**
 * The sentences above the page: text, start and end (s).
 * @param {number} n - how many markers
 * @returns {Array<Array>}
 */
const filmCaps = n => [[T('Ta photo…'), 0, 1.2], [T('devient une page numérotée…'), 1.35, 3.15],
  [T('et se colorie, feutre après feutre'), 3.3, 9.4], [n > 1 ? T('Et voilà, avec {0} feutres !', n) : T('Et voilà !'), 9.6, 99]];

/**
 * Draws the sentence of the moment, which slides in and fades out.
 * @param {CanvasRenderingContext2D} g - where
 * @param {number} t - the time (s)
 * @param {number} y - its line
 * @param {Array<Array>} caps - see filmCaps
 */
function filmCaption(g, t, y, caps) {
  g.textAlign = 'center'; g.fillStyle = FILM_LOOK.ink; g.font = `700 58px ${FILM_LOOK.font}`;
  caps.forEach(([s, a, b]) => {
    const o = Math.min(a ? filmPart(t, a, a + 0.25) : 1, 1 - filmPart(t, b, b + 0.15));
    if (o > 0) { g.globalAlpha = o; g.fillText(s, FILM.w / 2, y + (1 - o) * 10, 980); }
  });
  g.globalAlpha = 1;
}

/**
 * Draws what is left of the photo under the line that comes down, and the line.
 * @param {CanvasRenderingContext2D} g - where
 * @param {number} t - the time (s)
 * @param {{x: number, y: number, w: number, h: number}} b - where the page lies
 * @param {HTMLCanvasElement} photo - the photo
 */
function filmScan(g, t, b, photo) {
  const cut = b.y + filmPart(t, FILM_AT.a, FILM_AT.b) * (b.h + 60) - 30, z = 0.07 * (1 - filmPart(t, 0, FILM_AT.a + 0.2));
  g.save(); g.beginPath(); g.rect(b.x, Math.max(b.y, cut), b.w, b.h); g.clip();
  g.drawImage(photo, b.x - b.w * z / 2, b.y - b.h * z / 2, b.w * (1 + z), b.h * (1 + z)); g.restore();
  if (t <= FILM_AT.a) return;
  const glow = g.createLinearGradient(0, cut - 70, 0, cut);
  glow.addColorStop(0, 'rgba(212,133,122,0)'); glow.addColorStop(1, 'rgba(212,133,122,.45)');
  g.fillStyle = glow; g.fillRect(b.x, cut - 70, b.w, 70);
  g.fillStyle = FILM_LOOK.brand; g.fillRect(b.x, cut - 3, b.w, 6);
}

/**
 * Draws the end: the name of the app under the page, then the photo in the corner of the page.
 * @param {CanvasRenderingContext2D} g - where
 * @param {number} t - the time (s)
 * @param {{x: number, y: number, w: number, h: number}} b - where the page lies
 * @param {HTMLCanvasElement} photo - the photo
 * @param {?HTMLImageElement} icon - the icon of the app, when it could be read
 */
function filmEnd(g, t, b, photo, icon) {
  const y = b.y + b.h + 72, left = FILM.w / 2 - 236, s = filmPart(t, FILM_AT.f, FILM_AT.f + 0.35);
  g.globalAlpha = filmPart(t, FILM_AT.e, FILM_AT.e + 0.3); g.fillStyle = FILM_LOOK.brand; g.font = `800 64px ${FILM_LOOK.font}`;
  g.textAlign = icon ? 'left' : 'center'; g.fillText(T('Mes feutres'), icon ? left + 132 : FILM.w / 2, y + 75);
  if (icon) { g.save(); g.beginPath(); g.roundRect(left, y, 104, 104, 24); g.clip(); g.drawImage(icon, left, y, 104, 104); g.restore(); }
  if (s > 0) {
    const k = Math.min(236 / b.w, 330 / b.h), w = b.w * k, h = b.h * k, z = 0.8 + 0.2 * s;
    g.save(); g.globalAlpha = s; g.translate(b.x + w / 2 + 27, b.y + b.h - h / 2 - 27); g.rotate(-0.06); g.scale(z, z);
    g.shadowColor = 'rgba(40,20,10,.4)'; g.shadowBlur = 26; g.fillStyle = '#fff'; g.fillRect(-w / 2 - 10, -h / 2 - 10, w + 20, h + 20);
    g.shadowColor = 'transparent'; g.drawImage(photo, -w / 2, -h / 2, w, h); g.restore();
  }
  g.globalAlpha = 1;
}

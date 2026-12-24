/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Video of a page: one frame of it, from its number.
 */

/**
 * The sheet that is coloured: the pixels are added frame after frame, and taken away when the video starts again.
 * @param {Object} sol - the solution
 * @param {Object} plan - see filmPlan
 * @returns {{cv: HTMLCanvasElement, upto: function(number)}} upto(f): coloured as it is at frame f of the colouring
 */
function filmPaint(sol, plan) {
  const cv = document.createElement('canvas'); cv.width = sol.w; cv.height = sol.h;
  const g = cv.getContext('2d'), im = g.createImageData(sol.w, sol.h), to = new Uint32Array(im.data.buffer);
  const from = new Uint32Array(new Uint8ClampedArray(sol.rgba).buffer); let done = 0;
  return {
    cv,
    upto(f) {
      const n = plan.upto[f]; if (n === done) return;
      if (n < done) { to.fill(0); done = 0; }
      for (; done < n; done++) to[plan.order[done]] = from[plan.order[done]];
      g.putImageData(im, 0, 0);
    }
  };
}

/**
 * Prepares the video of a page.
 * @param {{svg: string, sol: Object, palette: Array}} res - the result of the calculation
 * @param {CanvasImageSource} img - the photo
 * @returns {Promise<{cv: HTMLCanvasElement, draw: function(number), frames: number}>}
 */
async function filmScene(res, img) {
  const cv = document.createElement('canvas'), g = cv.getContext('2d', { alpha: false }), sol = res.sol, b = filmBox(sol), at = FILM_AT;
  cv.width = FILM.w; cv.height = FILM.h;
  const icon = new Image(); icon.src = 'icon-192.png';
  const [lines, nums, logo] = await Promise.all([filmLayer(res.svg, sol, false), filmLayer(res.svg, sol, true), icon.decode().then(() => icon, () => null)]);
  const F = Math.round((at.d - at.c) * FILM.fps), first = Math.round(at.c * FILM.fps), spot = filmFocus(res.svg, sol);
  const plan = filmPlan(sol, res.palette, F, spot), paint = filmPaint(sol, plan), photo = filmCopy(img, b.w, b.h);
  const hexes = plan.used.map(i => res.palette[i].hex), caps = filmCaps(hexes.length);

  /* the page, seen up close for a moment: where a point of it (0 to 1) lies, and at which size */
  const view = t => {
    const zin = filmPart(t, 2.5, 3.4) * (1 - filmPart(t, 4.3, 5.5)), z = 1 + 1.5 * zin;
    const side = (o, len, c) => v => o + len * (c + (0.5 - c) * zin + (v - c) * z);
    return { zin, z, x: side(b.x, b.w, spot[0]), y: side(b.y, b.h, spot[1]) };
  };
  const page = (t, v, k) => {
    const put = (c, a) => { if (a > 0) { g.globalAlpha = a; g.drawImage(c, v.x(0), v.y(0), b.w * v.z, b.h * v.z); g.globalAlpha = 1; } };
    g.save(); g.shadowColor = 'rgba(70,45,30,.25)'; g.shadowBlur = 46; g.shadowOffsetY = 16; g.fillStyle = '#fff'; filmRound(g, b.x - 22, b.y - 22, b.w + 44, b.h + 44, 14); g.restore();
    g.save(); g.beginPath(); g.rect(b.x, b.y, b.w, b.h); g.clip(); g.imageSmoothingQuality = 'high';
    if (t > at.a) { if (t < at.d + 0.1) put(nums, 1); if (k) put(paint.cv, 1); put(lines, 1 - filmPart(t, at.e, at.e + 0.5)); }
    if (t < at.b) filmScan(g, t, b, photo);
    g.restore();
  };
  const pen = (t, v, k, hex) => {
    const j = Math.max(0, k - 1), q = [0, 1].map(i => plan.pen[j][i] + (plan.near[j][i] - plan.pen[j][i]) * v.zin), off = filmPart(t, at.d, at.d + 0.3);
    const x = Math.max(b.x, Math.min(b.x + b.w, v.x(q[0]))), y = Math.max(b.y, Math.min(b.y + b.h, v.y(q[1])));
    filmPen(g, x + off * 260, y - off * 160, hex, filmPart(t, at.c - 0.15, at.c + 0.05) * (1 - off));
  };
  const draw = i => {
    const t = i / FILM.fps, k = Math.max(0, Math.min(F, i - first + 1)), v = view(t), row = filmPart(t, 2.7, 3.1) * (1 - filmPart(t, at.e, at.e + 0.3));
    const now = plan.used.filter(m => plan.at[m] < Math.max(1, k)).length - 1, rank = Math.max(0, now);
    paint.upto(k); g.globalAlpha = 1; g.fillStyle = FILM_LOOK.bg; g.fillRect(0, 0, FILM.w, FILM.h);
    filmCaption(g, t, b.y - 90, caps); page(t, v, k);
    if (row > 0) filmRow(g, b.y + b.h + 92, hexes, k ? rank : -1, k > 0 && t < at.d, row);
    if (t > at.c - 0.15 && t < at.d + 0.3) pen(t, v, k, hexes[rank]);
    if (t > at.e) filmEnd(g, t, b, photo, logo);
  };
  return { cv, draw, frames: FILM.sec * FILM.fps };
}

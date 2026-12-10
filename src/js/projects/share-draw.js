/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file A project drawn as a picture to share: its thumbnail, its name, then each colour with the marker to
 * take, in large print on a paper background (the same in every theme). Two columns above 12 colours.
 */

/** Width of the picture (px), margin, and the colours above which the list takes two columns. */
const PJS = { w: 1080, pad: 56, two: 12 };

/**
 * The lines of the picture, from the rows of the project.
 * @param {Object} p - the project
 * @param {Array} rows - rows from pjRows()
 * @returns {Array<Object>} {no, hex (badge colour, "" for a numbered page), dot, name, sub, out, dn}
 */
function pjShareLines(p, rows) {
  return rows.map((r, k) => {
    const m = r.use && r.use.m;
    return { no: String(r.n || k + 1), hex: p.a ? '' : r.hex, dot: m && m.color ? m.color : '', name: m ? `${m.set.product.brand} ${m.num}` : T('Aucun feutre assez proche'),
      sub: m ? T('coffret') + ' ' + setShort(m.set) : '', out: !!(m && m.o), dn: !!r.dn };
  });
}

/**
 * Writes a text cut to a width, with « … » when it is too long.
 * @param {CanvasRenderingContext2D} c - the context
 * @param {string} s - the text
 * @param {number} x - left
 * @param {number} y - baseline
 * @param {number} w - the widest it may be
 */
function pjShareText(c, s, x, y, w) {
  let t = String(s);
  if (c.measureText(t).width > w) { while (t.length > 1 && c.measureText(t + '…').width > w) t = t.slice(0, -1); t += '…'; }
  c.fillText(t, x, y);
}

/**
 * Draws one line: the number in its badge (the colour read, for a photo), the marker in its colour, its name and set.
 * @param {CanvasRenderingContext2D} c - the context
 * @param {Object} l - a line from pjShareLines
 * @param {number} x - left
 * @param {number} y - top
 * @param {number} w - width of the column
 * @param {number} h - height of the line
 */
function pjShareLine(c, l, x, y, w, h) {
  const r = h * 0.34, cy = y + h / 2, big = Math.round(h * 0.4), small = Math.round(h * 0.28);
  c.beginPath(); c.arc(x + r, cy, r, 0, 7); c.fillStyle = l.hex ? '#' + l.hex : '#FFFFFF'; c.fill();
  c.lineWidth = 2; c.strokeStyle = '#D9D2C8'; c.stroke();
  c.fillStyle = l.hex ? textOn(l.hex) : '#2A2522'; c.font = `700 ${Math.round(r * 0.9)}px system-ui,sans-serif`; c.textAlign = 'center'; c.fillText(l.no, x + r, cy + r * 0.32);
  const dx = x + 2 * r + 16;
  c.beginPath(); c.arc(dx + r, cy, r, 0, 7); c.fillStyle = l.dot ? '#' + l.dot.replace('#', '') : '#EEEAE4'; c.fill(); c.stroke();
  const tx = dx + 2 * r + 18, tw = w - (tx - x) - (l.dn ? 48 : 0);
  c.textAlign = 'left'; c.fillStyle = l.out ? '#9A5A3C' : '#2A2522'; c.font = `700 ${big}px system-ui,sans-serif`;
  pjShareText(c, l.name, tx, cy - 2, tw);
  c.fillStyle = '#7A716B'; c.font = `500 ${small}px system-ui,sans-serif`;
  pjShareText(c, l.sub + (l.out ? ' · ' + T('épuisé') : ''), tx, cy + small + 4, tw);
  if (l.dn) { c.fillStyle = '#3B8A5A'; c.font = `700 ${big}px system-ui,sans-serif`; c.fillText('✓', x + w - 40, cy + big * 0.35); }
}

/**
 * The picture of a project, on a new canvas.
 * @param {Object} p - the project
 * @param {Array} rows - rows from pjRows()
 * @param {?HTMLImageElement} pic - the thumbnail, already loaded (null: without it)
 * @param {boolean} prog - with the progress of the colouring
 * @returns {HTMLCanvasElement}
 */
function pjShareDraw(p, rows, pic, prog) {
  const lines = pjShareLines(p, rows), two = lines.length > PJS.two, cols = two ? 2 : 1, lh = two ? 84 : 104, gap = 24;
  const top = PJS.pad + (pic ? 300 : 210) + 40, n = Math.ceil(lines.length / cols), H = top + n * lh + 110, W = PJS.w;
  const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
  const c = cv.getContext('2d'), done = rows.filter(r => r.dn).length;
  c.fillStyle = '#FBF8F3'; c.fillRect(0, 0, W, H);
  let hx = PJS.pad;
  if (pic) { const s = Math.min(pic.naturalWidth, pic.naturalHeight), k = 300; c.drawImage(pic, (pic.naturalWidth - s) / 2, (pic.naturalHeight - s) / 2, s, s, PJS.pad, PJS.pad, k, k); c.strokeStyle = '#D9D2C8'; c.lineWidth = 2; c.strokeRect(PJS.pad, PJS.pad, k, k); hx += k + 36; }
  const hw = W - PJS.pad - hx;
  c.fillStyle = '#2A2522'; c.font = '800 54px system-ui,sans-serif'; c.textAlign = 'left'; pjShareText(c, pjName(p), hx, PJS.pad + 70, hw);
  c.fillStyle = '#7A716B'; c.font = '500 34px system-ui,sans-serif'; pjShareText(c, plural(rows.length, T('couleur'), T('couleurs')), hx, PJS.pad + 130, hw);
  if (prog && rows.length) { c.fillStyle = '#2A2522'; c.font = '700 34px system-ui,sans-serif'; pjShareText(c, (p.st | 0) === 1 ? T('Terminé') : T('Colorié : {0} sur {1}', done, rows.length), hx, PJS.pad + 190, hw); }
  const cw = (W - 2 * PJS.pad - (cols - 1) * gap) / cols;
  lines.forEach((l, i) => { const col = Math.floor(i / n), row = i % n; pjShareLine(c, prog ? l : Object.assign({}, l, { dn: false }), PJS.pad + col * (cw + gap), top + row * lh, cw, lh - 8); });
  c.fillStyle = '#9A918A'; c.font = '500 26px system-ui,sans-serif'; c.textAlign = 'left';
  c.fillText(T('Fait avec Mes feutres · carnet de feutres de coloriage'), PJS.pad, H - 44);
  return cv;
}

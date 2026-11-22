/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file pdfChart(): the printable colour chart (numbered dots, épuisés crossed out).
 */

/**
 * The colour chart: every set as numbered dots in the marker's colour (épuisés crossed out when
 * o.mark).
 * @param {MarkerSet[]} sets - the sets
 * @param {{mark: boolean}} o - options: mark crosses out the épuisé markers
 * @returns {Uint8Array} the PDF
 */
function pdfChart(sets, o) {
  const W = 595, H = 842, mx = 40, bot = 48, d = 25, gap = 8, pitch = d + gap, cols = Math.floor((W - 2 * mx + gap) / pitch), rowH = d + gap, headH = 32;
  const ink = '0.16 0.14 0.13', grey = '0.52 0.48 0.45', title = T('Mon nuancier');
  const n2 = v => String(Math.round(v * 100) / 100), pt = (a, b) => n2(a) + ' ' + n2(b);
  const rg = hex => hex2rgb(hex).map(v => n2(v / 255)).join(' ');
  const circle = (cx, cy, r) => { const k = r * 0.5523; return `${pt(cx + r, cy)} m ${pt(cx + r, cy + k)} ${pt(cx + k, cy + r)} ${pt(cx, cy + r)} c ${pt(cx - k, cy + r)} ${pt(cx - r, cy + k)} ${pt(cx - r, cy)} c ${pt(cx - r, cy - k)} ${pt(cx - k, cy - r)} ${pt(cx, cy - r)} c ${pt(cx + k, cy - r)} ${pt(cx + r, cy - k)} ${pt(cx + r, cy)} c h`; };
  const cross = (cx, cy, r) => `q 0.75 0.34 0.29 RG 1.3 w ${pt(cx - r * 0.6, cy - r * 0.6)} m ${pt(cx + r * 0.6, cy + r * 0.6)} l S ${pt(cx - r * 0.6, cy + r * 0.6)} m ${pt(cx + r * 0.6, cy - r * 0.6)} l S Q`;
  const text = (s, x, y, size, font, col) => `BT /${font} ${size} Tf ${col} rg ${pt(x, y)} Td (${pdfStr(s)}) Tj ET`;
  const pages = []; let cur = null, y = 0;
  const newPage = () => { cur = []; pages.push(cur); y = H - 50; if (pages.length > 1) cur.push(text(title, mx, H - 30, 9, 'F1', grey)); };
  const dot = (m, cx, cy) => {
    const r = d / 2, c = m.color, out = o.mark && m.o;
    if (!c) cur.push(`q [2 2] 0 d 0.62 0.58 0.55 RG 0.8 w ${circle(cx, cy, r)} S Q`);
    else cur.push(`q ${out ? hex2rgb(c).map(v => n2((v + (255 - v) * 0.62) / 255)).join(' ') : rg(c)} rg 0.3 0.28 0.27 RG 0.5 w ${circle(cx, cy, r)} B Q`);
    if (out) cur.push(cross(cx, cy, r));
    const label = String(m.num); let size = 8; const w = pdfWidth(label, size); if (w > d * 0.84) size = Math.max(4.2, size * d * 0.84 / w);
    cur.push(text(label, cx - pdfWidth(label, size) / 2, cy - size * 0.36, size, 'F1', !c ? '0.45 0.42 0.4' : out ? '0.3 0.27 0.26' : rg(textOn(c).slice(1))));
  };
  newPage();
  const date = new Date().toLocaleDateString(LANG === 'en' ? 'en-US' : 'fr-FR', { day: 'numeric', month: 'long', year: 'numeric' });
  cur.push(text(title, mx, y - 8, 20, 'F2', ink));
  cur.push(text(date, W - mx - pdfWidth(date, 9), y - 6, 9, 'F1', grey));
  y -= 30;
  if (o.mark) { const cx = mx + 6, cy = y - 3; cur.push(`q 0.97 0.84 0.8 rg 0.3 0.28 0.27 RG 0.5 w ${circle(cx, cy, 6)} B Q`, cross(cx, cy, 6), text(T('= feutre épuisé'), mx + 18, cy - 3, 8.5, 'F1', grey)); y -= 22; }
  for (const set of sets) {
    const ms = set.list.map(n => mInfo(set, n)), P = set.product;
    const heading = cont => {
      cur.push(text(pdfFit(P.brand + ' · ' + P.name, 11, W - 2 * mx), mx, y - 10, 11, 'F2', ink));
      cur.push(text(pdfFit(setFull(set) + ' · ' + plural(ms.length, T('feutre'), T('feutres')) + (cont ? ' · ' + T('suite') : ''), 8.5, W - 2 * mx), mx, y - 22, 8.5, 'F1', grey));
      y -= headH;
    };
    if (y - headH - d < bot) newPage();
    heading(false);
    for (let i = 0; i < ms.length; i += cols) {
      if (y - d < bot) { newPage(); heading(true); }
      ms.slice(i, i + cols).forEach((m, j) => dot(m, mx + d / 2 + j * pitch, y - d / 2));
      y -= rowH;
    }
    y -= 10;
  }
  pages.forEach((p, i) => { const s = (i + 1) + ' / ' + pages.length; p.push(text(s, W / 2 - pdfWidth(s, 8) / 2, 26, 8, 'F1', grey)); });
  return pdfBuild(pages, title);
}

/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/* ===================== colour science + palette detection (pure functions, no DOM) ===================== */
/* sRGB <-> linear RGB <-> CIE Lab, the CIEDE2000 distance, and the detector that reads the colour swatches
   printed on a photographed colouring page. Everything runs on the phone: nothing is uploaded. */
const SRGB_LIN = (() => { const t = new Float32Array(256); for (let i = 0; i < 256; i++) { const v = i / 255; t[i] = v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); } return t; })();
const lin2srgb = v => { v = v <= 0 ? 0 : v >= 1 ? 1 : v; return v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; };
const HX = '0123456789ABCDEF';
const byteHex = v => HX[v >> 4] + HX[v & 15];
const linHex = (R, G, B) => byteHex(Math.round(255 * lin2srgb(R))) + byteHex(Math.round(255 * lin2srgb(G))) + byteHex(Math.round(255 * lin2srgb(B)));
function lin2lab(R, G, B) {                       /* linear sRGB (0..1) -> [L, a, b], D65 */
  const X = (0.4124564 * R + 0.3575761 * G + 0.1804375 * B) / 0.95047;
  const Y = 0.2126729 * R + 0.7151522 * G + 0.0721750 * B;
  const Z = (0.0193339 * R + 0.1191920 * G + 0.9503041 * B) / 1.08883;
  const fx = X > 0.008856 ? Math.cbrt(X) : 7.787 * X + 16 / 116, fy = Y > 0.008856 ? Math.cbrt(Y) : 7.787 * Y + 16 / 116, fz = Z > 0.008856 ? Math.cbrt(Z) : 7.787 * Z + 16 / 116;
  return [116 * fy - 16, 500 * (fx - fy), 200 * (fy - fz)];
}
const HLAB = new Map();
function hex2lab(hex) {                           /* "D4857A" -> [L, a, b] (cached) */
  let v = HLAB.get(hex);
  if (!v) { v = lin2lab(SRGB_LIN[parseInt(hex.slice(0, 2), 16)], SRGB_LIN[parseInt(hex.slice(2, 4), 16)], SRGB_LIN[parseInt(hex.slice(4, 6), 16)]); HLAB.set(hex, v); }
  return v;
}
/* CIEDE2000 colour difference between two Lab colours (about 1 = barely visible, 2–3 = clearly close, 10+ = clearly different) */
function dE00(p, q) {
  const rad = Math.PI / 180, L1 = p[0], a1 = p[1], b1 = p[2], L2 = q[0], a2 = q[1], b2 = q[2];
  const C1 = Math.sqrt(a1 * a1 + b1 * b1), C2 = Math.sqrt(a2 * a2 + b2 * b2), Cb = (C1 + C2) / 2, Cb7 = Math.pow(Cb, 7);
  const G = 0.5 * (1 - Math.sqrt(Cb7 / (Cb7 + 6103515625)));
  const a1p = (1 + G) * a1, a2p = (1 + G) * a2;
  const C1p = Math.sqrt(a1p * a1p + b1 * b1), C2p = Math.sqrt(a2p * a2p + b2 * b2);
  let h1p = Math.atan2(b1, a1p) / rad; if (h1p < 0) h1p += 360;
  let h2p = Math.atan2(b2, a2p) / rad; if (h2p < 0) h2p += 360;
  const dLp = L2 - L1, dCp = C2p - C1p, cc = C1p * C2p;
  let dhp = 0, hbp = h1p + h2p;
  if (cc !== 0) {
    dhp = h2p - h1p; if (dhp > 180) dhp -= 360; else if (dhp < -180) dhp += 360;
    if (Math.abs(h1p - h2p) > 180) hbp += hbp < 360 ? 360 : -360;
    hbp /= 2;
  }
  const dHp = 2 * Math.sqrt(cc) * Math.sin(dhp * rad / 2), Lb = (L1 + L2) / 2 - 50, Cbp = (C1p + C2p) / 2, Cbp7 = Math.pow(Cbp, 7);
  const T = 1 - 0.17 * Math.cos((hbp - 30) * rad) + 0.24 * Math.cos(2 * hbp * rad) + 0.32 * Math.cos((3 * hbp + 6) * rad) - 0.2 * Math.cos((4 * hbp - 63) * rad);
  const dth = 30 * Math.exp(-Math.pow((hbp - 275) / 25, 2)), Rc = 2 * Math.sqrt(Cbp7 / (Cbp7 + 6103515625));
  const Sl = 1 + 0.015 * Lb * Lb / Math.sqrt(20 + Lb * Lb), Sc = 1 + 0.045 * Cbp, Sh = 1 + 0.015 * Cbp * T;
  const Rt = -Math.sin(2 * dth * rad) * Rc, x = dLp / Sl, y = dCp / Sc, z = dHp / Sh;
  return Math.sqrt(x * x + y * y + z * z + Rt * y * z);
}

/* --- detection of the colour swatches printed on a photographed page ---
   img = { data: RGBA bytes, width, height }.  Returns { swatches:[{x,y,r,hex,raw}], paper, W, H, sample(x,y) }
   with x, y, r relative to the image width/height, hex = colour corrected with the paper as white reference. */
function detectPalette(img, opt) {
  opt = opt || {};
  const data = img.data, w0 = img.width, h0 = img.height;
  const k = Math.max(1, Math.ceil(Math.max(w0, h0) / (opt.max || 900)));
  const W = Math.floor(w0 / k), H = Math.floor(h0 / k), N = W * H, k2 = k * k, s = W / 900;
  if (W < 24 || H < 24) return { swatches: [], paper: '', W, H, sample: () => null, rad: 0 };
  /* 1. working copy, linear light */
  const R = new Float32Array(N), G = new Float32Array(N), B = new Float32Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let r = 0, g = 0, b = 0;
    for (let yy = 0; yy < k; yy++) { let o = ((y * k + yy) * w0 + x * k) * 4; for (let xx = 0; xx < k; xx++, o += 4) { r += SRGB_LIN[data[o]]; g += SRGB_LIN[data[o + 1]]; b += SRGB_LIN[data[o + 2]]; } }
    const i = y * W + x; R[i] = r / k2; G[i] = g / k2; B[i] = b / k2;
  }
  /* 2. the paper: global colour first (median of the brightest pixels), then a smooth local estimate made only of paper-like pixels */
  const med = (arr, sel) => {                                    /* median of arr over the indices in sel via a 2048-bin histogram */
    const hs = new Uint32Array(2048); let n = 0;
    for (let j = 0; j < sel.length; j++) { const v = arr[sel[j]]; hs[Math.min(2047, Math.max(0, Math.floor(Math.sqrt(v < 0 ? 0 : v) * 2047.99)))]++; n++; }
    let c = 0; for (let b = 0; b < 2048; b++) { c += hs[b]; if (c * 2 >= n) { const v = (b + 0.5) / 2048; return v * v; } }
    return 1;
  };
  const Y = new Float32Array(N), yh = new Uint32Array(1024);
  for (let i = 0; i < N; i++) { const y = 0.2126 * R[i] + 0.7152 * G[i] + 0.0722 * B[i]; Y[i] = y; yh[Math.min(1023, Math.floor(Math.sqrt(y) * 1023.99))]++; }
  let acc = 0, yb = 0; for (; yb < 1024; yb++) { acc += yh[yb]; if (acc >= N * 0.55) break; }
  const yt = Math.pow((yb + 1) / 1024, 2), bright = [];
  for (let i = 0; i < N; i += 3) if (Y[i] >= yt) bright.push(i);
  if (bright.length < 20) return { swatches: [], paper: '', W, H, sample: () => null, rad: 0 };
  const p0 = [med(R, bright), med(G, bright), med(B, bright)];
  const mask = new Uint8Array(N);
  for (let i = 0; i < N; i++) {
    const a = R[i] / p0[0], b = G[i] / p0[1], c = B[i] / p0[2], mx = Math.max(a, b, c), mn = Math.min(a, b, c), m = (a + b + c) / 3;
    mask[i] = (m > 0.45 && m < 1.7 && mx < mn * 1.15 + 0.02) ? 1 : 0;
  }
  const cs = Math.max(4, Math.round(W / 110)), gw = Math.ceil(W / cs), gh = Math.ceil(H / cs), gn = gw * gh;
  const gR = new Float32Array(gn), gG = new Float32Array(gn), gB = new Float32Array(gn), gC = new Float32Array(gn);
  const iw = gw + 1, ih = gh + 1, iR = new Float64Array(iw * ih), iG = new Float64Array(iw * ih), iB = new Float64Array(iw * ih), iC = new Float64Array(iw * ih);
  const bgR = new Float32Array(gn), bgG = new Float32Array(gn), bgB = new Float32Array(gn);
  const rc0 = Math.max(3, Math.round(0.11 * W / cs));
  function localBg() {
    gR.fill(0); gG.fill(0); gB.fill(0); gC.fill(0);
    for (let y = 0; y < H; y++) { const gy = Math.floor(y / cs) * gw; for (let x = 0; x < W; x++) { const i = y * W + x; if (mask[i]) { const g = gy + Math.floor(x / cs); gR[g] += R[i]; gG[g] += G[i]; gB[g] += B[i]; gC[g]++; } } }
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
      const g = y * gw + x, j = (y + 1) * iw + x + 1;
      iR[j] = gR[g] + iR[j - 1] + iR[j - iw] - iR[j - iw - 1]; iG[j] = gG[g] + iG[j - 1] + iG[j - iw] - iG[j - iw - 1];
      iB[j] = gB[g] + iB[j - 1] + iB[j - iw] - iB[j - iw - 1]; iC[j] = gC[g] + iC[j - 1] + iC[j - iw] - iC[j - iw - 1];
    }
    for (let y = 0; y < gh; y++) for (let x = 0; x < gw; x++) {
      let rc = rc0, done = false;
      for (let t = 0; t < 4 && !done; t++, rc *= 2) {
        const x0 = Math.max(0, x - rc), x1 = Math.min(gw, x + rc + 1), y0 = Math.max(0, y - rc), y1 = Math.min(gh, y + rc + 1);
        const a = y1 * iw + x1, b = y0 * iw + x1, c = y1 * iw + x0, d = y0 * iw + x0, n = iC[a] - iC[b] - iC[c] + iC[d];
        if (n >= 60) { const g = y * gw + x; bgR[g] = (iR[a] - iR[b] - iR[c] + iR[d]) / n; bgG[g] = (iG[a] - iG[b] - iG[c] + iG[d]) / n; bgB[g] = (iB[a] - iB[b] - iB[c] + iB[d]) / n; done = true; }
      }
      if (!done) { const g = y * gw + x; bgR[g] = p0[0]; bgG[g] = p0[1]; bgB[g] = p0[2]; }
    }
  }
  const nR = new Float32Array(N), nG = new Float32Array(N), nB = new Float32Array(N);
  function normalise() {                            /* divide every pixel by the (bilinearly interpolated) local paper colour */
    for (let y = 0; y < H; y++) {
      const fy = (y + 0.5) / cs - 0.5, y0 = Math.max(0, Math.min(gh - 1, Math.floor(fy))), y1 = Math.min(gh - 1, y0 + 1), ty = Math.max(0, Math.min(1, fy - y0));
      for (let x = 0; x < W; x++) {
        const fx = (x + 0.5) / cs - 0.5, x0 = Math.max(0, Math.min(gw - 1, Math.floor(fx))), x1 = Math.min(gw - 1, x0 + 1), tx = Math.max(0, Math.min(1, fx - x0));
        const a = y0 * gw + x0, b = y0 * gw + x1, c = y1 * gw + x0, d = y1 * gw + x1;
        const w00 = (1 - tx) * (1 - ty), w10 = tx * (1 - ty), w01 = (1 - tx) * ty, w11 = tx * ty, i = y * W + x;
        nR[i] = R[i] / Math.max(1e-4, bgR[a] * w00 + bgR[b] * w10 + bgR[c] * w01 + bgR[d] * w11);
        nG[i] = G[i] / Math.max(1e-4, bgG[a] * w00 + bgG[b] * w10 + bgG[c] * w01 + bgG[d] * w11);
        nB[i] = B[i] / Math.max(1e-4, bgB[a] * w00 + bgB[b] * w10 + bgB[c] * w01 + bgB[d] * w11);
      }
    }
  }
  const lab0 = lin2lab(1, 1, 1);
  for (let it = 0; it < 3; it++) {
    localBg();
    normalise();
    if (it < 2) for (let i = 0; i < N; i++) {          /* paper-like = close to white once the lighting is removed */
      const l = lin2lab(Math.min(1.4, nR[i]), Math.min(1.4, nG[i]), Math.min(1.4, nB[i])), dl = l[0] - lab0[0], da = l[1], db = l[2];
      mask[i] = (dl * dl + da * da + db * db) < 64 ? 1 : 0;
    }
  }
  /* 3. Lab of the corrected image, lightly blurred; ink = clearly different from white, edges between different colours are cut */
  const Lq = new Float32Array(N), Aq = new Float32Array(N), Bq = new Float32Array(N);
  for (let i = 0; i < N; i++) { const l = lin2lab(Math.min(1.4, nR[i]), Math.min(1.4, nG[i]), Math.min(1.4, nB[i])); Lq[i] = Math.min(100, l[0]); Aq[i] = l[1]; Bq[i] = l[2]; }
  const blur = a => {
    const t = new Float32Array(N), o = new Float32Array(N);
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; t[i] = (a[x > 0 ? i - 1 : i] + a[i] + a[x < W - 1 ? i + 1 : i]) / 3; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; o[i] = (t[y > 0 ? i - W : i] + t[i] + t[y < H - 1 ? i + W : i]) / 3; }
    return o;
  };
  const bL = blur(Lq), bA = blur(Aq), bB = blur(Bq);
  const Te2 = (opt.te || 3) * (opt.te || 3), Ti2 = (opt.ti || 7) * (opt.ti || 7), ink = new Uint8Array(N);
  for (let y = 1; y < H - 1; y++) for (let x = 1; x < W - 1; x++) {
    const i = y * W + x, dl = 100 - bL[i], di = dl * dl + bA[i] * bA[i] + bB[i] * bB[i];
    if (di < Ti2) continue;
    let dx = bL[i + 1] - bL[i - 1], da = bA[i + 1] - bA[i - 1], db = bB[i + 1] - bB[i - 1];
    if (dx * dx + da * da + db * db > Te2) continue;
    dx = bL[i + W] - bL[i - W]; da = bA[i + W] - bA[i - W]; db = bB[i + W] - bB[i - W];
    if (dx * dx + da * da + db * db > Te2) continue;
    ink[i] = 1;
  }
  /* 4. erode (square element, two passes) so that thin printed lines disappear and only filled shapes remain */
  const re = Math.max(1, Math.round(2 * s));
  const erode = src => {
    const t = new Uint8Array(N), o = new Uint8Array(N);
    for (let y = 0; y < H; y++) { let run = 0; const row = y * W; for (let x = 0; x < W; x++) { run = src[row + x] ? run + 1 : 0; if (run > 2 * re) t[row + x - re] = 1; } }
    for (let x = 0; x < W; x++) { let run = 0; for (let y = 0; y < H; y++) { run = t[y * W + x] ? run + 1 : 0; if (run > 2 * re) o[(y - re) * W + x] = 1; } }
    return o;
  };
  const er = erode(ink);
  /* 5. connected components */
  const lab = new Int32Array(N), stack = new Int32Array(N), comps = [];
  for (let i0 = 0; i0 < N; i0++) {
    if (!er[i0] || lab[i0]) continue;
    const id = comps.length + 1; let sp = 0; stack[sp++] = i0; lab[i0] = id;
    let area = 0, x0 = W, x1 = 0, y0 = H, y1 = 0, sx = 0, sy = 0;
    while (sp) {
      const i = stack[--sp], y = (i / W) | 0, x = i - y * W;
      area++; sx += x; sy += y; if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      if (x > 0 && er[i - 1] && !lab[i - 1]) { lab[i - 1] = id; stack[sp++] = i - 1; }
      if (x < W - 1 && er[i + 1] && !lab[i + 1]) { lab[i + 1] = id; stack[sp++] = i + 1; }
      if (y > 0 && er[i - W] && !lab[i - W]) { lab[i - W] = id; stack[sp++] = i - W; }
      if (y < H - 1 && er[i + W] && !lab[i + W]) { lab[i + W] = id; stack[sp++] = i + W; }
    }
    comps.push({ id, area, x0, x1, y0, y1, cx: sx / area, cy: sy / area, bw: x1 - x0 + 1, bh: y1 - y0 + 1 });
  }
  /* 6. keep compact filled shapes of a similar size (the printed swatches) */
  const minD = Math.max(4, Math.round(5 * s)), maxD = 0.4 * W;
  let cand = comps.filter(c => c.area >= 20 && c.bw >= minD && c.bh >= minD && c.bw <= maxD && c.bh <= maxD && c.area / (c.bw * c.bh) >= 0.58 && c.bw / c.bh >= 0.34 && c.bw / c.bh <= 3);
  let kept = [];
  if (cand.length >= 3) {
    cand.forEach(c => { c.sz = Math.sqrt(c.area); });
    cand.sort((a, b) => a.sz - b.sz);
    let best = 0, bi = 0;
    for (let i = 0; i < cand.length; i++) {                      /* densest group of sizes: all within ×1.6 of the smallest of the group */
      let j = i; while (j < cand.length && cand[j].sz <= cand[i].sz * 1.6) j++;
      if (j - i > best || (j - i === best && cand[i].sz > cand[bi].sz)) { best = j - i; bi = i; }
    }
    let j = bi; while (j < cand.length && cand[j].sz <= cand[bi].sz * 1.6) j++;
    const grp = cand.slice(bi, j), msz = grp[grp.length >> 1].sz;
    kept = cand.filter(c => c.sz >= msz * 0.6 && c.sz <= msz * 1.7);
    /* drop shapes sitting inside / on top of another kept shape */
    kept.sort((a, b) => b.area - a.area);
    const out = [];
    for (const c of kept) if (!out.some(o => Math.abs(o.cx - c.cx) < 0.45 * Math.max(o.bw, c.bw) && Math.abs(o.cy - c.cy) < 0.45 * Math.max(o.bh, c.bh))) out.push(c);
    kept = out;
  }
  if (kept.length < 3) kept = [];
  /* 7. colour of each swatch = median of its (eroded) interior, in the corrected image */
  const med3 = arr => { arr.sort((a, b) => a - b); return arr[arr.length >> 1]; };
  const byId = new Map(kept.map(c => [c.id, { R: [], G: [], B: [], r: [], g: [], b: [] }]));
  if (kept.length) for (let i = 0; i < N; i++) {
    const l = lab[i]; if (!l) continue;
    const o = byId.get(l); if (!o) continue;
    o.R.push(nR[i]); o.G.push(nG[i]); o.B.push(nB[i]); o.r.push(R[i]); o.g.push(G[i]); o.b.push(B[i]);
  }
  const sw = kept.map(c => {
    const o = byId.get(c.id);
    return { cx: c.cx, cy: c.cy, rr: (Math.max(c.bw, c.bh) / 2) + re, hex: linHex(med3(o.R), med3(o.G), med3(o.B)), raw: linHex(med3(o.r), med3(o.g), med3(o.b)) };
  });
  /* 8. reading order: estimate the tilt of the rows, then group by row and sort left to right */
  if (sw.length > 1) {
    const ang = [], msz = sw.map(a => a.rr).sort((a, b) => a - b)[sw.length >> 1];
    for (const a of sw) {
      let nn = null, nd = 1e9;
      for (const b of sw) { const dx = b.cx - a.cx, dy = b.cy - a.cy; if (dx > msz * 0.8 && Math.abs(dy) < dx * 0.5 && dx < msz * 6 && dx < nd) { nd = dx; nn = b; } }
      if (nn) ang.push(Math.atan2(nn.cy - a.cy, nn.cx - a.cx));
    }
    let th = ang.length ? ang.sort((a, b) => a - b)[ang.length >> 1] : 0;
    if (Math.abs(th) > 0.35) th = 0;
    const co = Math.cos(th), si = Math.sin(th);
    sw.forEach(a => { a.u = a.cx * co + a.cy * si; a.v = -a.cx * si + a.cy * co; });
    sw.sort((a, b) => a.v - b.v);
    const rows = []; let cur = [sw[0]], mv = sw[0].v;
    for (let i = 1; i < sw.length; i++) {
      if (sw[i].v - mv < msz * 1.1) { cur.push(sw[i]); mv = (mv * (cur.length - 1) + sw[i].v) / cur.length; } else { rows.push(cur); cur = [sw[i]]; mv = sw[i].v; }
    }
    rows.push(cur);
    sw.length = 0; rows.forEach(r => { r.sort((a, b) => a.u - b.u); r.forEach(a => sw.push(a)); });
  }
  /* manual sampling (user taps on the photo): median colour of a small disc, same corrections */
  const rad = sw.length ? sw.map(a => a.rr).sort((a, b) => a - b)[sw.length >> 1] : 0.014 * W;
  const sample = (xn, yn, rn) => {
    const cx = Math.round(xn * (W - 1)), cy = Math.round(yn * (H - 1)), rr = Math.max(2, Math.round(rn != null ? rn * W : rad * 0.5));
    const a = [], b = [], c = [], r0 = [], g0 = [], b0 = [];
    for (let y = Math.max(0, cy - rr); y <= Math.min(H - 1, cy + rr); y++) for (let x = Math.max(0, cx - rr); x <= Math.min(W - 1, cx + rr); x++) {
      if ((x - cx) * (x - cx) + (y - cy) * (y - cy) > rr * rr) continue;
      const i = y * W + x; a.push(nR[i]); b.push(nG[i]); c.push(nB[i]); r0.push(R[i]); g0.push(G[i]); b0.push(B[i]);
    }
    if (!a.length) return null;
    return { hex: linHex(med3(a), med3(b), med3(c)), raw: linHex(med3(r0), med3(g0), med3(b0)) };
  };
  return {
    W, H, rad, sample,
    paper: linHex(p0[0], p0[1], p0[2]),
    swatches: sw.map(a => ({ x: (a.cx + 0.5) / W, y: (a.cy + 0.5) / H, r: a.rr / W, hex: a.hex, raw: a.raw }))
  };
}

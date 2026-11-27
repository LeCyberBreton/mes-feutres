/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file « Page A4 à colorier » : the straightening with the proportions of an A4 sheet (portrait or landscape).
 * The zone is then a rectangle of the photo: a drag inside moves it, a drag on a corner slides that corner
 * along the diagonal, the opposite corner staying in place. Corners in fractions of the photo, as `p.quad`.
 */

/** Width over height of the zone in each mode of the straightening (0 = free corners). */
const PA_WMODE = { free: 0, a4p: 210 / 297, a4l: 297 / 210 };

/** Smallest side of a locked zone, as a share of the smaller side of the photo. */
const PA_WMIN = 0.08;

/**
 * Width over height of the zone in a mode, or 0 when the corners are free.
 * @param {string} [m] - the mode: free, a4p or a4l
 * @returns {number}
 */
const paWRatio = m => PA_WMODE[m] || 0;

/**
 * The four corners of a rectangle given in photo pixels, as fractions (top left, top right, bottom right, bottom left).
 * @param {number} x0 - left
 * @param {number} y0 - top
 * @param {number} x1 - right
 * @param {number} y1 - bottom
 * @param {number} W - width of the photo
 * @param {number} H - height of the photo
 * @returns {number[]}
 */
function paRectQuad(x0, y0, x1, y1, W, H) {
  const a = Math.min(x0, x1) / W, b = Math.min(y0, y1) / H, c = Math.max(x0, x1) / W, d = Math.max(y0, y1) / H;
  return [a, b, c, b, c, d, a, d];
}

/**
 * The largest zone of ratio r centred in the box around four corners (the corners found, the whole photo…).
 * @param {number[]} q - corners in fractions
 * @param {number} W - width of the photo
 * @param {number} H - height of the photo
 * @param {number} r - width over height
 * @returns {number[]} the zone, in fractions
 */
function paRectFit(q, W, H, r) {
  const xs = [0, 2, 4, 6].map(i => Math.min(1, Math.max(0, q[i])) * W), ys = [1, 3, 5, 7].map(i => Math.min(1, Math.max(0, q[i])) * H);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), bw = Math.max(...xs) - x0, bh = Math.max(...ys) - y0;
  const m = PA_WMIN * Math.min(W, H), h = Math.max(m, Math.min(bh, bw / r, W / r, H)), w = h * r;
  const cx = Math.min(W - w / 2, Math.max(w / 2, x0 + bw / 2)), cy = Math.min(H - h / 2, Math.max(h / 2, y0 + bh / 2));
  return paRectQuad(cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2, W, H);
}

/**
 * Corner i of a zone dragged towards a point: it slides along the diagonal from the opposite corner, which
 * stays in place, so the proportions are kept; the zone stays inside the photo and does not become tiny.
 * @param {number[]} q - the zone, in fractions
 * @param {number} i - the corner dragged, 0 to 3
 * @param {number} fx - the point, in fractions of the width
 * @param {number} fy - the point, in fractions of the height
 * @param {number} W - width of the photo
 * @param {number} H - height of the photo
 * @returns {number[]} the new zone, in fractions
 */
function paRectDiag(q, i, fx, fy, W, H) {
  const j = (i + 2) % 4, ox = q[2 * j] * W, oy = q[2 * j + 1] * H;
  const dx = q[2 * i] * W - ox, dy = q[2 * i + 1] * H - oy, dd = dx * dx + dy * dy;
  if (!dd) return q.slice();
  let t = ((fx * W - ox) * dx + (fy * H - oy) * dy) / dd;
  const tx = dx > 0 ? (W - ox) / dx : ox / -dx, ty = dy > 0 ? (H - oy) / dy : oy / -dy;
  const lo = PA_WMIN * Math.min(W, H) / Math.min(Math.abs(dx), Math.abs(dy));
  t = Math.max(Math.min(lo, tx, ty), Math.min(t, tx, ty));
  return paRectQuad(ox, oy, ox + t * dx, oy + t * dy, W, H);
}

/**
 * A zone moved by (dx, dy), in fractions, without leaving the photo.
 * @param {number[]} q - the zone when the drag started
 * @param {number} dx - the move across
 * @param {number} dy - the move down
 * @returns {number[]} the zone moved
 */
function paRectMove(q, dx, dy) {
  const x = Math.min(1 - q[2], Math.max(-q[0], dx)), y = Math.min(1 - q[5], Math.max(-q[1], dy));
  return q.map((v, k) => v + (k % 2 ? y : x));
}

/**
 * Puts the corners of the sheet in step with its mode: a locked mode turns them into the largest zone that fits them.
 * @param {Object} p - the props of the sheet (wmode, quad, orig)
 */
function paWarpLock(p) {
  const r = paWRatio(p.wmode);
  if (!r || !p.orig) return;
  const [W, H] = mysSrcSize(p.orig);
  p.quad = paRectFit(p.quad, W, H, r);
}

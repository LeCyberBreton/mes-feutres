/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Connected zones (4-connectivity) of equal labels, by union-find labelling.
 */

/**
 * Split a label map into connected zones.
 * @param {Uint8Array} lab label per pixel
 * @param {number} w width
 * @param {number} h height
 * @returns {{zid: Int32Array, Z: number, area: Int32Array, lab: Uint8Array}} zone id per pixel,
 *   zone count, pixel count per zone and palette label per zone
 */
function mysFlood(lab, w, h) {
  const n = w * h, par = new Int32Array(n + 1), zid = new Int32Array(n);
  const find = (a) => {
    while (par[a] !== a) { par[a] = par[par[a]]; a = par[a]; }
    return a;
  };
  let next = 1;
  for (let y = 0, i = 0; y < h; y++) {
    for (let x = 0; x < w; x++, i++) {
      const l = lab[i];
      let id = 0;
      if (x > 0 && lab[i - 1] === l) id = zid[i - 1];
      if (y > 0 && lab[i - w] === l) {
        const t = zid[i - w];
        if (id === 0) id = t;
        else if (t !== id) {
          const a = find(id), b = find(t);
          if (a !== b) par[Math.max(a, b)] = Math.min(a, b);
        }
      }
      if (id === 0) { id = next; par[next] = next; next++; }
      zid[i] = id;
    }
  }
  const map = new Int32Array(next).fill(-1);
  let Z = 0;
  for (let i = 0; i < n; i++) {
    const r = find(zid[i]);
    if (map[r] < 0) map[r] = Z++;
    zid[i] = map[r];
  }
  const area = new Int32Array(Z), zl = new Uint8Array(Z);
  for (let i = 0; i < n; i++) { area[zid[i]]++; zl[zid[i]] = lab[i]; }
  return { zid, Z, area, lab: zl };
}

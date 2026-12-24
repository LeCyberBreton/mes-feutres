/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Normalise the user's marker collection into the form the colour stages need.
 */

/**
 * Keep the entries with a valid hex colour and add their RGB and Lab values.
 * @param {Array<{id?: *, name?: string, code?: string, hex: string, grp?: string}>} items owned
 *   markers (grp: "s" small zones or "b" large zones, in size mode)
 * @returns {Array<{id: *, name: string, hex: string, rgb: number[], lab: number[]}>} catalogue
 */
function mysCatalog(items) {
  const out = [];
  (items || []).forEach((it, i) => {
    const rgb = mysHexRgb(it && it.hex);
    if (!rgb) return;
    const hex = '#' + rgb.map((v) => (v < 16 ? '0' : '') + v.toString(16)).join('');
    out.push({
      id: it.id != null ? it.id : i,
      name: String(it.name || it.code || ''),
      hex,
      rgb,
      lab: mysLab(rgb[0], rgb[1], rgb[2]),
      grp: it.grp === 's' || it.grp === 'b' ? it.grp : '',
    });
  });
  return out;
}

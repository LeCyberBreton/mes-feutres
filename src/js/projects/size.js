/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file The mode « Par taille » of a project made from a photo: a range for the small areas of the
 * coloring, another for the large ones, from the size of each colour measured on a photo of the whole page.
 */

/** The threshold between a small and a large area, in mm² (a felt tip of about 5 mm covers it in a few strokes). */
const PJ_SIZE_TH = 200;

/**
 * The size settings of a project: its mode, its threshold, and the ranges of the small and of the large
 * areas (its choice when it is one of the ranges it combines, else gel for the small areas and the first
 * other one for the large ones).
 * @param {Object} p - the project (rp: {mode, th, sm, bg})
 * @returns {{mode: string, th: number, sm: string, bg: string}}
 */
function pjRp(p) {
  const r = (p && p.rp) || {}, ks = pjGroups(p), th = r.th > 0 ? r.th : PJ_SIZE_TH;
  const sm = ks.includes(r.sm) ? r.sm : (ks.includes('gel') ? 'gel' : ks[ks.length - 1]);
  return { mode: r.mode === 'size' ? 'size' : 'color', th, sm, bg: ks.includes(r.bg) && r.bg !== sm ? r.bg : ks.find(k => k !== sm) };
}

/**
 * Whether the project chooses its markers by size of area: that mode is chosen, two ranges are combined,
 * and it is a project made from a photo (a page made by the app already has one marker for each zone).
 * @param {Object} p - the project
 * @returns {boolean}
 */
const pjSizeOn = p => !!p && !p.a && pjRp(p).mode === 'size' && pjGroups(p).length >= 2;

/**
 * The size class of a colour of the project: what the person set ("s" small, "b" large), else what its
 * measured area says at the threshold, else "" (not measured).
 * @param {Object} p - the project
 * @param {Array} e - the colour: [hex, key, x, y, number, , class, area]
 * @returns {string} "s", "b" or ""
 */
function pjSizeClass(p, e) {
  if (e[6] === 's' || e[6] === 'b') return e[6];
  return typeof e[7] === 'number' ? (e[7] < pjRp(p).th ? 's' : 'b') : '';
}

/**
 * The kinds of markers proposed for one colour: only the range of its size class in the mode « Par
 * taille », all the ranges of the project otherwise (and for a colour that was not measured).
 * @param {Object} p - the project
 * @param {Array} e - the colour
 * @returns {string[]} values of MKINDS
 */
function pjEntryKinds(p, e) {
  const cls = pjSizeOn(p) ? pjSizeClass(p, e) : '';
  return cls ? [cls === 's' ? pjRp(p).sm : pjRp(p).bg] : pjGroups(p);
}

/**
 * Measures the size of the areas of each colour of a project on a photo of the whole coloring.
 * @param {Object} p - the project
 * @param {HTMLCanvasElement} cv - the photo
 * @returns {Array} the new list of colours: area in mm² added, the person's own choices of size cleared
 */
function pjSizeRead(p, cv) {
  const img = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height);
  const list = pjList(p), areas = detZoneSizes(img, list.map(e => String(e[0])));
  return list.map((e, i) => { const a = e.slice(0, 8); a[6] = ''; a[7] = areas[i] == null ? undefined : areas[i]; return a; });
}

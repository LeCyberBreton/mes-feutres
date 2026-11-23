/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file Leads as zones to colour: the ink areas keep their own outline and take the darkest marker.
 */

/**
 * The darkest marker of the collection (lowest L*): the one to colour the leads with.
 * @param {Array<{lab: number[]}>} cat catalogue from mysCatalog
 * @returns {number} its index in cat
 */
function mysPen(cat) {
  let best = 0;
  for (let j = 1; j < cat.length; j++) if (cat[j].lab[0] < cat[best].lab[0]) best = j;
  return best;
}

/**
 * Turn the ink zones into ordinary zones: mostly light-line pixels → the paper (mysPaper), else
 * the lead colour (mysPenAt); then place the numbers again, since the ink zones had none.
 * @param {Object} st state after the merge (zones, lab, pal, cat)
 */
function mysPenZones(st) {
  const z = st.zones, ink = mysInk(), lit = new Float32Array(z.Z), all = new Float32Array(z.Z);
  if (st.light) {
    for (let i = 0; i < st.lab.length; i++) {
      if (st.lab[i] !== ink) continue;
      all[z.zid[i]]++;
      lit[z.zid[i]] += st.light[i];
    }
  }
  const kind = (zi) => (st.light && lit[zi] > all[zi] / 2 ? mysPaper(st) : mysPenAt(st));
  const to = new Int32Array(z.Z).fill(-1);
  for (let i = 0; i < z.Z; i++) if (z.lab[i] === ink) to[i] = kind(i);
  for (let i = 0; i < z.Z; i++) if (to[i] >= 0) z.lab[i] = to[i];
  for (let i = 0; i < st.lab.length; i++) if (st.lab[i] === ink) st.lab[i] = z.lab[z.zid[i]];
  st.spots = mysSpots(st, z, mysPoles(st, z));
}

/**
 * Palette index of the lead colour (the darkest marker), added to the palette the first time.
 * @param {Object} st state (pal, cat); sets st.pen
 * @returns {number} index in st.pal
 */
function mysPenAt(st) {
  if (st.pen == null) {
    const pen = st.cat[mysPen(st.cat)];
    st.pen = st.pal.indexOf(pen);
    if (st.pen < 0) {
      st.pen = st.pal.length;
      st.pal.push(pen);
    }
  }
  return st.pen;
}

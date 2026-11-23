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
 * Turn the ink zones into ordinary zones of the lead colour (added at the end of the palette when
 * it is not already in it), then place the numbers again, since the ink zones had none.
 * @param {Object} st state after the merge (zones, lab, pal, cat)
 */
function mysPenZones(st) {
  const z = st.zones, ink = mysInk(), pen = st.cat[mysPen(st.cat)];
  let k = st.pal.indexOf(pen);
  if (k < 0) {
    k = st.pal.length;
    st.pal.push(pen);
  }
  for (let i = 0; i < z.Z; i++) if (z.lab[i] === ink) z.lab[i] = k;
  for (let i = 0; i < st.lab.length; i++) if (st.lab[i] === ink) st.lab[i] = k;
  st.pen = k;
  st.spots = mysSpots(st, z, mysPoles(st, z));
}

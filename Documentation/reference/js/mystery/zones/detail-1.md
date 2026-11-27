# js / mystery / zones

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [zones](index.md)

### `adjacent.js`

Zone adjacency: shared border length between every pair of neighbouring zones.

- **`mysAdj(zid, Z, w, h)`** → `Map<number, number>` — Count the pixel pairs shared by each pair of zones.
  - `zid` `Int32Array` — zone id per pixel
  - `Z` `number` — number of zones
  - `w` `number` — width
  - `h` `number` — height

### `apply.js`

Merge the listed zones into their most similar neighbour and relabel the map.

- **`mysApplyMerge(st, z, todo)`** → `number` — Give every listed zone the palette label of the neighbour it resembles most. Cost = colour distance / (0.25 + share of the zone border). A zone that received another zone is locked for this pass; chains of merges settle over the next passes. A zone walled in by light lines only (no colour neighbour) opens its walls instead (mysUnwall).
  - `st` `Object` — state (lab, w, h, pal, pde)
  - `z` `Object` — zones from mysFlood
  - `todo` `number[]` — zone ids to merge, smallest first

### `unwall.js`

Open the light lines around a zone that they wall in on every side when the zone has no room for its number. The strings and frets of a guitar neck make such cells: without this the cell became a line too, then a white patch of paper. Opened, it joins the cells beyond the line.

- **`mysUnwall(st, z, open)`** → `number` — Give the light-line pixels next to the listed zones the label of the nearest zone pixel, so the next flood joins each listed zone with what lies beyond its walls.
  - `st` `Object` — state (lab, w, h, o, plan); lab is modified in place
  - `z` `Object` — zones from mysFlood (zid matching the zones listed)
  - `open` `number[]` — walled zones without room

### `spots.js`

Where a zone number fits: exact box test on the distance map, with clearance.

- **`mysBoxOk(st, z, i, q)`** → `boolean` — Test the whole number box around (cx, cy): every pixel must belong to zone i and keep the clearance `c` (grid pixels) from any border.
  - `st` `Object` — state (w, h, dist)
  - `z` `Object` — zones from mysFlood
  - `i` `number` — zone id
  - `q` `number[]` — [cx, cy, halfWidth, halfHeight, clearance] in grid pixels
- **`mysScales(o)`** → `number[]` — Number scales tried, largest first: 1, then down to digitMinMm / digitMm in two steps.
  - `o` `Object` — options (digitMm, digitMinMm)
- **`mysSpotAt(st, z, pk, i, k)`** → `number` — Where a number of scale k fits in zone i: the pole when a circle fits, else the first of nine nearby centres where the exact box fits, else -1.
  - `st` `Object` — state (o, plan, w, dist)
  - `z` `Object` — zones
  - `pk` `{r: Float32Array, at: Int32Array}` — poles
  - `i` `number` — zone
  - `k` `number` — digit scale
- **`mysSpots(st, z, pk)`** → `Int32Array` — Number position of every zone, trying smaller digits (mysScales) when the full size fits nowhere.
  - `st` `Object` — state (o, plan, w, dist)
  - `z` `Object` — zones from mysFlood
  - `pk` `{r: Float32Array, at: Int32Array}` — poles from mysPeaks

### `thin.js`

Remove the parts of zones that are too thin to colour (morphological opening).

- **`mysFill(lab, known, w, h)`** — Give every unknown pixel the label of the nearest known pixel (breadth-first growth).
  - `lab` `Uint8Array` — labels, modified in place
  - `known` `Uint8Array` — 1 where the label can be trusted, modified in place
  - `w` `number` — width
  - `h` `number` — height
- **`mysThin(st)`** → `boolean` — Opening of every zone by a disc of radius minWidth / 2: pixels not covered by any disc that fits inside their zone go to the nearest zone that does cover them. Thin tails, slivers and double lines vanish; shapes made of wide parts keep their outline.
  - `st` `Object` — state (lab, w, h, dist, o, plan); dist must match lab

### `merge.js`

Remove the zones that cannot carry a number: too small or too thin.

- **`mysSmall(z, spots, st)`** → `number[]` — List the zones to merge: area below the minimum, or no spot where the number fits.
  - `z` `Object` — zones from mysFlood
  - `spots` `Int32Array|null` — number position per zone (-1 = none); null = area test only
  - `st` `Object` — state (plan)
- **`mysPoles(st, z)`** → `{r: Float32Array, at: Int32Array}` — Distance map (kept in st.dist) and pole of every zone.
  - `st` `Object` — state
  - `z` `Object` — zones from mysFlood
- **`mysMergeLoop(st)`** — Merge until every zone has a number spot. The first two passes only look at the area (most zones are noise specks, no distance map needed); later passes use the exact box test. Leaves st.zones, st.dist and st.spots describing the final label map.
  - `st` `Object` — state (lab, w, h, o, plan, pal, pde)
- **`mysMerge(st)`** — Clean the zones: merge the small ones, cut the thin parts, merge again.
  - `st` `Object` — state (see mysMergeLoop)

### `compact.js`

Palette bookkeeping around the merge step.

- **`mysPalDe(st)`** — Pairwise CIEDE2000 distances between the palette colours (stored as st.pde, k x k).
  - `st` `Object` — state with `pal`
- **`mysCompact(st)`** — Drop the palette colours that no zone uses any more and renumber the labels.
  - `st` `Object` — state (lab, zones, pal)

### `cells.js`

Mystery cut, the cells: a jittered Voronoi tiling and the zones it makes with the colour zones (each cell keeps the colour of the zone it comes from).


[← index.md](index.md) · [detail-2.md →](detail-2.md)

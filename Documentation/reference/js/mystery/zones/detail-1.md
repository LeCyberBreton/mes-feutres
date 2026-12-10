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

- **`mysApplyMerge(st, z, todo)`** → `{n: number, zl: Uint8Array, adj: Map, open: number}` — Give every listed zone the palette label of the neighbour it resembles most. Cost = colour distance / (0.25 + share of the zone border). A zone that received another zone is locked for this pass; chains of merges settle over the next passes. A zone walled in by light lines only (no colour neighbour) opens its walls instead (mysUnwall).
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

### `rezone.js`

After a merge pass, the zones and the distance map are brought up to date where the page changed instead of over the whole grid; the result is the one mysFlood and mysDist would give.

- **`mysRezone(z, zl, adj, w)`** → `{z: Object, up: Int32Array, boxes: number[][]}` — Zones after a merge pass: touching zones that now have the same colour become one (union of the zone graph instead of every pixel). The new zone takes the smallest old id, so the numbers keep the raster order of mysFlood. `z.zid` is renumbered in place.
  - `z` `Object` — zones before the pass (mysFlood)
  - `zl` `Uint8Array` — new colour per old zone
  - `adj` `Map<number, number>` — touching pairs of mysAdj (key a * Z + b)
  - `w` `number` — width

### `distpatch.js`

The distance map after a merge pass, computed again only near the zones that changed, with a proof for every value kept (else the caller computes the whole map with mysDist).

- **`mysPatchJobs(st, r, rad)`** → `number[][]` — Rectangles to compute again: around each box of mysRezone, the window where a distance may change (its free radius D plus one pixel) and a crop twice as wide; touching crops are joined.
  - `st` `Object` — state (w, h)
  - `r` `Object` — result of mysRezone
  - `rad` `Float32Array` — free radius per old zone (mysPeaks r)
- **`mysDistPatch(st, r, rad)`** → `boolean` — Bring st.dist up to date after mysRezone. Borders only disappear in a pass, inside the boxes of the zones that changed colour (one pixel around), and the nearest border of a pixel is always one of its own zone: so a distance only changes within the free radius of such a box, in its zone. Each window is computed again on its crop; a value is kept only when no border outside the crop could be nearer. Too large crops, or a value that cannot be proved: nothing decided.
  - `st` `Object` — state (w, h, dist for the zones before the pass)
  - `r` `Object` — result of mysRezone
  - `rad` `Float32Array` — free radius per old zone (mysPeaks r)

### `merge.js`

Remove the zones that cannot carry a number: too small or too thin.


[← index.md](index.md) · [detail-2.md →](detail-2.md)

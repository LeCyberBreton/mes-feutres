# js / mystery / zones

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [zones](index.md)

### `merge.js` (continued)

- **`mysSmall(z, spots, st)`** → `number[]` — List the zones to merge: area below the minimum, or no spot where the number fits.
  - `z` `Object` — zones from mysFlood
  - `spots` `Int32Array|null` — number position per zone (-1 = none); null = area test only
  - `st` `Object` — state (plan)
- **`mysPoles(st, z)`** → `{r: Float32Array, at: Int32Array}` — Distance map (kept in st.dist) and pole of every zone.
  - `st` `Object` — state
  - `z` `Object` — zones from mysFlood
- **`mysAfterMerge(st, z, pk, m)`** → `Array` — Zones and poles after a merge pass. Without opened walls, mysRezone and mysDistPatch only redo what changed (same values as mysFlood and mysDist); the poles are found again on the new map.
  - `st` `Object` — state
  - `z` `Object` — zones before the pass
  - `pk` `?Object` — their poles (st.dist matches them), or null
  - `m` `Object` — result of mysApplyMerge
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

- **`mysCells(w, h, c, seed)`** → `{cell: Int32Array, n: number}` — Voronoi cells of seeds on a jittered square grid (spacing c pixels, fixed pseudo-random seed, so the same photo always gives the same page), measured in a gently waved plane so that the cell borders curve like the colour borders and cannot be told apart from them.
  - `w` `number` — width
  - `h` `number` — height
  - `c` `number` — spacing in pixels
  - `seed` `number` — another tiling for another seed (0 by default)
- **`mysSubZones(key, parent, plab, w, h)`** → `Object` — Zones from a key per pixel; each new zone keeps the colour of its parent zone.
  - `key` `Int32Array` — key per pixel (pixels with the same key, touching, form a zone)
  - `parent` `Int32Array` — parent zone per pixel
  - `plab` `Uint8Array` — colour of every parent zone
  - `w` `number` — width
  - `h` `number` — height

### `split.js`

Mystery cut: every colour zone is cut into cells of about `cellMm`, so the outlines no longer show the picture; neighbouring cells often carry the same number.

- **`mysSplit(st)`** — Cut every zone into cells, then give each cell too small for its number to a neighbour cell of the same zone (mysSplitTargets), until every cell has its number.
  - `st` `Object` — state after the merge (zones, w, h, o, plan); st.zones and st.spots change
- **`mysSplitTargets(z, spots, w, h)`** → `Int32Array|null` — For each cell without a number spot, the sibling cell (same parent) that is small and shares a long border (least area / border), so cells stay close to their nominal size; a cell only goes to another cell without a spot when that one is larger, so no move goes round in a circle.
  - `z` `Object` — cells from mysSubZones
  - `spots` `Int32Array` — spot per cell
  - `w` `number` — width
  - `h` `number` — height
- **`mysSplitBig(z, key, z0, w, h, c)`** → `Object` — Cut again, with a finer tiling, every cell larger than 1.5 times the nominal c x c (the waves and the jitter stretch some cells): no cell much bigger than asked gives the picture away.
  - `z` `Object` — cells from mysSubZones
  - `key` `Int32Array` — key per pixel, rewritten
  - `z0` `Object` — colour zones (zid, lab)
  - `w` `number` — width
  - `h` `number` — height
  - `c` `number` — nominal cell size in pixels


[← detail-1.md](detail-1.md)

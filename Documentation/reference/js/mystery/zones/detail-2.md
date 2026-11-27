# js / mystery / zones

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [zones](index.md)

### `cells.js` (continued)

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

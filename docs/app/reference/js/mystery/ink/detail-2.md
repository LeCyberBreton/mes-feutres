# js / mystery / ink

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [ink](index.md)

### `skel.js` (continued)

- **`mysSkelCorners(s, w, h)`** — Remove the corner pixel of every staircase step (a pixel with exactly one horizontal and one vertical neighbour): the two neighbours stay joined diagonally, and the line is 1 pixel wide.
  - `s` `Uint8Array` — skeleton, modified in place
  - `w` `number` — width
  - `h` `number` — height
- **`mysSkeleton(mask, w, h)`** → `Uint8Array` — Thin a mask to a 1 pixel wide centre line.
  - `mask` `Uint8Array` — 1 where there is ink
  - `w` `number` — width
  - `h` `number` — height

### `walk.js`

Walk a 1 pixel wide skeleton into chains of vertices.

- **`mysSkelNb(s, i, w, h)`** → `number[]` — Set neighbours (8-connected) of a pixel, the 4-connected ones first.
  - `s` `Uint8Array` — skeleton
  - `i` `number` — pixel index
  - `w` `number` — width
  - `h` `number` — height
- **`mysSkelFollow(s, seen, a, w, h)`** → `number[]` — Follow the line from pixel `a`, marking what it passes. At a fork it takes the first free neighbour; the other branches are walked later from their own end. When the line stops next to an already walked pixel, that pixel is added so that branches stay joined.
  - `s` `Uint8Array` — skeleton
  - `seen` `Uint8Array` — visited flags, updated
  - `a` `number` — start pixel
  - `w` `number` — width
  - `h` `number` — height
- **`mysSkelChains(s, w, h)`** → `Array<{pts: Float32Array, closed: boolean}>` — Chains of a skeleton as the trace stage makes them ({pts, closed}), vertices at pixel centres. Lines start at their ends first, then wherever pixels are left (loops, inner branches).
  - `s` `Uint8Array` — skeleton
  - `w` `number` — width
  - `h` `number` — height

### `pen.js`

Leads as zones to colour: the ink areas keep their own outline and take the darkest marker.

- **`mysPen(cat)`** → `number` — The darkest marker of the collection (lowest L*): the one to colour the leads with.
  - `cat` `Array<{lab: number[]}>` — catalogue from mysCatalog
- **`mysPenZones(st)`** — Turn the ink zones into ordinary zones: mostly light-line pixels → the paper (mysPaper), else the lead colour (mysPenAt); then place the numbers again, since the ink zones had none.
  - `st` `Object` — state after the merge (zones, lab, pal, cat)
- **`mysPenAt(st)`** → `number` — Palette index of the lead colour (the darkest marker), added to the palette the first time.
  - `st` `Object` — state (pal, cat); sets st.pen

### `stage.js`

The ink stage: find the lead lines, hide them from the colour stages, wall the zones with them, then draw the lines that no zone border already covers.

- **`mysStInk(st)`** — Detect the ink (st.ink) and replace those pixels, and the ring around them, by the colour of the nearest clean pixel, so that lines never take a place in the palette and never tint the zones. Does nothing when the option `ink` is off.
  - `st` `Object` — state (grid, o, plan)
- **`mysInkStamp(st)`** — Give the ink pixels the reserved label, so the zones are cut along the lines.
  - `st` `Object` — state (lab, ink)
- **`mysInkSettle(st)`** — After the merge: the ink pixels join the nearest zone, so every border falls in the middle of its line. Ink zones stay in the list with their reserved label (they have no pixel left, no number).
  - `st` `Object` — state (zones, lab, ink, w, h)
- **`mysInkChains(st)`** → `Array<{pts: Float32Array, closed: boolean}>` — Lines that no zone border draws: the centre line of the ink, cut where a border runs within one pixel (the border is drawn in the middle of the line already, a second stroke would double it).
  - `st` `Object` — state (ink, zones, w, h, plan, o)


[← detail-1.md](detail-1.md)

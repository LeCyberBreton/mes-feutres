# js / mystery / ink

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [ink](index.md)

### `pen.js` (continued)

- **`mysPenZones(st)`** — Turn the ink zones into ordinary zones of the lead colour (added at the end of the palette when it is not already in it), then place the numbers again, since the ink zones had none.
  - `st` `Object` — state after the merge (zones, lab, pal, cat)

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

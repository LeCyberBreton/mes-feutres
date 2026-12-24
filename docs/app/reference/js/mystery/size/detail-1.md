# js / mystery / size

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [size](index.md)

### `twin.js`

Size mode: the marker of the other group that is the closest to a palette colour.

- **`mysTwin(st, c)`** → `?Object` — The marker of the other group (small zones / large zones) closest to a palette entry, by CIEDE2000.
  - `st` `Object` — state (cat: catalogue entries, each with a group `grp`: "s" or "b")
  - `c` `{grp: string, lab: number[]}` — a palette entry

### `apply.js`

Size mode: each zone is coloured with a marker of the group that suits its size (small zones: one range, large zones: another), by swapping palette entries for their twin.

- **`mysSizeOn(st)`** → `boolean` — Whether the size mode is on for this run: a threshold and markers of both groups.
  - `st` `Object` — state (o.sizeTh, cat)
- **`mysSizeInit(st)`** — Remember the colouring of the zones as the palette stage left it, and the size of each zone in mm² (the size of the shape before the mystery cut, for a cell). Call once the zones are final.
  - `st` `Object` — state after the merge and the cut; st.sz is set when size mode is on
- **`mysSizeApply(st, th)`** — Colour the zones for a size threshold (mm²): a zone smaller than it takes a marker of the small-zones group, any other a marker of the large-zones group. A palette colour whose zones all need the other group changes its marker; one with both sizes gets a second entry (while the palette has room). Starts again from the colouring of mysSizeInit, so the threshold can change.
  - `st` `Object` — state with st.sz
  - `th` `number` — size threshold in mm²
- **`mysSizeFinish(st, pal, lab)`** — Keep the palette entries that a zone (or the lead, or the paper) still uses, renumber the labels and write them to the zones and to the pixels.
  - `st` `Object` — state
  - `pal` `Array` — the palette before clean-up
  - `lab` `Uint8Array` — the colour of each zone

### `preview.js`

Size mode: the size of the zone under each point of the drawing, at a small scale, so a threshold can be tried (and the small zones hatched) without computing the page again.

- **`mysSizePreview(st)`** → `{w: number, h: number, mm2: Float32Array, zones: Float32Array}` — The size (mm²) of the zone under every point of the drawing, at most 480 points wide (no colour: the page stays a surprise), and the size of every zone that carries a marker.
  - `st` `Object` — state with st.sz


[← index.md](index.md)

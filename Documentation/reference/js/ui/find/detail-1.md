# js / ui / find

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [find](index.md)

### `results.js`

The list of closest markers to the chosen colour.

- **`findResults(L)`** — Fills the list of the markers closest to the chosen colour.
  - `L` `Layer` — the sheet (layer) the function works on

### `range.js`

The « Par gamme » view of « Trouver par couleur »: the closest marker of every range, with the filters of exactness, ownership and kind.

- **`RANGE_LEVELS`** — The largest colour distance (CIEDE2000) of each level of the exactness filter: almost identical, very close, close, roughly.
- **`rangeGroups(hex, o)`** → `Array<{P: Product, items: Array<{m: Marker, d: number}>}>` — The closest markers of every range (product) to a colour, the ranges in the order of their best match.
  - `hex` `string` — the colour, "RRGGBB"
  - `o` `{max: number, own: string, skip?: string, kind?: string}` — max: largest distance; own: "all", "mine" (only what you still have) or "buy" (only the sets you do not have); skip: a marker key to leave out; kind: a kind of marker
- **`rangeKinds()`** → `string[]` — The kinds of marker that appear in the ranges: those of your sets and of the sets you could buy.
- **`rangeCell(x)`** → `string` — One marker of a range: its dot, its set and how close it is; a marker of a set you do not have opens the purchase menu.
  - `x` `{m: Marker, d: number}` — the marker and its distance
- **`rangeControlsHTML(L)`** → `string` — The three groups of buttons above the ranges: what to look at, how exact, and which kind of marker.
  - `L` `Layer` — the sheet « find »
- **`findRangeHTML(L)`** → `string` — The « Par gamme » view: the controls, then each range with its closest markers.
  - `L` `Layer` — the sheet « find » (props.hex is a valid colour)


[← index.md](index.md)

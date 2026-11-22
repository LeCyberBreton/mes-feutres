# js / model

[Reference](../../index.md) › [js](../index.md) › [model](index.md)

### `notes.js` (continued)


### `nearest.js`

Nearest markers to a colour across every set (CIEDE2000) and the wording of the distance.

- **`colIndex()`** → `Array<{m: Marker, lab: number[]}>` — Index of every marker that has a colour, with its Lab value (cached in M.idx).
- **`nearest(hex, o)`** → `Array<{m: Marker, d: number}>` — The markers closest to a colour (CIEDE2000), nearest first.
  - `hex` `string` — colour as "RRGGBB" (no #)
  - `o` `{skip?: string, stock?: boolean, kind?: string, max?: number, n?: number}` — skip: a key to leave out; stock: only markers you still have; kind: only markers of that kind (see MKINDS); max: largest distance; n: how many (default 5)
- **`closeWord(d)`** → `string` — The word for a colour distance, from « Quasi identique » to « Différent ».
  - `d` `number` — CIEDE2000 distance

### `filter.js`

filtered(): the markers of a set that match a filter, a search text, a colour family and a sort order.

- **`filtered(set, f, q, sort, fam)`** → `Marker[]` — The markers of a set that pass a filter, a search text and a colour family, in number or hue order.
  - `set` `MarkerSet` — the set
  - `f` `string` — all | out | res | buy | nocol | fav | note
  - `q` `string` — search text
  - `sort` `string` — "num" or "hue"
  - `fam` `string` — colour family id, or ""


[← detail-1.md](detail-1.md)

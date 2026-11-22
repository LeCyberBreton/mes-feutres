# js / model

[Reference](../../index.md) › [js](../index.md) › [model](index.md)

### `build.js`

buildModel(): catalogue + user changes -> products, sets and their numbers.

- **`M`** — The model: every product with its sets (see types/model.js) and lookup maps by id.
- **`buildModel()`** → `{prods: Product[], pmap: Object, smap: Object}` — Builds the model from the catalogue and the changes of the person (renamed products, added, hidden or removed sets and numbers).

### `spec.js`

parseSpec(): reads a list of marker numbers such as « 1-120, 130 ».

- **`parseSpec(str)`** → `{list: string[], errors: string[]}` — Reads a list of marker numbers: "1-120", "001-010, 013-188", "5, 8, 12", "BG101". Duplicates are dropped.
  - `str` `string` — the typed list

### `marker.js`

A marker's full information (stock, colour, favourite, note) and the lookup by layer or key.

- **`mInfo(set, num)`** → `Marker` — Everything known about one marker: stock, colour (the person's own first), favourite and note.
  - `set` `MarkerSet` — the set
  - `num` `string` — number on the cap
- **`markerOf(L)`** → `?Marker` — The marker shown by a marker or colour sheet, or null when it no longer exists.
  - `L` `Layer` — the sheet (layer) the function works on
- **`markerByKey(key)`** → `?Marker` — The marker of a "setId:number" key, or null.
  - `key` `string` — "setId:number"

### `stats.js`

Counters of a set and of the whole collection.

- **`setStats(set)`** → `Object` — Counters of a set (épuisés, reserve, pieces, to buy, colours known, favourites, notes), cached on the set until the next rebuild.
  - `set` `MarkerSet` — the set
- **`totals()`** → `Object` — Counters of the whole collection.

### `names.js`

Display names of a set.

- **`shortName(n)`** → `string` — A set name without the word « couleurs » ("72 couleurs" gives "72").
  - `n` `string` — set name
- **`setFull(s)`** → `string` — Full set label: "72 couleurs · Glitter color (pailleté) · SG".
  - `s` `MarkerSet`
- **`setShort(s)`** → `string` — Short set label: "72 · Glitter color (pailleté) · SG".
  - `s` `MarkerSet`

### `stock.js`

Stock patches: reserve, épuisé, buy later.

- **`stockPart(key, r, o, b)`** → `Patch` — The patch for one marker's stock; leaving the shopping list also forgets the quantity that was set there.
  - `key` `string` — "setId:number"
  - `r` `number` — reserve
  - `o` `boolean` — épuisé
  - `b` `boolean` — buy later
- **`setStock(key, r, o, b, msg)`** — Changes the stock of a marker; with a message the change can be undone.
  - `key` `string` — "setId:number"
  - `r` `number` — reserve
  - `o` `boolean` — épuisé
  - `b` `boolean` — buy later
  - `msg` `string` — message (none: no undo)

### `notes.js`

Favourites and notes (S.m) and the note being typed.

- **`NOTE_MAX`** — Longest note kept, in characters.
- **`mkNote(v)`** → `string` — A note limited to NOTE_MAX characters ("" for anything that is not text).
  - `v` `*` — the value
- **`setFav(key, on, msg)`** — Sets or clears the favourite star of a marker.
  - `key` `string` — "setId:number"
  - `on` `boolean` — the new state
  - `msg` `string` — message (none: no undo)
- **`NOTE`** — The note being typed: marker key, text and save timer.
- **`noteSave(key, text)`** — Saves a note (trimmed) when it differs from the stored one.
  - `key` `string` — "setId:number"
  - `text` `string` — the note
- **`noteFlush()`** — Saves the note being typed at once (field left, card closed) and writes to storage.

### `nearest.js`

Nearest markers to a colour across every set (CIEDE2000) and the wording of the distance.

- **`colIndex()`** → `Array<{m: Marker, lab: number[]}>` — Index of every marker that has a colour, with its Lab value (cached in M.idx).
- **`nearest(hex, o)`** → `Array<{m: Marker, d: number}>` — The markers closest to a colour (CIEDE2000), nearest first.
  - `hex` `string` — colour as "RRGGBB" (no #)
  - `o` `{skip?: string, stock?: boolean, max?: number, n?: number}` — skip: a key to leave out; stock: only markers you still have; max: largest distance; n: how many (default 5)
- **`closeWord(d)`** → `string` — The word for a colour distance, from « Quasi identique » to « Différent ».
  - `d` `number` — CIEDE2000 distance


[← index.md](index.md) · [detail-2.md →](detail-2.md)

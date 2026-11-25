# js / model

[Reference](../../index.md) › [js](../index.md) › [model](index.md)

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
  - `o` `{skip?: string, stock?: boolean, kind?: string, kinds?: string[], type?: string, notType?: string, pool?: string, max?: number, n?: number}` — skip: a key to leave out; stock: only markers you still have; kind: only markers of that kind (see MKINDS); kinds: only markers of one of these kinds; type: only markers of sets of that type (see MTYPES); notType: leave out the markers of sets of that type; pool: "own" (your sets, the default), "gone" (the sets you do not have: what you could buy) or "all"; max: largest distance; n: how many (default 5)
- **`closeWord(d)`** → `string` — The word for a colour distance, from « Quasi identique » to « Différent ».
  - `d` `number` — CIEDE2000 distance

### `gone.js`

The sets that are not in the collection (taken out by the person): what they are, and their markers with a colour.

- **`goneProduct(pid)`** → `Product` — The product of a set that is no longer in the collection: the live product when there is one, otherwise a stand-in built from the catalogue and the changes of the person (name, kind of marker).
  - `pid` `string` — product id
- **`goneSets()`** → `MarkerSet[]` — Every set taken out of the collection, catalogue sets and sets the person had added, in catalogue order (cached in M.gone). They are built like the sets of the model and carry gone: true.
- **`goneIndex()`** → `Array<{m: Marker, lab: number[]}>` — The markers of the catalogue sets that are not in the collection and that have a colour, with their Lab value (cached in M.gidx): what you could buy.
- **`deletePatch(set)`** → `Patch` — The patch that takes a set out of the collection; when it is the last set of its product, the product goes too.
  - `set` `MarkerSet` — a set of the collection
- **`restorePatch(set)`** → `Patch` — The patch that puts a removed set back (and its product, when the product had gone with it, and out of the list of sets to buy).
  - `set` `MarkerSet` — a set from goneSets()
- **`setProjects(set)`** → `number` — How many projects have picked a marker of a set by hand (they will have to pick another one when the set goes).
  - `set` `MarkerSet` — the set

### `wish.js`

The sets to buy: catalogue sets that are not in the collection and that the person put on the shopping list.

- **`inWish(sid)`** → `boolean` — Whether a set is on the list of sets to buy.
  - `sid` `string` — set id
- **`wishSets()`** → `MarkerSet[]` — The sets on the shopping list, in catalogue order: sets of the catalogue that are not in the collection (a set that came back, or a custom set, no longer counts).

### `filter.js`

filtered(): the markers of a set that match a filter, a search text, a colour family and a sort order.

- **`filtered(set, f, q, sort, fam)`** → `Marker[]` — The markers of a set that pass a filter, a search text and a colour family, in number or hue order.
  - `set` `MarkerSet` — the set
  - `f` `string` — all | out | res | buy | nocol | fav | note
  - `q` `string` — search text
  - `sort` `string` — "num" or "hue"
  - `fam` `string` — colour family id, or ""


[← detail-1.md](detail-1.md)

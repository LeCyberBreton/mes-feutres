# js / model

[Reference](../../index.md) › [js](../index.md) › [model](index.md)

### `build.js`

buildModel(): catalogue + user changes -> products, sets and their numbers.

- **`M`** — The model: every product with its sets (see types/model.js) and lookup maps by id.
- **`buildModel()`** → `{prods: Product[], pmap: Object, smap: Object}` — Builds the model from the catalogue and the changes of the person (renamed products, their kind of marker, added, hidden or removed sets and numbers).

### `set.js`

makeSet(): one set of the model, from its catalogue entry and the changes the person made to it.

- **`makeSet(ev, id, name, nums, o)`** → `MarkerSet` — Builds a set of the model: its name, its numbers (the typed list without the hidden ones) and its colours.
  - `ev` `Object` — the changes of the person to this set (entry of S.e, possibly empty): name n, numbers u, hidden numbers x, type t
  - `id` `string` — set id
  - `name` `string` — the name the set has in the catalogue (or when it was added)
  - `nums` `string` — the numbers as typed in the catalogue (or when it was added)
  - `o` `{product: Product, colors?: Object, est?: string[], tag?: string, src?: string, type?: string, custom?: boolean}` — its product and what the catalogue says about it

### `types.js`

The types of set (standard, glitter, metallic…): what a set is made of, apart from its kind of marker.

- **`MTYPES`** — The types every device knows, in the order they are offered; the person can add others (S.t).
- **`TYPE_GLIT`** — The type that is kept apart from the others in a coloring: glitter markers are never proposed by themselves.
- **`customTypes()`** → `string[]` — The types of set the person added and did not delete.
- **`typeIds()`** → `string[]` — Every type that can be given to a set: the standard ones, then the person's own.
- **`typeName(id)`** → `string` — The name of a type of set, as it is offered to choose from.
  - `id` `string` — a type id
- **`typeOptions()`** → `Array<Array<string>>` — The types as the choices of a form.
- **`setTypeOf(chosen, dflt)`** → `string` — The type of a set: the one the person chose, else the one of the catalogue, else standard.
  - `chosen` `string` — the person's choice (field t of the set), may be empty
  - `dflt` `string` — the type in the catalogue
- **`isGlit(m)`** → `boolean` — Whether a marker comes from a glitter set.
  - `m` `Marker` — the marker (see mInfo)
- **`typeCounts()`** → `Object<string, number>` — How many markers with a known colour have each type, as {type: count}.

### `kinds.js`

The kinds of marker (acrylic, alcohol, gel, other): a project proposes only one kind, never a mix.

- **`MKINDS`** — The kinds of marker, in the order they are offered. A product has one; the person can change it.
- **`kindLabel(k)`** → `string` — The name of a kind of marker, as it is offered to choose from.
  - `k` `string` — a value of MKINDS
- **`kindOptions()`** → `Array<Array<string>>` — The kinds of marker as the choices of a form.
- **`kindGuess(text)`** → `string` — The kind that a product name tells: alcohol, acrylic or gel; nothing when the name does not say.
  - `text` `string` — the name or the brand, as typed
- **`kindStats()`** → `Object<string, {n: number, have: number}>` — How many markers with a known colour each kind has, and how many of them you still have, as {kind: {n, have}}; only the kinds that have some are listed (cached in M.kst).
- **`kindOf(chosen, dflt)`** → `string` — The kind of a product: the one the person chose, else the default one (the catalogue's, or what the name of a product the person added says), else "other".
  - `chosen` `string` — the person's choice (field k of the product), may be empty
  - `dflt` `string` — the kind in the catalogue, or guessed from the name

### `spec.js`

parseSpec(): reads a list of marker numbers such as « 1-120, 130 ».

- **`specTidy(str)`** → `string` — The text tidied before it is cut into pieces: spaces around the dash of a range are dropped (« 1 - 120 » is « 1-120 ») and letters typed apart from their number join it (« BG 101 » is « BG101 »).
  - `str` `string` — the typed list
- **`specRange(t)`** → `?string[]` — The numbers of one range: « 1-120 », « 001-010 » (the zeros kept), « BG101-BG110 » (the same letters on both ends).
  - `t` `string` — one piece of the list
- **`parseSpec(str)`** → `{list: string[], errors: string[]}` — Reads a list of marker numbers: "1-120", "001-010, 013-188", "5, 8, 12", "BG101", "BG101-BG120". Duplicates are dropped.
  - `str` `string` — the typed list

### `marker.js`

A marker's full information (stock, colour, favourite, note) and the lookup by layer or key.

- **`mInfo(set, num)`** → `Marker` — Everything known about one marker: stock, whether it is on the shopping list, colour (the person's own first), favourite and note.
  - `set` `MarkerSet` — the set
  - `num` `string` — number on the cap
- **`kSkip(key)`** → `boolean` — True when an épuisé marker was taken off the shopping list (S.k.x): the person does not want to buy it again.
  - `key` `string` — "setId:number"
- **`markerOf(L)`** → `?Marker` — The marker shown by a marker or colour sheet, or null when it no longer exists.
  - `L` `Layer` — the sheet (layer) the function works on
- **`markerByKey(key)`** → `?Marker` — The marker of a "setId:number" key, or null.
  - `key` `string` — "setId:number"

### `stats.js`

Counters of a set and of the whole collection.

- **`setStats(set)`** → `Object` — Counters of a set (épuisés, reserve, pieces, to buy, colours known, favourites, notes), cached on the set until the next rebuild.
  - `set` `MarkerSet` — the set
- **`totals()`** → `Object` — Counters of the whole collection (the shopping list counts the markers to buy and the sets to buy).

### `names.js`

Display names of a set.

- **`shortName(n)`** → `string` — A set name without the word « couleurs » ("72 couleurs" gives "72").
  - `n` `string` — set name
- **`setFull(s)`** → `string` — Full set label: "72 couleurs · Glitter color (pailleté) · SG".
  - `s` `MarkerSet`

[← index.md](index.md) · [detail-2.md →](detail-2.md)

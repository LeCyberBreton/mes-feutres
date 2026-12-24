# js / ui / product

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [product](index.md)

### `set.js`

The set shown in a product sheet and its colour family counts.

- **`curSet(L)`** → `?MarkerSet` — The set shown by a product sheet.
  - `L` `Layer` — the sheet (layer) the function works on
- **`famCounts(set)`** → `Object` — How many markers of a set fall in each colour family (cached).
  - `set` `MarkerSet` — the set

### `chips.js`

The filter chips of a product sheet.

- **`chipsHTML(L, set)`** → `string` — The filter chips of a product sheet (a filter that no longer applies is reset); none for a set without numbers.
  - `L` `Layer` — the sheet (layer) the function works on
  - `set` `?MarkerSet` — the set shown

### `body.js`

The body of a product sheet: reminder, grid of dots, hints.

- **`productBody(L, set)`** → `string` — Body of a product sheet: colour reminder, grid of dots and hints.
  - `L` `Layer` — the sheet (layer) the function works on
  - `set` `?MarkerSet` — the set shown

### `kind.js`

Layer kind « product » and the function that opens it.

- **`openProduct(pid, sid, q)`** — Opens the product sheet.
  - `pid` `string` — product id
  - `sid` `string` — set to show
  - `q` `string` — search text


[← index.md](index.md)

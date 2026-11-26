# js / model

[Reference](../../index.md) › [js](../index.md) › [model](index.md)

### `suppliers.js` (continued)

- **`supLegacy()`** → `?Patch` — The patch that gives a supplier the price and the link of the prices kept in the shopping list per set (S.k.g), once: the supplier « Ma boutique » (the id « shop », which stays even when deleted).

### `filter.js`

filtered(): the markers of a set that match a filter, a search text, a colour family and a sort order.

- **`filtered(set, f, q, sort, fam)`** → `Marker[]` — The markers of a set that pass a filter, a search text and a colour family, in number or hue order.
  - `set` `MarkerSet` — the set
  - `f` `string` — all | out | res | buy | nocol | fav | note
  - `q` `string` — search text
  - `sort` `string` — "num" or "hue"
  - `fam` `string` — colour family id, or ""
- **`searchRest(P, q)`** → `?string` — The search text without the brand or the product it starts with (« GuangNa 612 », « GuangNa Marqueurs acryliques 612 »): the rest is looked for in that product only. Null when the text does not start with this product.
  - `P` `Product` — the product
  - `q` `string` — search text


[← detail-2.md](detail-2.md)

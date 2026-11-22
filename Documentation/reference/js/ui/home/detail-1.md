# js / ui / home

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [home](index.md)

### `skeleton.js`

The fixed structure of the home screen and the language button.

- **`SKELETON()`** → `string` — The fixed structure of the home screen: header, search, tiles, regions, the add button and the bottom bar.
- **`langBtn()`** → `string` — The language button: shows the current language and opens the FR / EN choice.

### `bottombar.js`

The bottom bar of the home screen: Collection, Scanner (the large button), Courses and Menu.

- **`bbarHTML()`** → `string` — The bottom bar. Courses and Menu keep the data-act of the buttons they replace (tile, hmenu), so that the sheets they open and the tests that touch them do not change.

### `mosaic.js`

The 12-colour mosaic on a product card.

- **`mosaicHTML(set)`** → `string` — Twelve small squares sampling the colours of a set.
  - `set` `?MarkerSet` — the set

### `cards.js`

Product cards grouped by brand.

- **`pcardHTML(P)`** → `string` — A product card: mosaic, badges and name.
  - `P` `Product` — the product
- **`groupBrands(prods)`** → `Array<{brand: string, items: Product[]}>` — Groups products by brand (accent-insensitive).
  - `prods` `Product[]` — the products
- **`brandsHTML(prods)`** → `string` — Product cards under one heading per brand.
  - `prods` `Product[]` — the products

### `search.js`

Search results on the home screen (products, then markers).

- **`searchHTML(qn)`** → `string` — Home search results: matching products, then matching markers by set.
  - `qn` `string` — the search text, folded

### `tiles.js`

The three tiles: épuisés, en réserve, à racheter.

- **`tilesHTML(t)`** → `string` — The three tiles épuisés / en réserve / à racheter.
  - `t` `Object` — totals()

### `banner.js`

The reminder to make a backup (local mode only).

- **`bkBannerHTML()`** → `string` — The reminder to make a backup (local mode, enough data, last backup old).

### `render.js`

Fills the regions of the home screen.

- **`renderHomeBody()`** — Fills the product list, or the search results.
- **`renderHome()`** — Fills every region of the home screen.


[← index.md](index.md)

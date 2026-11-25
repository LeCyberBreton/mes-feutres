# js / ui / home

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [home](index.md)

### `brand.js`

The mark and the word-mark of the home screen title, and the two-section switch under it.

- **`brandMark()`** → `string` — The small mark: a grid of colour dots and a marker, drawn to echo the app icon. Colours come from the style sheet (classes d1 to d6, pen, tip), so that every theme can paint it.
- **`brandTitle()`** → `string` — The title: the mark, « Mes » in a light weight, « feutres » in a bold one, and a marker stroke under both.
- **`segHTML(tab, nCol, nPro)`** → `string` — The switch between the two sections of the home screen, with the number of items of each: a plain number (not a badge, which would read like the number of markers to buy), named in full for screen readers.
  - `tab` `string` — « col » or « pro »
  - `nCol` `number` — number of products
  - `nPro` `number` — number of projects
- **`homeTab()`** → `string` — The section that is shown: the search always shows the collection.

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

- **`searchHTML(qn)`** → `string` — Home search results: matching products, then matching markers by set. A text that starts with a brand or a product (« GuangNa 612 ») looks for the rest in that product only.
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
- **`renderHome()`** — Fills every region of the home screen: the counters and the switch always, the rest of the section that is shown.


[← index.md](index.md)

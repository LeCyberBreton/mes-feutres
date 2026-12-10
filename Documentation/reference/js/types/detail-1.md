# js / types

[Reference](../../index.md) › [js](../index.md) › [types](index.md)

### `state.js`

Shape of the saved state S and of the patches that change it.

- **`State`** *(type)* — The saved state. Keys of the maps are "setId:number" (a marker) unless said otherwise.
  - `v` `number` — format version (always 1)
  - `s` `Object<string, number[]>` — stock: [reserve, out (0|1), buyLater (0|1)]
  - `c` `Object<string, string>` — the person's own colour of a marker, "RRGGBB"
  - `e` `Object<string, {n?: string, u?: string, x?: string[], p?: string, t?: string, z?: number}>` — sets: name, numbers, type, hidden numbers, product, deleted
  - `p` `Object<string, {b?: string, n?: string, k?: string, z?: number}>` — products: brand, name, kind of marker (acrylic, alcohol, gel, other), deleted
  - `f` `{w?: number, t?: number}` — flags of this device: welcome seen, tour seen
  - `j` `Object<string, Project>` — projects, keyed by project id
  - `k` `{cu?: string, q?: Object<string, number>, g?: Object<string, {pr?: number, ln?: string}>, w?: Object<string, number>, f?: Object<string, Object<string, Array>>, h?: Object<string, Object<string, Array>>, x?: Object<string, number>}` — shopping list: currency, quantities, price and link per set, sets to buy (set id: 1); f and h: [price, link] of a marker (f, by marker key) or of a whole set (h, by set id) at each supplier (by supplier id), [0, "", 1] in f for a supplier that does not sell the marker; x: the épuisé markers taken off the list (marker key: 1)
  - `m` `Object<string, {f?: number, n?: string}>` — favourites (f) and notes (n)
  - `t` `Object<string, {n?: string, z?: number}>` — types of set the person added: name n, z 1 when deleted
  - `u` `Object<string, {n?: string, w?: string, z?: number}>` — suppliers (not brands): name n, web site w, z 1 when deleted
- **`Project`** *(type)* — A project: a photo of a printed colour chart.
  - `n` `string` — name
  - `no` `string` — notes
  - `st` `number` — 0 in progress, 1 done
  - `at` `number` — creation time (ms since 1970)
  - `t` `string` — thumbnail (JPEG data URL, up to 480 px on its longest side), may be empty
  - `p` `Array<Array>` — colours read: [hex, chosen marker key or "", x, y, n] with x, y in 1/1000 of the photo (null for a page project) and n the number printed on the page (page projects only)
  - `g` `string` — the kind of marker the project proposes (acrylic, alcohol, gel, other): one kind at a time, never a mix
  - `m` `number` — how the colours were read: 0 automatic white balance (also when absent), 1 none, 2 white chosen by hand, 3 exact (screenshot or PDF page)
  - `w` `string` — the reference white of reading mode 2, "RRGGBB"
  - `a` `number` — 1 for a project made from a « Ma photo mystère »: its thumbnail is the blank page, its colours the numbered palette of the page (the page itself, SVG and PDF, is kept on the device in IndexedDB, see page-a4-keep.js)
  - `ik` `string` — page projects: the tone of the lines and digits of the page (b1 b2 b3 light, medium, dark beige; g1 g2 g3 greys; absent: black, pages before 2.35)
  - `wn` `number` — page projects: 1 when the numbers of the white zones are hidden (0 or absent: shown)
  - `dn` `Object<string, number>` — colours already coloured: key « n12 » (number on an A4 page) or « x,y » (place on the photo) → 1, 0 once unmarked (2.37)
  - `z` `number` — 1 when deleted
- **`Patch`** *(type)* — A patch is a partial State: objects are merged into the state, other values replace it. Applied by applyPatch(), reversed by inversePatch().

### `model.js`

Shape of the model built from the catalogue and the state (products, sets, markers).

- **`Product`** *(type)* — 
  - `id` `string` — 
  - `brand` `string` — 
  - `name` `string` — 
  - `custom` `boolean` — added by the person (not in the catalogue)
  - `kind` `string` — the kind of marker: "acrylic", "alcohol", "gel" or "other" (see MKINDS)
  - `sets` `MarkerSet[]` — 
- **`MarkerSet`** *(type)* — 
  - `id` `string` — 
  - `pid` `string` — product id
  - `name` `string` — 
  - `nums` `string` — the numbers as typed ("1-120")
  - `list` `string[]` — the numbers, hidden ones removed
  - `errors` `string[]` — pieces of nums that were not understood
  - `hidden` `number` — how many numbers are hidden
  - `colors` `Object<string, string>` — catalogue colour of each number
  - `est` `Set<string>` — numbers whose catalogue colour is only an estimate
  - `tag` `string` — short label such as "SG"
  - `type` `string` — the type of the set: "std", "glit" (glitter), "metal", "fluo", "pastel" or the id of a type of the person (see types.js)
  - `src` `string` — where the catalogue colours come from
  - `custom` `boolean` — added by the person
  - `product` `Product` — 
- **`Marker`** *(type)* — What mInfo() returns for one marker.
  - `key` `string` — "setId:number"
  - `set` `MarkerSet` — 
  - `num` `string` — number on the cap
  - `r` `number` — spare ones in reserve
  - `o` `number` — 1 when épuisé
  - `b` `number` — 1 when to buy later
  - `c` `boolean` — on the shopping list: to buy later, or épuisé and not taken off the list
  - `fav` `number` — 1 when favourite
  - `note` `string` — 
  - `color` `string` — "RRGGBB" or "" when unknown
  - `q` `number` — quantity to buy (only in the shopping list)

### `ui.js`

Shape of a layer (sheet) and of a menu item.

- **`Layer`** *(type)* — A sheet on the layer stack.
  - `id` `number` — 
  - `kind` `string` — a key of KINDS
  - `props` `Object` — properties of this kind (sid, num, hex, filters…)
  - `el` `HTMLElement` — the dimmed background (class scrim)
  - `sheet` `HTMLElement` — the sheet itself
- **`MenuItem`** *(type)* — An entry of a menu sheet.
  - `t` `string` — text
  - `s` `string` — small text under it
  - `k` `string` — colour kind (res, out, buy, fav, find)
  - `i` `string` — icon name
  - `c` `string` — colour of a dot shown instead of the icon, "RRGGBB"
  - `dg` `boolean` — dangerous action (red)
  - `fn` `Function` — what to do


[← index.md](index.md) · [detail-2.md →](detail-2.md)

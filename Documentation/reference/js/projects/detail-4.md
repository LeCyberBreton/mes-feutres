# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `actions.js` (continued)

- **`ACT.pjtap(t, L, e)`** — Touch on the project photo: points at a white (when asked to), selects the nearest colour, or reads and adds a new one.
- **`ACT.pjmenu(t, L)`** — Opens the ⋯ menu of the project.
- **`ACT.pjcopy(t, L)`** — Copies what is to buy for the project.
- **`ACT.pjlist()`** — Opens the shopping list.
- **`ACT.pjtobuy(t, L)`** — Puts the markers of the project that are épuisé on the shopping list.
- **`ACT.pjph(t, L)`** — Shows or hides the project photo.
- **`ACT.pjdel(t, L)`** — Deletes the project (with undo).

### `actions-read.js`

Handlers of the card « Lecture des couleurs »: source, white balance, white pointed by hand, new detection.

- **`pjApplyMode(L, p, m, white)`** — Reads the colours of the open project again with another reading mode (undoable).
  - `L` `Layer` — the sheet of the project
  - `p` `Object` — the project
  - `m` `number` — the new reading mode
  - `white` `string` — the reference white of mode HAND ("" otherwise)
- **`pjPickWhite(L, p, xn, yn)`** — Takes what is under a tap as the white of the picture, unless it is too dark to be white.
  - `L` `Layer` — the sheet of the project
  - `p` `Object` — the project
  - `xn` `number` — x of the tap, 0–1
  - `yn` `number` — y of the tap, 0–1
- **`ACT.pjrd(t, L)`** — Opens or closes the controls of the card « Lecture des couleurs ».
- **`ACT.pjsrc(t, L)`** — Chooses the source of the picture: a photograph (data-v 0) or a screenshot / PDF page, read exactly (1).
- **`ACT.pjwb(t, L)`** — Chooses the white balance of a photograph: automatic (data-v 0), none (1) or a white pointed on the photo (2).
- **`ACT.pjwhite(t, L)`** — Asks for another white: the next tap on the photo is taken as the white.
- **`ACT.pjredo(t, L)`** — Runs the photo reader again and replaces the colours of the project with what it finds (undoable).

### `size-actions.js`

Handlers of the mode « Par taille » of a project made from a photo.

- **`ACT.pjrp(t, L)`** — Chooses how the markers are chosen: « Par couleur » or « Par taille » (with undo).
- **`ACT.pjsm(t, L)`** — Chooses the range of the small areas.
- **`ACT.pjbg(t, L)`** — Chooses the range of the large areas.
- **`ACT.pjszt(t, L)`** — Swaps the size of a colour (small and large): the choice of the person, kept over the threshold.
- **`IN.pjfull(el)`** — A photo of the whole coloring: the size of the areas of each colour is measured on it.
- **`IN.pjth(el, e)`** — The threshold slider of a project: the sizes follow while it moves.

### `actions-cmp.js`

Handlers of the comparison of two markers.

- **`ACT.pjcmp(t, L)`** — Opens the comparison of the first two markers of a colour of the project (data-i).
- **`ACT.pjuse(t, L)`** — Takes the marker of the comparison (data-key) for that colour, and closes the comparison.

### `viewer.js`

The picture of a project enlarged: the sheet that opens when its thumbnail is touched.

- **`ACT.pjimg(t, L)`** — Opens the thumbnail of the open project, enlarged (the blank page itself, up close, for a page project kept on this device).

### `table.js`

« À la table »: the markers of a project in large print, in the order of their sets (the way they lie in the boxes), each one ticked once coloured; the screen stays on while it is open.

- **`pjTablePlace(m)`** → `number` — The place of a marker in the boxes: the set (in the order of the collection), then its number in the set.
  - `m` `Object` — a marker
- **`pjTableRows(p)`** → `Array` — The rows of « À la table », in the order of the boxes; colours without a marker come last.
  - `p` `Object` — the project
- **`pjTableLine(r, k)`** → `string` — One line of « À la table »: the number of the page, the marker in large print, and the tick.
  - `r` `Object` — a row from pjRows()
  - `k` `number` — its place in the list (for colours without a number)
- **`pjTableAwake(L, on)`** — Keeps the screen on while « À la table » is open (when the browser allows it), and again when it comes back.
  - `L` `Object` — the layer
  - `on` `boolean` — ask for it, or let it go
- **`ACT.pjtable(t, L)`** — Opens « À la table » for the open project.

### `buy-html.js`

Markup of « Quoi acheter » : the card of the project, the sets to buy and the colours nothing covers.

- **`pjGapHTML(rows)`** → `string` — The card of the project sheet that leads to « Quoi acheter » when some colours have no good marker.
  - `rows` `Array<Object>` — rows from pjRows()
- **`pjHitHTML(h)`** → `string` — One colour covered by a set to buy: the colour read, then the marker of that set and how close it is.
  - `h` `{r: Object, m: Marker, d: number}` — a hit of pjBuyPlan()
- **`pjPickHTML(pk, total)`** → `string` — A set to buy: what it is, how many open colours it covers with which markers, and the buttons (on the list, or already mine).
  - `pk` `{set: MarkerSet, hits: Array}` — a pick of pjBuyPlan()
  - `total` `number` — how many colours are open
- **`pjBuyHTML(plan, kinds)`** → `string` — The whole sheet « Quoi acheter » : the sets to buy, one card each, then the colours that no set of the catalogue covers.
  - `plan` `Object` — from pjBuyPlan()
  - `kinds` `string[]` — the kinds of marker of the project

### `buy.js`

Layer kind « pjbuy » : the sets of the catalogue to buy to cover a project.

- **`ACT.pjbuy(t, L)`** — Opens « Quoi acheter » for the open project.
- **`ACT.bpwish(t)`** — Puts a set to buy on the shopping list, or takes it off (data-set), with undo.


[← detail-3.md](detail-3.md) · [detail-5.md →](detail-5.md)

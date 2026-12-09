# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `actions-read.js` (continued)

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

### `inputs.js`

Input handlers of the project sheet.

- **`IN.pjfile(el)`** — A photo chosen to start a project.
- **`IN.pjname(el)`** — Project name field.
- **`IN.pjnotes(el)`** — Project notes field.

### `page-a4-items.js`

« Page A4 à colorier » : the default settings and the markers given to the mystery module.

- **`PA_OPT`** — The settings a new « Page A4 » sheet starts with (the mystery module's own names).
- **`PA_CELLS`** — Cell sizes of the mystery cut (mm), largest first: small cells hide the picture best.
- **`PA_COLORS`** — The numbers of colours offered (a ceiling: only the useful ones are kept); above 30 the legend has its own page.
- **`PA_SMALL`** — Digits made smaller for small cells (mm), so that a number still fits a cell; the person colours with a magnifier.
- **`paDigits(cell, preset)`** → `Object` — The digit settings for a cell size and a level of detail: those of PA_SMALL, never larger than the preset's own.
  - `cell` `number` — the cell size (0 = no cut)
  - `preset` `string` — the level of detail
- **`paDigitMm(p)`** → `number` — The height of the digits of the page (mm, one decimal): what the person will read.
  - `p` `Object` — the props of the sheet
- **`PA_MIN_SIDE`** — A photo whose shortest side is below this many pixels gives a rough page: the person is warned.
- **`paTip(k)`** → `string` — What a level of detail is for (shown under the switch).
  - `k` `string` — the preset
- **`PA_MIN_ITEMS`** — The fewest markers the module needs to build a page.
- **`paItems(kinds, stock, size)`** → `Array<{id: string, name: string, hex: string, grp?: string}>` — The markers the page may use: those of the chosen kinds that have a known colour, glitter sets left out, optionally only the ones you still have.
  - `kinds` `string[]` — values of MKINDS
  - `stock` `boolean` — leave out the markers that are épuisé
  - `size` `?{sm: string, bg: string}` — size mode: the kind for the small zones and the one for the large ones (only those two are used, each marker tagged "s" or "b")
- **`paOptions(p)`** → `Object` — The options given to the module from the settings of the sheet.
  - `p` `Object` — the props of the sheet
- **`paFileName(ext)`** → `string` — A file name for the page: the language and today's date.
  - `ext` `string` — "pdf" or "svg"

[← detail-3.md](detail-3.md) · [detail-5.md →](detail-5.md)

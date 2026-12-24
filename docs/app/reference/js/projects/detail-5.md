# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `share-draw.js` (continued)

- **`pjShareDraw(p, rows, pic, prog)`** → `HTMLCanvasElement` — The picture of a project, on a new canvas.
  - `p` `Object` — the project
  - `rows` `Array` — rows from pjRows()
  - `pic` `?HTMLImageElement` — the thumbnail, already loaded (null: without it)
  - `prog` `boolean` — with the progress of the colouring

### `share.js`

« Partager en image »: the picture of a project (see share-draw.js) shown first, with or without its thumbnail and its progress, then shared with the apps of the phone, or saved as a PNG file. Made on the device.

- **`pjShareName(p)`** → `string` — The file name of the picture: « mes-feutres-<name of the project>.png », without accents or signs.
  - `p` `Object` — the project
- **`pjShareCan()`** → `boolean` — Whether this browser can hand a picture to the apps of the phone.
- **`pjShareMake(L)`** — Draws the picture again (after a switch), then shows it.
  - `L` `Object` — the layer « pjshare »
- **`ACT.pjshare(t, L)`** — Opens « Partager en image » for the open project.
- **`ACT.pjsharepic(t, L)`** — With or without the thumbnail.
- **`ACT.pjshareprog(t, L)`** — With or without the progress.
- **`ACT.pjsharego(t, L)`** — Hands the picture to the apps of the phone (or saves it where they cannot take it).
- **`ACT.pjsharesave(t, L)`** — Saves the picture as a PNG file.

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

« Ma photo mystère » : the default settings and the markers given to the mystery module.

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

### `page-a4-gam.js`

« Ma photo mystère » : the card « Gammes à combiner » of the settings (several kinds of markers on one page).

- **`paDuo(kinds)`** → `string[]` — Gel and acrylic together when you have both: two opaque inks that go well on one page, and twice as many shades for the gradients. Any other choice of ranges stays as it is.
  - `kinds` `string[]` — values of MKINDS
- **`paStartKinds()`** → `string[]` — The kinds a new page starts with: those of the latest project that combines some, else its single kind; gel or acrylic alone becomes both (paDuo).
- **`paGammesHTML(p)`** → `string` — The card of the settings: a switch for each kind of marker you have, and the glitter option; nothing when you have one kind and no glitter set.
  - `p` `Object` — the props of the sheet (kinds, touch)
- **`ACT.pagam(t, L)`** — Adds a range to the page, or takes it out (one at least stays).
- **`ACT.patouch(t, L)`** — Switches the option « Pailleté en touches » of the page.


[← detail-4.md](detail-4.md) · [detail-6.md →](detail-6.md)

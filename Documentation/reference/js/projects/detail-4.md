# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `buy-html.js` (continued)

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
- **`PA_CELLS`** — Cell sizes of the mystery cut (mm): small cells hide the picture best.
- **`PA_COLORS`** — The numbers of colours offered: more colours, closer to the photo with a large range, or a harder page.
- **`PA_MIN_SIDE`** — A photo whose shortest side is below this many pixels gives a rough page: the person is warned.
- **`paTip(k)`** → `string` — What a level of detail is for (shown under the switch).
  - `k` `string` — the preset
- **`PA_MIN_ITEMS`** — The fewest markers the module needs to build a page.
- **`paItems(kinds, stock)`** → `Array<{id: string, name: string, hex: string}>` — The markers the page may use: those of the chosen kinds that have a known colour, glitter sets left out, optionally only the ones you still have.
  - `kinds` `string[]` — values of MKINDS
  - `stock` `boolean` — leave out the markers that are épuisé
- **`paOptions(p)`** → `Object` — The options given to the module from the settings of the sheet.
  - `p` `Object` — the props of the sheet
- **`paFileName(ext)`** → `string` — A file name for the page: the language and today's date.
  - `ext` `string` — "pdf" or "svg"

### `page-a4-gam.js`

« Page A4 à colorier » : the card « Gammes à combiner » of the settings (several kinds of markers on one page).

- **`paStartKinds()`** → `string[]` — The kinds a new page starts with: those of the latest project that combines some, else its single kind.
- **`paGammesHTML(p)`** → `string` — The card of the settings: a switch for each kind of marker you have, and the glitter option; nothing when you have one kind and no glitter set.
  - `p` `Object` — the props of the sheet (kinds, touch)
- **`ACT.pagam(t, L)`** — Adds a range to the page, or takes it out (one at least stays).
- **`ACT.patouch(t, L)`** — Switches the option « Pailleté en touches » of the page.

### `page-a4-html.js`

« Page A4 à colorier » : what the sheet shows at each step (settings, calculation, result).

- **`paRow(label, seg)`** → `string` — One line of settings: a label and a switch between choices.
  - `label` `string` — the setting
  - `seg` `string` — the switch (HTML)
- **`paSetHTML(p)`** → `string` — The settings step: ranges, orientation, fineness, number of colours, stock, photo, start.
  - `p` `Object` — the props of the sheet
- **`paBusyHTML(p)`** → `string` — The calculation step: a progress bar and a cancel button.
  - `p` `Object` — the props of the sheet
- **`paDoneHTML(p)`** → `string` — The result step: the page, what it contains and the actions.
  - `p` `Object` — the props of the sheet

### `page-a4-warp.js`

« Page A4 à colorier » : straightening a photo taken at an angle (four corners to drag).

- **`PA_WARP`** — Longest side of the photo read for straightening, and of the straightened picture (pixels).
- **`paSmall(src, side)`** → `HTMLCanvasElement` — A small copy of a picture: a canvas whose longest side is at most `side` pixels.
  - `src` `CanvasImageSource` — the picture
  - `side` `number` — the longest side
- **`paAutoQuad(cv)`** → `number[]` — The corners proposed for a photo, in fractions of its size: the picture found on a plain background, otherwise the whole photo with a small margin.
  - `cv` `HTMLCanvasElement` — a small copy of the photo
- **`paWarpHTML(p)`** → `string` — The straightening step: the photo, the four corners to drag and the actions.
  - `p` `Object` — the props of the sheet
- **`paWarpPlace(p, i)`** — Puts handle i at its corner (a run-time rule, as the style rules of the app want).
  - `p` `Object` — the props of the sheet
  - `i` `number` — the corner, 0 to 3
- **`paWarpWire(L)`** — Lets the corners be dragged (pointer events, so mouse, finger and pen all work).
  - `L` `Layer` — the sheet
- **`paWarpApply(L)`** — Straightens the photo with the chosen corners; the result replaces the photo of the page.
  - `L` `Layer` — the sheet


[← detail-3.md](detail-3.md) · [detail-5.md →](detail-5.md)

# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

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

### `page-a4-gam.js`

« Page A4 à colorier » : the card « Gammes à combiner » of the settings (several kinds of markers on one page).

- **`paStartKinds()`** → `string[]` — The kinds a new page starts with: those of the latest project that combines some, else its single kind.
- **`paGammesHTML(p)`** → `string` — The card of the settings: a switch for each kind of marker you have, and the glitter option; nothing when you have one kind and no glitter set.
  - `p` `Object` — the props of the sheet (kinds, touch)
- **`ACT.pagam(t, L)`** — Adds a range to the page, or takes it out (one at least stays).
- **`ACT.patouch(t, L)`** — Switches the option « Pailleté en touches » of the page.

### `page-a4-size.js`

« Page A4 à colorier » : the mode « Par taille » (one range for the small zones, another for the large ones): its settings; the threshold is tried on the result, the small zones hatched on the page.

- **`paSizeOn(p)`** → `boolean` — Whether the page is made by size: that mode is chosen and two ranges are ticked.
  - `p` `Object` — the props of the sheet (mode, kinds)
- **`paSizeKinds(p)`** → `{sm: string, bg: string}` — The range of the small zones and the one of the large ones: the person's choice when it is valid, else gel for the small ones and the first other range for the large ones.
  - `p` `Object` — the props of the sheet (kinds, sm, bg)
- **`paSizeSetHTML(p)`** → `string` — The settings of the mode « Par taille »: the choice between « Par couleur » and « Par taille », and for the second one the two ranges (the threshold comes after the calculation); nothing with a single range.
  - `p` `Object` — the props of the sheet
- **`ACT.pamode(t, L)`** — Chooses how the markers are chosen: « Par couleur » or « Par taille ».
- **`ACT.pasm(t, L)`** — Chooses the range of the small zones.
- **`ACT.pabg(t, L)`** — Chooses the range of the large zones.

### `page-a4-size-done.js`

« Page A4 à colorier » : the step « Répartir les feutres » of the mode « Par taille »: the small zones hatched on the page itself, the threshold to try without computing the zones again, and the check that must be given before the page can be saved.

- **`paSizeCount(sz, th)`** → `{small: number, big: number}` — How many zones of the preview are small at a threshold.
  - `sz` `{zones: Float32Array}` — the preview of the result
  - `th` `number` — the threshold in mm²
- **`paNeedSplit(p)`** → `boolean` — True when the page waits for its markers to be shared out (mode « Par taille », not checked yet).
  - `p` `Object` — the props of the sheet
- **`paSizeDoneHTML(p)`** → `string` — The card under the page in the mode « Par taille »: while sharing out, the count and the threshold; once checked, one line with the count and the way back.
  - `p` `Object` — the props of the sheet (res, th, split)
- **`paSizeText(c, k)`** → `string` — « 12 petites zones · Gel — 40 grandes zones · Acryliques ».
  - `c` `{small: number, big: number}` — the count
  - `k` `{sm: string, bg: string}` — the ranges of the small and of the large zones
- **`paSizeLive(L, th)`** — While the slider moves: the number shown, the count and the hatching follow at once.
  - `L` `Object` — the layer of the sheet
  - `th` `number` — the threshold in mm²
- **`paSizeSettle(L)`** — When the slider is let go: the page is made again with this threshold (by the Worker kept open, or by a new calculation).
  - `L` `Object` — the layer of the sheet
- **`paRetuned(L, d)`** — The page made again with a new threshold comes back: it replaces the one shown, in the same tone.
  - `L` `Object` — the layer of the sheet
  - `d` `Object` — what the Worker sent (svg, leg, pdf, stats, palette, sol, sz)
- **`IN.pasizeth(el, e)`** — The threshold slider: live while it moves, applied when it is released.
- **`ACT.pasplit(t, L)`** — Checks the sharing out of the markers: the page can now be saved.
- **`ACT.paunsplit(t, L)`** — Back to the sharing out of the markers.

### `page-a4-hatch.js`

The small zones hatched right on the page to colour (mode « Par taille »), on the screen only: a transparent layer laid over the drawing, so the colours of the photo stay a surprise.

- **`paHatchBox(r)`** → `number[]|null` — The place of the drawing on the page, in % of the page: left, top, width, height.
  - `r` `Object` — the result (svg, sol: x, y, mmw, mmh in mm)
- **`paHatchHTML(p)`** → `string` — The hatching layer over the page while the markers are shared out ("" otherwise).
  - `p` `Object` — the props of the sheet

[← detail-4.md](detail-4.md) · [detail-6.md →](detail-6.md)

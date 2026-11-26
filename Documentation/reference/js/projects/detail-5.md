# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-gam.js` (continued)

- **`paGammesHTML(p)`** → `string` — The card of the settings: a switch for each kind of marker you have, and the glitter option; nothing when you have one kind and no glitter set.
  - `p` `Object` — the props of the sheet (kinds, touch)
- **`ACT.pagam(t, L)`** — Adds a range to the page, or takes it out (one at least stays).
- **`ACT.patouch(t, L)`** — Switches the option « Pailleté en touches » of the page.

### `page-a4-size.js`

« Page A4 à colorier » : the mode « Par taille » (one range for the small zones, another for the large ones): its settings, and on the result the picture of the whole drawing with the threshold to try.

- **`paSizeOn(p)`** → `boolean` — Whether the page is made by size: that mode is chosen and two ranges are ticked.
  - `p` `Object` — the props of the sheet (mode, kinds)
- **`paSizeKinds(p)`** → `{sm: string, bg: string}` — The range of the small zones and the one of the large ones: the person's choice when it is valid, else gel for the small ones and the first other range for the large ones.
  - `p` `Object` — the props of the sheet (kinds, sm, bg)
- **`paSizeSetHTML(p)`** → `string` — The settings of the mode « Par taille »: the choice between « Par couleur » and « Par taille », and for the second one the two ranges and the threshold; nothing with a single range.
  - `p` `Object` — the props of the sheet
- **`ACT.pamode(t, L)`** — Chooses how the markers are chosen: « Par couleur » or « Par taille ».
- **`ACT.pasm(t, L)`** — Chooses the range of the small zones.
- **`ACT.pabg(t, L)`** — Chooses the range of the large zones.

### `page-a4-size-done.js`

« Page A4 à colorier » : the result of the mode « Par taille »: the picture of the whole drawing with the small zones hatched, and the threshold to try without computing the zones again.

- **`paSizeCount(sz, th)`** → `{small: number, big: number}` — How many zones of the preview are small at a threshold.
  - `sz` `{zones: Float32Array}` — the preview of the result
  - `th` `number` — the threshold in mm²
- **`paSizeDoneHTML(p)`** → `string` — The result card of the mode « Par taille »: how many zones go to each range, the threshold and the whole drawing with the small zones hatched.
  - `p` `Object` — the props of the sheet (res, th)
- **`paSizeText(c, k)`** → `string` — The sentence that counts the zones of each range.
  - `c` `{small: number, big: number}` — the counts
  - `k` `{sm: string, bg: string}` — the two ranges
- **`paSizeDraw(L)`** — Draws the whole drawing, the zones smaller than the threshold hatched.
  - `L` `Layer` — the sheet « pa »
- **`paSizeLive(L, th)`** — Moves the threshold while the slider is dragged: the numbers and the picture follow at once.
  - `L` `Layer` — the sheet « pa »
  - `th` `number` — the threshold in mm²
- **`paSizeSettle(L)`** — The slider is released: the legend, the PDF and the SVG follow the new threshold (the zones are not computed again when the Worker is still there; otherwise the page is made again).
  - `L` `Layer` — the sheet « pa »
- **`paRetuned(L, d)`** — The Worker answered with the page for the new threshold.
  - `L` `Layer` — the sheet « pa »
  - `d` `Object` — svg, stats, palette, pdf, sol and sz
- **`IN.pasizeth(el, e)`** — The threshold slider: live while it moves, applied when it is released.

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

### `page-a4-kind.js`

Layer kind « pa »: the sheet « Page A4 à colorier » (photo to a numbered colouring page).

- **`paFree(L)`** — Frees what a result holds (the address of the page picture).
  - `L` `Layer` — the sheet

### `page-a4-worker.js`

« Page A4 à colorier » : the calculation in a Web Worker, built from the module's own source text.

- **`PA_GLUE`** — What the Worker runs after the module: every stage, a message before each one, then the result, the PDF and the solution; in size mode it stays open and answers a new threshold without computing the zones again.
- **`paWorkerSource()`** → `string` — The source text of the module as found in the page script (from its first function to the end of its last one) followed by the Worker code; "" when the page does not hold it in that form.

[← detail-4.md](detail-4.md) · [detail-6.md →](detail-6.md)

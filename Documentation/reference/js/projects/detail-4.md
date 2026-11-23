# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `inputs.js` (continued)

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
- **`paItems(kind, stock)`** → `Array<{id: string, name: string, hex: string}>` — The markers the page may use: those of one kind that have a known colour, optionally only the ones you still have.
  - `kind` `string` — a value of MKINDS
  - `stock` `boolean` — leave out the markers that are épuisé
- **`paOptions(p)`** → `{preset: string, orient: string, colors: number, cellMm: number, penNote: string}` — The options given to the module from the settings of the sheet.
  - `p` `Object` — the props of the sheet
- **`paFileName(ext)`** → `string` — A file name for the page: the language and today's date.
  - `ext` `string` — "pdf" or "svg"

### `page-a4-html.js`

« Page A4 à colorier » : what the sheet shows at each step (settings, calculation, result).

- **`paRow(label, seg)`** → `string` — One line of settings: a label and a switch between choices.
  - `label` `string` — the setting
  - `seg` `string` — the switch (HTML)
- **`paSetHTML(p)`** → `string` — The settings step: kind, orientation, fineness, number of colours, stock, photo, start.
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

- **`PA_GLUE`** — What the Worker runs after the module: every stage, a message before each one, then the result and the PDF.
- **`paWorkerSource()`** → `string` — The source text of the module as found in the page script (from its first function to the end of its last one) followed by the Worker code; "" when the page does not hold it in that form.
- **`paStop(L)`** — Stops the calculation of a sheet: a new token and the Worker, if any, ended at once.
  - `L` `Layer` — the sheet
- **`paWorker(L, items, tok)`** → `boolean` — Starts the calculation in a Worker.
  - `L` `Layer` — the sheet
  - `items` `Array` — the markers
  - `tok` `number` — the token of the run

### `page-a4-run.js`

« Page A4 à colorier » : loading the photo and running the calculation.

- **`paLoad(file, L)`** — Loads a photo for the page: decodes it, keeps a small thumbnail and warns when it is small.
  - `L` `Layer` — the sheet
  - `file` `File` — the image
- **`paDone(L, tok, res)`** — Shows the result of a calculation (from the Worker or from the main thread), unless it was cancelled.
  - `L` `Layer` — the sheet
  - `tok` `number` — the token of the run
  - `res` `Object` — svg, stats, palette and either pdf (bytes) or draw

[← detail-3.md](detail-3.md) · [detail-5.md →](detail-5.md)

# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `inputs.js` (continued)

- **`IN.pjfile(el)`** — A photo chosen to start a project.
- **`IN.pjname(el)`** — Project name field.
- **`IN.pjnotes(el)`** — Project notes field.

### `page-a4-items.js`

« Page A4 à colorier » : the default settings and the markers given to the mystery module.

- **`PA_OPT`** — The settings a new « Page A4 » sheet starts with (the mystery module's own names).
- **`PA_MIN_SIDE`** — A photo whose shortest side is below this many pixels gives a rough page: the person is warned.
- **`PA_MIN_ITEMS`** — The fewest markers the module needs to build a page.
- **`paItems(kind, stock)`** → `Array<{id: string, name: string, hex: string}>` — The markers the page may use: those of one kind that have a known colour, optionally only the ones you still have.
  - `kind` `string` — a value of MKINDS
  - `stock` `boolean` — leave out the markers that are épuisé
- **`paOptions(p)`** → `{preset: string, orient: string, colors: number}` — The options given to the module from the settings of the sheet.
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

### `page-a4-kind.js`

Layer kind « pa »: the sheet « Page A4 à colorier » (photo to a numbered colouring page).

- **`paFree(L)`** — Frees what a result holds (the address of the page picture).
  - `L` `Layer` — the sheet

### `page-a4-worker.js`

« Page A4 à colorier » : the calculation in a Web Worker, built from the module's own source text.

- **`PA_GLUE`** — What the Worker runs after the module: nine stages, a message before each one, then the result and the PDF.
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
- **`paRunMain(L, items, tok)`** — Runs the nine stages on the main thread, one task at a time (the fallback when no Worker can be used).
  - `L` `Layer` — the sheet
  - `items` `Array` — the markers
  - `tok` `number` — the token of the run
- **`paRun(L)`** — Runs the calculation: in a Worker when the browser allows it (the screen stays smooth and it can be stopped at once), otherwise on the main thread.
  - `L` `Layer` — the sheet
- **`paProject(L)`** — Creates a project from the page: the markers it uses, in the kind of the page.
  - `L` `Layer` — the sheet

### `page-a4-cart.js`

« Page A4 à colorier » : the épuisé markers of the page and the shopping list.

- **`paMissing(p)`** → `Marker[]` — The markers of the page that are épuisé and not yet on the shopping list.
  - `p` `Object` — the props of the sheet
- **`paCartHTML(p)`** → `string` — The button that puts the missing markers on the shopping list; nothing when none is missing.
  - `p` `Object` — the props of the sheet
- **`paCart(L)`** — Puts the épuisé markers of the page on the shopping list, in one change that can be undone.
  - `L` `Layer` — the sheet

### `page-a4-actions.js`

« Page A4 à colorier » : the handlers of the sheet and of the entry buttons.

- **`ACT.pa()`** — Opens the sheet « Page A4 à colorier » (needs markers of a known colour).
- **`ACT.pakind(t, L)`** — Chooses the kind of markers.

[← detail-3.md](detail-3.md) · [detail-5.md →](detail-5.md)

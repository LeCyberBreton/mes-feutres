# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-kind.js`

Layer kind « pa »: the sheet « Page A4 à colorier » (photo to a numbered colouring page).

- **`paFree(L)`** — Frees what a result holds (the address of the page picture).
  - `L` `Layer` — the sheet

### `page-a4-glue.js`

« Page A4 à colorier » : the code the Worker runs after the module (see page-a4-worker.js).

- **`PA_GLUE`** — What the Worker runs after the module: every stage, a message before each one, then the result, the PDF and the solution; in size mode it stays open and answers a new threshold without computing the zones again; otherwise it lets the state go and waits for the next calculation. It keeps the lines and the smoothing (mysKeepEarly) for a next calculation with the same key, sent without its grid. Given the module text ({boot}), it smooths big photos by bands in helper Workers (HELP); on any trouble it smooths alone.

### `page-a4-worker.js`

« Page A4 à colorier » : the calculation in a Web Worker, built from the module's own source text.

- **`paModuleSource()`** → `string` — The source text of the module as found in the page script, from its first function to the end of its last one; "" when the page does not hold it in that form.
- **`paWorkerSource()`** → `string` — The module followed by the Worker code; "" when the module is not found.
- **`paStop(L)`** — Stops the calculation of a sheet: a new token and the Worker, if any, ended at once.
  - `L` `Layer` — the sheet
- **`paWorker(L, items, tok)`** → `boolean` — Starts the calculation in a Worker.
  - `L` `Layer` — the sheet
  - `items` `Array` — the markers
  - `tok` `number` — the token of the run

### `page-a4-spare.js`

« Page A4 à colorier » : the Worker kept between two calculations (its code compiled, the lines and the smoothing of the last photo kept), and the names of the photos that say when those still hold.

- **`PA_SPARE`** — A Worker kept after a calculation, its code already compiled, for the next one (null when none).
- **`paSpare(w)`** — Keeps a Worker that has finished for the next calculation (or ends it when one is already kept).
  - `w` `Worker` — the Worker
- **`PA_PHOTOS`** — A name for each photo given to the calculation (a new one whenever the photo or its straightening changes).
- **`paPhotoId(img)`** → `number` — The name of a photo, for mysEarlyKey.
  - `img` `Object` — the photo (image or canvas)

### `page-a4-run.js`

« Page A4 à colorier » : loading the photo and running the calculation.

- **`paLoad(file, L)`** — Loads a photo for the page: decodes it, keeps a small thumbnail and warns when it is small.
  - `L` `Layer` — the sheet
  - `file` `File` — the image
- **`paResN`** — Counter of the results computed (see paDone).
- **`paDone(L, tok, res)`** — Shows the result of a calculation (from the Worker or from the main thread), unless it was cancelled.
  - `L` `Layer` — the sheet
  - `tok` `number` — the token of the run
  - `res` `Object` — svg, stats, palette, sol (from the Worker) and either pdf (bytes) or draw
- **`paRunMain(L, items, tok)`** — Runs the stages on the main thread, one task at a time (the fallback when no Worker can be used).
  - `L` `Layer` — the sheet
  - `items` `Array` — the markers
  - `tok` `number` — the token of the run
- **`paRun(L)`** — Runs the calculation: in a Worker when the browser allows it (the screen stays smooth and it can be stopped at once), otherwise on the main thread.
  - `L` `Layer` — the sheet

### `page-a4-awake.js`

« Page A4 à colorier » : the screen stays on during the calculation, and a calculation that a phone stopped while asleep starts again when the screen comes back.

- **`PA_STALL`** — How long (ms, at least) a calculation may stay silent after the screen comes back before it starts again.
- **`paAwake(L, on)`** — Keeps the screen on while the page is calculated, or lets it sleep again; nothing when the browser cannot.
  - `L` `Layer` — the sheet
  - `on` `boolean` — true while the calculation runs
- **`paBeat(L)`** — Notes that the calculation is alive (a message of the Worker or a stage on the main thread) and the longest silence seen, which sets how long to wait after a sleep.
  - `L` `Layer` — the sheet
- **`paWake(L)`** — The screen came back during a calculation: the screen is kept on again, and when the calculation says nothing for a while (the phone stopped it in its sleep), it starts again from the beginning.
  - `L` `Layer` — the sheet

### `page-a4-keep.js`

« Page A4 à colorier » : the blank page of a project (SVG and PDF), kept on this device. The notebook (S) stays small and is shared by backups and devices; the page is too large for it, so it lives in IndexedDB, under the id of its project. Everything resolves (never rejects): without IndexedDB the project simply has no page to show.

- **`PA_KEEP`** — Where the pages are kept.
- **`paKeepDb`** — The database once opened (a promise of it, or of null when IndexedDB is not available).
- **`paKeepOpen()`** → `Promise<?IDBDatabase>` — Opens the database of the pages, once.
- **`paKeepRun(mode, fn)`** → `Promise<*>` — Runs one request on the store of the pages.
  - `mode` `string` — "readonly" or "readwrite"
  - `fn` `function(IDBObjectStore): IDBRequest` — the request
- **`paKeepPut(id, page)`** → `Promise<boolean>` — Keeps the page of a project.
  - `id` `string` — project id
  - `page` `{svg: string, pdf: Uint8Array, sol?: string, leg?: string}` — the blank page, its solution and its legend page (SVG)
- **`paKeepGet(id)`** → `Promise<?{svg: string, pdf: Uint8Array, sol: string}>` — The page kept for a project.
  - `id` `string` — project id
- **`paKeepPrune()`** → `Promise<void>` — Forgets the pages of projects that are gone (deleted, or never saved), so the device does not fill up.

### `page-a4-proj.js`

« Page A4 à colorier » : the project made from a page (its thumbnail is the blank page, its colours are the numbered palette of the page) and what the project sheet shows of it.

- **`paPageThumb(L)`** → `string` — The thumbnail of the project: the blank page as shown in the sheet, on white; the thumbnail of the photo when the page cannot be drawn on a canvas.
  - `L` `Layer` — the sheet « pa »

[← detail-6.md](detail-6.md) · [detail-8.md →](detail-8.md)

# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-warp-lock.js` (continued)

- **`paWarpLock(p)`** — Puts the corners of the sheet in step with its mode: a locked mode turns them into the largest zone that fits them.
  - `p` `Object` — the props of the sheet (wmode, quad, orig)

### `page-a4-warp.js`

« Page A4 à colorier » : straightening a photo taken at an angle (four corners to drag, or a zone of A4 proportions: see page-a4-warp-lock.js). The drags are wired in page-a4-warp-wire.js.

- **`PA_WARP`** — Longest side of the photo read for straightening, and of the straightened picture (pixels).
- **`paSmall(src, side)`** → `HTMLCanvasElement` — A small copy of a picture: a canvas whose longest side is at most `side` pixels.
  - `src` `CanvasImageSource` — the picture
  - `side` `number` — the longest side
- **`paAutoQuad(cv)`** → `number[]` — The corners proposed for a photo, in fractions of its size: the picture found on a plain background, otherwise the whole photo with a small margin.
  - `cv` `HTMLCanvasElement` — a small copy of the photo
- **`paWarpHTML(p)`** → `string` — The straightening step: the photo, the choice of the zone (free corners, A4 portrait, A4 landscape), the four corners to drag and the actions.
  - `p` `Object` — the props of the sheet
- **`paWarpDim(q)`** → `string` — The shade outside the zone: the whole photo with the zone cut out (SVG path, in percent).
  - `q` `number[]` — the corners, in fractions
- **`paWarpPlace(p, i)`** — Puts handle i at its corner (a run-time rule, as the style rules of the app want).
  - `p` `Object` — the props of the sheet
  - `i` `number` — the corner, 0 to 3
- **`paWarpApply(L)`** — Straightens the photo with the chosen corners; the result replaces the photo of the page.
  - `L` `Layer` — the sheet

### `page-a4-warp-wire.js`

« Page A4 à colorier » : the drags of the straightening (pointer events, so mouse, finger and pen all work). Free corners move one by one; in an A4 mode a corner slides along the diagonal and the inside moves the zone.

- **`paWarpAt(box, e)`** → `number[]` — Where a pointer is on the photo, in fractions of its size (kept between 0 and 1).
  - `box` `Element` — the frame of the photo
  - `e` `PointerEvent` — the event
- **`paWarpShow(p, box)`** — Shows the corners of the sheet: the four handles, the outline and the shade outside.
  - `p` `Object` — the props of the sheet
  - `box` `Element` — the frame of the photo
- **`paWarpWire(L)`** — Lets the corners (and, in an A4 mode, the whole zone) be dragged.
  - `L` `Layer` — the sheet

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

[← detail-5.md](detail-5.md) · [detail-7.md →](detail-7.md)

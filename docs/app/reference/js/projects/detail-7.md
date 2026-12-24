# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-warp-lock.js`

« Ma photo mystère » : the straightening with the proportions of an A4 sheet (portrait or landscape). The zone is then a rectangle of the photo: a drag inside moves it, a drag on a corner slides that corner along the diagonal, the opposite corner staying in place. Corners in fractions of the photo, as `p.quad`.

- **`PA_WMODE`** — Width over height of the zone in each mode of the straightening (0 = free corners).
- **`PA_WMIN`** — Smallest side of a locked zone, as a share of the smaller side of the photo.
- **`paWRatio(m)`** → `number` — Width over height of the zone in a mode, or 0 when the corners are free.
  - `m` `string` — the mode: free, a4p or a4l
- **`paRectQuad(x0, y0, x1, y1, W, H)`** → `number[]` — The four corners of a rectangle given in photo pixels, as fractions (top left, top right, bottom right, bottom left).
  - `x0` `number` — left
  - `y0` `number` — top
  - `x1` `number` — right
  - `y1` `number` — bottom
  - `W` `number` — width of the photo
  - `H` `number` — height of the photo
- **`paRectFit(q, W, H, r)`** → `number[]` — The largest zone of ratio r centred in the box around four corners (the corners found, the whole photo…).
  - `q` `number[]` — corners in fractions
  - `W` `number` — width of the photo
  - `H` `number` — height of the photo
  - `r` `number` — width over height
- **`paRectDiag(q, i, fx, fy, W, H)`** → `number[]` — Corner i of a zone dragged towards a point: it slides along the diagonal from the opposite corner, which stays in place, so the proportions are kept; the zone stays inside the photo and does not become tiny.
  - `q` `number[]` — the zone, in fractions
  - `i` `number` — the corner dragged, 0 to 3
  - `fx` `number` — the point, in fractions of the width
  - `fy` `number` — the point, in fractions of the height
  - `W` `number` — width of the photo
  - `H` `number` — height of the photo
- **`paRectMove(q, dx, dy)`** → `number[]` — A zone moved by (dx, dy), in fractions, without leaving the photo.
  - `q` `number[]` — the zone when the drag started
  - `dx` `number` — the move across
  - `dy` `number` — the move down
- **`paWarpLock(p)`** — Puts the corners of the sheet in step with its mode: a locked mode turns them into the largest zone that fits them.
  - `p` `Object` — the props of the sheet (wmode, quad, orig)

### `page-a4-warp.js`

« Ma photo mystère » : straightening a photo taken at an angle (four corners to drag, or a zone of A4 proportions: see page-a4-warp-lock.js). The drags are wired in page-a4-warp-wire.js.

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

« Ma photo mystère » : the drags of the straightening (pointer events, so mouse, finger and pen all work). Free corners move one by one; in an A4 mode a corner slides along the diagonal and the inside moves the zone.

- **`paWarpAt(box, e)`** → `number[]` — Where a pointer is on the photo, in fractions of its size (kept between 0 and 1).
  - `box` `Element` — the frame of the photo
  - `e` `PointerEvent` — the event
- **`paWarpShow(p, box)`** — Shows the corners of the sheet: the four handles, the outline and the shade outside.
  - `p` `Object` — the props of the sheet
  - `box` `Element` — the frame of the photo
- **`paWarpWire(L)`** — Lets the corners (and, in an A4 mode, the whole zone) be dragged.
  - `L` `Layer` — the sheet

### `page-a4-kind.js`

Layer kind « pa »: the sheet « Ma photo mystère » (photo to a numbered colouring page).

- **`paFree(L)`** — Frees what a result holds (the address of the page picture).
  - `L` `Layer` — the sheet

### `page-a4-glue.js`

« Ma photo mystère » : the code the Worker runs after the module (see page-a4-worker.js).

- **`PA_GLUE`** — What the Worker runs after the module: every stage, a message before each one, then the result, the PDF and the solution; in size mode it stays open and answers a new threshold without computing the zones again; otherwise it lets the state go and waits for the next calculation. It keeps the lines and the smoothing (mysKeepEarly) for a next calculation with the same key, sent without its grid. Given the module text ({boot}), it smooths big photos by bands in helper Workers (HELP); on any trouble it smooths alone.

### `page-a4-worker.js`

« Ma photo mystère » : the calculation in a Web Worker, built from the module's own source text.

- **`paModuleSource()`** → `string` — The source text of the module as found in the page script, from its first function to the end of its last one; "" when the page does not hold it in that form.
- **`paWorkerSource()`** → `string` — The module followed by the Worker code; "" when the module is not found.
- **`PA_FACE_URL`** — Address of the file of the « Visages » mode on the public site; "" when its code is inside the page.
- **`paFaceLoad(L)`** — Loads the code of the « Visages » mode (public site), then starts the calculation.
  - `L` `Layer` — the sheet
- **`paStop(L)`** — Stops the calculation of a sheet: a new token and the Worker, if any, ended at once.
  - `L` `Layer` — the sheet

[← detail-6.md](detail-6.md) · [detail-8.md →](detail-8.md)

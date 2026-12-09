# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-hatch.js` (continued)

- **`paHatchRgb(cv)`** → `number[]` — The colour of the hatching: the action colour of the theme, as [r, g, b].
  - `cv` `Element` — the canvas (its CSS colour is the theme's)
- **`paHatchDraw(L)`** — Draws the hatching: every pixel of a small zone is tinted, and one stripe out of three is strong.
  - `L` `Object` — the layer of the sheet

### `page-a4-html.js`

« Page A4 à colorier » : what the sheet shows at each step (settings, calculation, result).

- **`paRow(label, seg)`** → `string` — One line of settings: a label and a switch between choices.
  - `label` `string` — the setting
  - `seg` `string` — the switch (HTML)
- **`paSetHTML(p)`** → `string` — The settings step: the photo first, then the two settings that matter most (fineness and number of colours), the others folded under « Plus d'options » with a one-line summary; the floating button chooses the photo, then computes the page.
  - `p` `Object` — the props of the sheet
- **`paStageName(n)`** → `string` — What a stage of the calculation does, in a few words (the stages of mysStages, in order).
  - `n` `number` — the stage, from 1
- **`paBusyHTML(p)`** → `string` — The calculation step: the stage and what it does, a progress bar and a cancel button.
  - `p` `Object` — the props of the sheet
- **`paDoneHTML(p)`** → `string` — The result step: the tone, the page (touched, it opens enlarged), its figures and the solution; the floating button saves.
  - `p` `Object` — the props of the sheet

### `page-a4-warp-lock.js`

« Page A4 à colorier » : the straightening with the proportions of an A4 sheet (portrait or landscape). The zone is then a rectangle of the photo: a drag inside moves it, a drag on a corner slides that corner along the diagonal, the opposite corner staying in place. Corners in fractions of the photo, as `p.quad`.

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


[← detail-5.md](detail-5.md) · [detail-7.md →](detail-7.md)

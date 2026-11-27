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

[← detail-4.md](detail-4.md) · [detail-6.md →](detail-6.md)

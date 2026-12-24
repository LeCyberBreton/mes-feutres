# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-gam.js`

« Ma photo mystère » : the card « Gammes à combiner » of the settings (several kinds of markers on one page).

- **`paDuo(kinds)`** → `string[]` — Gel and acrylic together when you have both: two opaque inks that go well on one page, and twice as many shades for the gradients. Any other choice of ranges stays as it is.
  - `kinds` `string[]` — values of MKINDS
- **`paStartKinds()`** → `string[]` — The kinds a new page starts with: those of the latest project that combines some, else its single kind; gel or acrylic alone becomes both (paDuo).
- **`paGammesHTML(p)`** → `string` — The card of the settings: a switch for each kind of marker you have, and the glitter option; nothing when you have one kind and no glitter set.
  - `p` `Object` — the props of the sheet (kinds, touch)
- **`ACT.pagam(t, L)`** — Adds a range to the page, or takes it out (one at least stays).
- **`ACT.patouch(t, L)`** — Switches the option « Pailleté en touches » of the page.

### `page-a4-size.js`

« Ma photo mystère » : the mode « Par taille » (one range for the small zones, another for the large ones): its settings; the threshold is tried on the result, the small zones hatched on the page.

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

« Ma photo mystère » : the step « Répartir les feutres » of the mode « Par taille »: the small zones hatched on the page itself, the threshold to try without computing the zones again, and the check that must be given before the page can be saved.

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
- **`paHatchRgb(cv)`** → `number[]` — The colour of the hatching: the action colour of the theme, as [r, g, b].
  - `cv` `Element` — the canvas (its CSS colour is the theme's)
- **`paHatchDraw(L)`** — Draws the hatching: every pixel of a small zone is tinted, and one stripe out of three is strong.
  - `L` `Object` — the layer of the sheet

### `page-a4-html.js`

« Ma photo mystère » : what the sheet shows at each step (settings, calculation, result).

- **`paRow(label, seg)`** → `string` — One line of settings: a label and a switch between choices.
  - `label` `string` — the setting
  - `seg` `string` — the switch (HTML)
- **`paSetHTML(p)`** → `string` — The settings step: the photo first, then the two settings that matter most (fineness and number of colours), the others folded under « Plus d'options » with a one-line summary; the floating button chooses the photo, then computes the page.
  - `p` `Object` — the props of the sheet
- **`paStageName(n, p)`** → `string` — What a stage of the calculation does, in a few words (the stages of mysStages, in order).
  - `n` `number` — the stage, from 1
  - `p` `Object` — the props of the sheet
- **`paBusyHTML(p)`** → `string` — The calculation step: the stage and what it does, a progress bar, what to do meanwhile and a cancel button.
  - `p` `Object` — the props of the sheet
- **`paDoneHTML(p)`** → `string` — The result step: the tone, the page (touched, it opens enlarged), its figures and the solution; the floating button saves.
  - `p` `Object` — the props of the sheet

### `page-a4-warp-lock.js`

« Ma photo mystère » : the straightening with the proportions of an A4 sheet (portrait or landscape). The zone is then a rectangle of the photo: a drag inside moves it, a drag on a corner slides that corner along the diagonal, the opposite corner staying in place. Corners in fractions of the photo, as `p.quad`.

- **`PA_WMODE`** — Width over height of the zone in each mode of the straightening (0 = free corners).
- **`PA_WMIN`** — Smallest side of a locked zone, as a share of the smaller side of the photo.
- **`paWRatio(m)`** → `number` — Width over height of the zone in a mode, or 0 when the corners are free.
  - `m` `string` — the mode: free, a4p or a4l

[← detail-5.md](detail-5.md) · [detail-7.md →](detail-7.md)

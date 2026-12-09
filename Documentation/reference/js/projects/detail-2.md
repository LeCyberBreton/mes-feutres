# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `reread.js`

Reading the colours of a project again at the same places, and telling the paper from a colour.

- **`pjReread(p, m, white)`** → `Array<Array>` — The colours of a project read again where they were first read, for another reading mode. A colour that has no place on the photo and the markers chosen by hand are kept as they are.
  - `p` `Object` — the project
  - `m` `number` — the new reading mode
  - `white` `string` — the reference white of mode HAND ("" otherwise)
- **`pjIsPaper(sm, det)`** → `boolean` — True when what was read under a tap is the paper (or the background of a screenshot), not a colour.
  - `sm` `{hex: string, raw: string}` — the point, as the photo reader returns it
  - `det` `Detection` — the reading it comes from

### `confidence.js`

How sure the proposal for a colour is: the second choice, and whether it comes as close as the first.

- **`PJ_CLOSE`** — Two markers that are not told apart by the colour read when the second is less than this farther away (CIEDE2000).
- **`PJ_TWIN`** — Two markers closer to each other than this (CIEDE2000) are interchangeable: no need to choose.
- **`pjConfidence(use, ok, exact)`** → `{alt: ?Object, gap: number, sep: number, conf: string}` — The second choice for a colour, and what it means for the first one: when two markers that do not look alike are nearly as close to the colour read, the proposal is a hesitation (conf "close").
  - `use` `{m: Marker, d: number}` — the marker proposed
  - `ok` `Array<{m: Marker, d: number}>` — the markers you still have, nearest first
  - `exact` `boolean` — the colour was read exactly

### `rows.js`

For each colour read on the page: the marker to use and the ideal one when it is épuisé.

- **`photoWord(d, exact)`** → `string` — The word for the distance between a colour read on a picture and a marker. A printed, photographed colour is never exact, so the scale for a photo is generous; an exact colour has the usual scale.
  - `d` `number` — CIEDE2000 distance
  - `exact` `boolean` — the colour was read exactly (screenshot or PDF page)
- **`pjRows(p)`** → `Array<Object>` — One row per colour read on the page: the marker to use from your boxes, the ideal marker when you have run out of it, and how sure the choice is (conf: sure, close, pick = chosen by hand, none). Only the kinds of markers of the project are proposed (pjGroups), glitter sets never by themselves: a marker of another kind, even one picked by hand earlier, is left out while the project does not use that kind, except a glitter one, which the person chose and is kept (glits: the glitter ones to swap in, when asked for).
  - `p` `Object` — the project
- **`pjNeeds(rows)`** → `Marker[]` — Everything to buy for a project: the chosen or ideal markers that are épuisé or already on the shopping list.
  - `rows` `Array` — rows from pjRows()
- **`pjPending(rows)`** → `Object[]` — The markers a project needs that are épuisé and not yet on the shopping list.
  - `rows` `Array` — rows from pjRows()
- **`mLabel(m)`** → `string` — A marker as text: "Brand 123 (épuisé)".
  - `m` `Marker` — the marker (see mInfo)

### `buy-plan.js`

« Quoi acheter » : the fewest sets of the catalogue that would cover the colours of a project that your markers do not cover.

- **`pjOkDist(exact)`** → `number` — The largest distance for which a marker covers a colour of a project: « proche » on a photo, « très proche » on an exact colour.
  - `exact` `boolean` — the colour was read exactly (screenshot or PDF page)
- **`pjGaps(rows)`** → `Array<Object>` — The colours that no marker of yours covers well enough (a marker picked by hand always counts as covering).
  - `rows` `Array<Object>` — rows from pjRows()
- **`pjCoverage(gaps, kinds)`** → `Map<MarkerSet, Map<number, {r: Object, m: Marker, d: number}>>` — For each set you do not have (of the kind of the project), the markers that cover the colours your own markers leave open.
  - `gaps` `Array<Object>` — rows from pjGaps()
  - `kinds` `string[]` — the kinds of marker of the project ([] for any)
- **`pjBuyPlan(p, rows)`** → `{gaps: Object[], picks: Array<{set: MarkerSet, hits: Array<{r: Object, m: Marker, d: number}>}>, left: Object[]}` — What to buy to cover a project: sets chosen one after the other, each time the one that covers the most colours still open (the closest markers in a tie), three sets at most.
  - `p` `Object` — the project
  - `rows` `Array<Object>` — rows from pjRows()

### `home.js`

The call to action and the strip of projects on the home screen.

- **`projHomeHTML()`** → `string` — The call to action, then the strip of projects, on the home screen.

### `load.js`

Reading a photo file: canvas, colour detection and thumbnail.

- **`PJ_THUMB`** — The longest sides tried for the thumbnail kept with a project (the largest that fits first), and the most characters its data URL may have.
- **`pjThumb(cv)`** → `string` — The thumbnail kept with a project: a JPEG as large as the budget allows, so that it can be enlarged later.
  - `cv` `HTMLCanvasElement` — the picture
- **`pjCanvas(file)`** → `Promise<?HTMLCanvasElement>` — Draws a photo file on a canvas (1000 pixels on the longest side at most), once the browser has decoded it.
  - `file` `File` — the image
- **`pjLoad(file)`** → `Promise<?{cv: HTMLCanvasElement, det: Detection, exact: boolean, thumb: string}>` — Reads a photo file: canvas, colour detection (as a photograph, or exactly when the picture is a screenshot or a PDF page) and a JPEG thumbnail.
  - `file` `File` — the image

### `start.js`

Starting a project from a photo: analysis, first save, photo chooser.

- **`pjStart(file)`** — Starts a project from a photo: analysis screen, first save and the sheet of the new project.
  - `file` `File` — the image
- **`pickImage(fn)`** — Opens the photo chooser from a menu (a file input must be clicked during the touch that asked for it) and gives the chosen file to a function.
  - `fn` `function(File): void` — called with the photo
- **`pjPick()`** — Opens the photo chooser to start a project.

### `html.js`

Markup of a project: one colour row and the « à racheter » card.

- **`pjRowHTML(r, hl)`** → `string` — One colour of a project: the colour read, the marker proposed and the buttons.
  - `r` `Object` — a row of pjRows()
  - `hl` `boolean` — highlighted
- **`pjCartHTML(rows)`** → `string` — The « à racheter pour ce projet » card (or « tout est en stock »), and under it the way to « Quoi acheter ».
  - `rows` `Array` — rows from pjRows()

[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)

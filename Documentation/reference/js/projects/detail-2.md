# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `confidence.js` (continued)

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
- **`pjStockHTML(rows)`** → `string` — The « à racheter pour ce projet » card (or « tout est en stock »).
  - `rows` `Array` — rows from pjRows()

### `read-html.js`

The card « Lecture des couleurs » of a project: source of the picture, white balance and what each choice means.

- **`pjModeNames()`** → `string[]` — The name of each reading mode, in the order of PJ_MODE.
- **`pjSeg(act, cur, items)`** → `string` — A group of buttons (a segmented control) that sends data-v to a handler.
  - `act` `string` — data-act of the buttons
  - `cur` `number` — value of the button that is on
  - `items` `Array<Array>` — [value, label] of each button
- **`pjReadNote(p, L)`** → `string` — The sentence that explains the current reading mode, with the colour it relies on when there is one.
  - `p` `Object` — the project
  - `L` `Layer` — the sheet of the project (L.props.wbPick: waiting for a tap on something white)
- **`pjReadHTML(p, L)`** → `string` — The card « Lecture des couleurs »: a line that says how the colours were read and, when the photo is still in memory, the controls to change it.
  - `p` `Object` — the project
  - `L` `Layer` — the sheet of the project (L.props.rdOpen: the controls are shown)


[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)

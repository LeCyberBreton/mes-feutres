# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `store.js`

The open project in memory and the readers of the stored projects (S.j).

- **`PJ`** — The project open in memory: id, photo canvas, the two readings of the photo (det: as a photograph, dex: as a screenshot, each made when first needed), zoom and focus point.
- **`PJ_ZOOMS`** — Zoom levels of the project photo.
- **`pjAll()`** → `Array<Object>` — The stored projects, newest first.
- **`pjGet(id)`** → `?Object` — One stored project, or null (also for a deleted one).
  - `id` `string` — project id
- **`pjList(p)`** → `Array` — The colours of a project: [[hex, markerKey, x, y], …].
  - `p` `Object` — the project
- **`pjName(p)`** → `string` — The name of a project, with a default.
  - `p` `Object` — the project

### `group.js`

The kind of markers a project proposes: one at a time, acrylics are never mixed with alcohol markers.

- **`pjKinds()`** → `string[]` — The kinds a project can choose from: those of which you have markers with a known colour.
- **`pjMostOwned(ks)`** → `string` — The kind of which you have the most markers in stock (the first one in a tie).
  - `ks` `string[]` — the kinds to choose from, at least one
- **`pjGroup(p)`** → `string` — The kind of markers a project proposes: the one it was given (field g) while you have markers of that kind, otherwise the kind of the first marker picked by hand, otherwise the kind of which you have the most.
  - `p` `?Object` — the project, or null for none
- **`pjStartGroup()`** → `string` — The kind to give to a new project: the one of the latest project that has one (you tend to colour with the same markers), otherwise the kind of which you have the most.
- **`pjGroupHTML(p)`** → `string` — The switch between the kinds of markers, with a line that says they are not mixed; nothing when there is only one kind to choose from.
  - `p` `Object` — the project
- **`ACT.pjfam(t, L)`** — Chooses the kind of markers the project proposes (data-v), with undo.

### `mode.js`

How the colours of a project were read: automatic white balance, none, a white chosen by hand, or exactly.

- **`PJ_MODE`** — The reading modes, stored in the field m of a project (a project without that field was read with AUTO).
- **`pjMode(p)`** → `number` — The reading mode of a project.
  - `p` `Object` — the project
- **`pjHexFor(sm, m, white)`** → `string` — The colour to keep for a point read on the picture, according to the reading mode: the corrected one (AUTO), the colour as photographed (NONE, EXACT) or the colour corrected with the white pointed by hand.
  - `sm` `{hex: string, raw: string}` — the point, as the photo reader returns it
  - `m` `number` — reading mode
  - `white` `string` — the reference white of mode HAND, "RRGGBB"
- **`pjCanRead(p)`** → `boolean` — True when the picture of the open project is still in memory, so that its colours can be read again.
  - `p` `Object` — the project

### `detect.js`

Running the photo reader on the picture kept in memory: the reading as a photograph and the exact reading.

- **`pjDetect(cv, exact)`** → `Detection` — Runs the photo reader on a canvas.
  - `cv` `HTMLCanvasElement` — the picture
  - `exact` `boolean` — read it as a screenshot or a PDF page
- **`pjFirstRead(cv)`** → `{det: Detection, exact: boolean}` — The first reading of a new picture: a flat picture (screenshot, PDF page) is read exactly, anything else as a photograph. A flat picture in which nothing is found is read as a photograph too.
  - `cv` `HTMLCanvasElement` — the picture
- **`pjDetFor(m)`** → `?Detection` — The reading of the open project's picture that goes with a reading mode, made the first time it is needed.
  - `m` `number` — reading mode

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
- **`pjRows(p)`** → `Array<Object>` — One row per colour read on the page: the marker to use from your boxes, the ideal marker when you have run out of it, and how sure the choice is (conf: sure, close, pick = chosen by hand, none). Only the kind of markers of the project is proposed (pjGroup): a marker of another kind, even one picked by hand earlier, is left out while the project is on another kind.
  - `p` `Object` — the project
- **`pjNeeds(rows)`** → `Marker[]` — Everything to buy for a project: the chosen or ideal markers that are épuisé or already on the shopping list.
  - `rows` `Array` — rows from pjRows()
- **`mLabel(m)`** → `string` — A marker as text: "Brand 123 (épuisé)".
  - `m` `Marker` — the marker (see mInfo)


[← index.md](index.md) · [detail-2.md →](detail-2.md)

# js / calibrate

[Reference](../../index.md) › [js](../index.md) › [calibrate](index.md)

### `plan.js`

« Mesurer ma gamme » : which markers to measure, how the strokes read on the photo are paired with them, and the patch that saves the colours.

- **`CAL`** — How many markers can be measured on one sheet of paper, and how many are proposed at first.
- **`calOwn(set)`** → `number` — The markers of a set that have a colour of their own (measured or set by hand).
  - `set` `MarkerSet` — a set
- **`calFirst(set)`** → `string[]` — The markers to measure first: the next ones of the set without a colour of their own (the first ones when all have one).
  - `set` `MarkerSet` — a set
- **`calParse(set, text)`** → `{list: string[], unknown: string[]}` — Reads the numbers typed (« 600-611, 620 »), keeping those that exist in the set.
  - `set` `MarkerSet` — a set
  - `text` `string` — what was typed
- **`calSlots(n, k)`** → `number[]` — The first pairing: the strokes in reading order, one per marker; the strokes in excess go on extra rows.
  - `n` `number` — how many markers
  - `k` `number` — how many strokes
- **`calTrim(a, n)`** → `number[]` — Removes the empty rows at the end that have no marker.
  - `a` `number[]` — the rows
  - `n` `number` — how many markers
- **`calSwap(a, i, j)`** → `number[]` — Two rows swap their strokes.
  - `a` `number[]` — the rows
  - `i` `number` — one row
  - `j` `number` — the other
- **`calGap(a, i, n)`** → `number[]` — The marker of row i has no stroke: the strokes from that row on move down one row.
  - `a` `number[]` — the rows
  - `i` `number` — the row
  - `n` `number` — how many markers
- **`calDrop(a, i, n)`** → `number[]` — The stroke of row i is not one of the markers (a mark, a stain): it is dropped and the strokes after it move up one row.
  - `a` `number[]` — the rows
  - `i` `number` — the row
  - `n` `number` — how many markers

### `doubt.js`

« Mesurer ma gamme » : the rows to check (a stroke that looks more like another marker of the sheet) and the patch that saves the colours.

- **`calDoubts(cur, read)`** → `Array<?{d: number, to: number}>` — The rows where the stroke is clearly closer to the colour of another marker of the sheet than to the colour of its own marker: most likely the strokes are not in the order of the numbers. Markers without a known colour cannot be checked.
  - `cur` `string[]` — the colour each marker has now ('' when unknown), one per row
  - `read` `string[]` — the colour read on the stroke of each row ('' when the row has no stroke)
- **`calPatch(set, nums, read, skip)`** → `{c: Object<string, string>}` — The patch that gives each marker the colour read on its stroke.
  - `set` `MarkerSet` — the set
  - `nums` `string[]` — the numbers measured, one per row
  - `read` `string[]` — the colour read for each row ('' when none)
  - `skip` `Set<number>` — the rows left out (the doubts that were not confirmed)

### `photo.js`

« Mesurer ma gamme » : reading the photo of the strokes and writing the numbers as a short list.

- **`calRead(file, expect)`** → `Promise<?{strokes: Array<{x: number, y: number, r: number, hex: string, raw: string}>, url: string}>` — Reads the photo of the strokes: finds them, corrects the light with the white paper, and keeps a small picture to show them on.
  - `file` `File` — the photo
  - `expect` `number` — how many strokes there should be
- **`calSpec(list)`** → `string` — Writes a list of numbers as a short spec: "600, 601, 602, 610" gives "600-602, 610".
  - `list` `string[]` — the numbers

### `state.js`

« Mesurer ma gamme » : what the check screen shows, worked out from the state of the sheet.

- **`calView(L, set)`** → `{n: number, cur: string[], read: string[], doubts: Array, skip: Set<number>, saved: number}` — The rows of the check screen: for every row, the colour the marker has now, the colour read on its stroke, the doubts, and which rows will be saved.
  - `L` `Layer` — the sheet « calib » (props: nums, strokes, slots, ok)
  - `set` `MarkerSet` — the set that is measured

### `html-prep.js`

« Mesurer ma gamme » : the first screen (which markers, how to draw the patches, the photo button) and the screen shown while the photo is read.

- **`calHintHTML(set, r)`** → `string` — The line under the field of numbers: how many markers, from which to which, what is not in the set, and what will be replaced.
  - `set` `MarkerSet` — the set
  - `r` `{list: string[], unknown: string[]}` — the numbers typed, from calParse()
- **`calPrepHTML(L, set)`** → `string` — The first screen of « Mesurer ma gamme ».
  - `L` `Layer` — the sheet « calib »
  - `set` `MarkerSet` — the set
- **`calBusyHTML()`** → `string` — The screen shown while the photo is read.

### `html-review.js`

« Mesurer ma gamme » : the check screen (the photo with numbered pins, one row per marker, the button that saves).

- **`calSkeletonHTML(url)`** → `string` — The frame of the check screen: the photo, its pins, the summary and the rows. Written once per photo; the regions are then updated.
  - `url` `string` — the photo
- **`calPinsHTML(L, v)`** → `string` — The pins on the photo: a coloured circle with the number of the marker on each stroke that was read.
  - `L` `Layer` — the sheet « calib »
  - `v` `Object` — from calView()
- **`calSumHTML(L, v)`** → `string` — The line above the rows: how many strokes were read for how many markers, what is left open, or what to touch.
  - `L` `Layer` — the sheet « calib »
  - `v` `Object` — from calView()
- **`calRowHTML(L, v, i)`** → `string` — One row: the marker with the colour it has now, the colour read on its stroke and how far apart they are; a warning when the stroke looks like another marker.
  - `L` `Layer` — the sheet « calib »
  - `v` `Object` — from calView()
  - `i` `number` — the row
- **`calFootHTML(v)`** → `string` — The foot of the check screen: save the colours that are ready, or take another photo.
  - `v` `Object` — from calView()

[← index.md](index.md) · [detail-2.md →](detail-2.md)

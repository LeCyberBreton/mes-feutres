# js / detect

[Reference](../../index.md) › [js](../index.md) › [detect](index.md)

### `scan.js`

detectPalette(): the photo reader, from pixels to the list of swatches and their colours.

- **`detectPalette(img, opt)`** → `Detection` — Finds the colour swatches printed on a photographed page and reads their colours, corrected with the paper as white (automatic white balance). Everything runs on the phone; nothing is uploaded. Steps: working copy · paper colour · lighting removed · ink · erosion · shapes · swatches · colours · order. With opt.exact the picture is a screenshot or a PDF page and detectExact() reads it instead.
  - `img` `{data: Uint8ClampedArray, width: number, height: number}` — RGBA pixels
  - `opt` `{max?: number, te?: number, ti?: number, exact?: boolean}` — size and sensitivity tuning, exact reading

### `exact.js`

The reader for digital sources (screenshot, PDF page): same steps, but nothing to correct.

- **`detectExact(img, opt)`** → `Detection` — Finds the swatches of a screenshot or of the render of a PDF page. The background can be of any colour, even a perfectly flat one; the colours are read as they are (hex equals raw), so they are exact.
  - `img` `{data: Uint8ClampedArray, width: number, height: number}` — RGBA pixels
  - `opt` `{max?: number, te?: number, ti?: number}` — size and sensitivity tuning (ti is 2.5 here: no noise to ignore)

### `strokes.js`

detectStrokes(): the reader for strokes of felt-tip on white paper, used to measure the real ink of your own markers.

- **`detectStrokes(img, opt)`** → `Detection` — Finds the strokes (or small patches) of felt-tip on a photographed sheet of white paper and reads the colour of each one, with the paper as white, like detectPalette(): same working copy, paper, lighting and ink steps; then the shapes kept are the strokes (long and thin allowed) and the order is the reading order (rows from top to bottom, left to right), the rows being as thick as a stroke.
  - `img` `{data: Uint8ClampedArray, width: number, height: number}` — RGBA pixels
  - `opt` `{max?: number, te?: number, ti?: number, expect?: number}` — size and sensitivity tuning (ti is 5: pale inks count; te is 12: the streaks of a stroke are not edges); expect: how many strokes there should be


[← index.md](index.md)

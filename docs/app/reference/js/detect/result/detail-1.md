# js / detect / result

[Reference](../../../index.md) › [js](../../index.md) › [detect](../index.md) › [result](index.md)

### `colours.js`

Step 7 of the photo reader: the colour of each swatch.

- **`detMedian(arr)`** → `number` — Median of a list of numbers (the list is sorted in place).
  - `arr` `number[]` — values
- **`detSwatchColours(d, kept, lab)`** → `ScanSwatch[]` — Colour of each swatch = median of its (eroded) interior, in the normalised photo (hex) and in the raw photo (raw).
  - `d` `Scan` — the scan (planes R, G, B, normalised planes nR, nG, nB, and re)
  - `kept` `Component[]` — the swatches
  - `lab` `Int32Array` — label of every pixel

### `order.js`

Step 8 of the photo reader: reading order (rows from top to bottom, left to right in each row).

- **`detRadius(sw, W)`** → `number` — Median swatch radius: the working size of a swatch.
  - `sw` `ScanSwatch[]` — swatches
  - `W` `number` — working width, used when there are no swatches
- **`detReadingOrder(sw)`** → `ScanSwatch[]` — Estimates the tilt of the rows from the nearest right-hand neighbour of each swatch, groups the swatches into rows along that tilt and sorts each row from left to right. The array is reordered in place.
  - `sw` `ScanSwatch[]` — swatches (changed: reordered, with u and v added)

### `sample.js`

Manual reading: the colour under a tap on the photo, with the same corrections.

- **`detSampler(d, rad)`** → `function(number, number, number=): ?{hex: string, raw: string}` — Builds sample(xn, yn, rn): median colour of a small disc around a point of the photo, in the normalised photo (hex) and in the raw photo (raw).
  - `d` `Scan` — the scan (W, H, planes and normalised planes)
  - `rad` `number` — default radius (median swatch radius)

### `assemble.js`

The answer of the photo reader: the swatches (steps 4 to 8) put together with the paper colour and the manual reader.

- **`detEmpty(d, exact)`** → `Detection` — The answer when nothing can be read from the picture.
  - `d` `Scan` — the scan (W and H)
  - `exact` `boolean` — true when the exact (digital) reader was asked for
- **`detAssemble(d, ink, paper, exact)`** → `Detection` — From the ink mask to the answer: holes filled, erosion, shapes, swatches, colours and reading order.
  - `d` `Scan` — the scan, with the planes to read (nR, nG, nB) and the erosion half-size re
  - `ink` `Uint8Array` — the ink mask
  - `paper` `string` — colour of the paper (or of the background), "RRGGBB"
  - `exact` `boolean` — true when the colours were read as they are, without any correction


[← index.md](index.md)

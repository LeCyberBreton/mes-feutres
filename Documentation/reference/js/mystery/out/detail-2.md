# js / mystery / out

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [out](index.md)

### `pdf.js`

Hand-written vector PDF: 1 page, or 2 when the legend has its own page.

- **`mysPdf(d)`** → `Uint8Array` — Assemble the PDF file: objects, cross-reference table and trailer.
  - `d` `Object` — page model from mysDraw

### `preview.js`

Colour preview of the label map (what the finished picture will look like).

- **`mysPreview(lab, w, h, pal)`** → `Uint8ClampedArray` — Paint every pixel with the colour of its marker.
  - `lab` `Uint8Array` — palette index per pixel
  - `w` `number` — width
  - `h` `number` — height
  - `pal` `Array<{rgb: number[]}>` — palette

### `solution.js`

The solution: the label map painted with the colour of each zone's marker.

- **`mysSolution(r)`** → `{w: number, h: number, x: number, y: number, mmw: number, mmh: number, rgba: Uint8ClampedArray}` — The finished picture of a page, ready to be drawn under its outlines: one RGBA pixel per grid pixel, and where the grid lies on the page (millimetres).
  - `r` `Object` — result of mysResult (labels, w, h, k, draw)


[← detail-1.md](detail-1.md)

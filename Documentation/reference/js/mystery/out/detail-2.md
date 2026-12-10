# js / mystery / out

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [out](index.md)

### `legfit.js` (continued)


### `draw.js`

Page model in millimetres, shared by the SVG and PDF writers.

- **`mysDraw(st)`** → `Object` — Convert the fitted curves to page millimetres and gather numbers and legend.
  - `st` `Object` — state (curves, plan, o, pal, zones, peaks, w)

### `svg.js`

SVG writer: A4 page in millimetres, black 0.25 mm lines, <use> digits, side palette.

- **`mysSvgNums(d, white)`** → `string` — Markup of the zone numbers: one <use> per digit.
  - `d` `Object` — page model from mysDraw
  - `white` `boolean` — true for the numbers of the white zones, false for the others
- **`mysSvgWhite(d)`** → `string` — The numbers of the white zones in their own group, which can be hidden (mysWhiteSvg).
  - `d` `Object` — page model from mysDraw
- **`mysSvgLegend(d)`** → `string` — Markup of the palette column: swatch, number and marker name per row.
  - `d` `Object` — page model from mysDraw
- **`mysSvg(d)`** → `string` — Write the whole page as an SVG document.
  - `d` `Object` — page model from mysDraw
- **`mysSvgLegG(d)`** → `string` — The legend group (swatches, numbers, names) of a page model.
  - `d` `Object` — page model from mysDraw
- **`mysSvgLeg(d)`** → `string` — The legend page of a page model whose legend has its own page (d.two), as an SVG document.
  - `d` `Object` — page model from mysDraw

### `pdfdraw.js`

PDF page content stream. Drawing happens in millimetres, y down, through one `cm`.

- **`mysPdfPath(c, closed)`** → `string` — Stroked path of one curve (absolute cubics).
  - `c` `Float32Array` — curve in mm [x0, y0, (c1x, c1y, c2x, c2y, x, y)...]
  - `closed` `boolean` — close the sub-path
- **`mysPdfText(s)`** → `string` — Text as a PDF string literal (WinAnsi: characters above 255 become "?").
  - `s` `string` — raw text
- **`mysPdfContent(d, part)`** → `string` — Build the content stream of a page.
  - `d` `Object` — page model from mysDraw
  - `part` `string` — "draw" (picture only), "leg" (legend only); both by default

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

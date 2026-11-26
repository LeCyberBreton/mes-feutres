# js / mystery / out

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [out](index.md)

### `fmt.js`

Compact number and path formatting (0.01 mm resolution) for the SVG and PDF writers.

- **`mysFmt(n)`** → `string` — Format a count of hundredths as a short decimal: 1250 → "12.5", 5 → ".05", -300 → "-3".
  - `n` `number` — integer count of hundredths
- **`mysPathD(c, closed)`** → `string` — SVG path data of one curve, as relative cubics. Offsets are taken between rounded positions, so rounding never accumulates along the path.
  - `c` `Float32Array` — curve in mm [x0, y0, (c1x, c1y, c2x, c2y, x, y)...]
  - `closed` `boolean` — append "z"
- **`mysEsc(s)`** → `string` — Escape text for XML content.
  - `s` `string` — raw text

### `font.js`

Single-stroke digit font for the zone numbers (no font file, identical on every printer).

- **`mysArc(cx, cy, rx, ry, a0, a1, n)`** → `number[][]` — Sample an elliptic arc as a polyline (degrees, y axis pointing down).
  - `cx` `number` — centre x
  - `cy` `number` — centre y
  - `rx` `number` — radius x
  - `ry` `number` — radius y
  - `a0` `number` — start angle
  - `a1` `number` — end angle
  - `n` `number` — number of segments
- **`mysDigits()`** → `Object<string, number[][][]>` — Digit strokes on a 6 x 10 unit box, origin top-left, y down.
- **`mysGlyphs(u)`** → `{adv: number, polys: Object, defs: string}` — Scale the digits to millimetres and build the SVG <defs> that draw them.
  - `u` `number` — size of one font unit in mm (digit height = 10 u)

### `numbers.js`

Zone numbers: one per zone, at the spot found by the merge step.

- **`mysNumbers(st)`** → `{list: Array<{x: number, y: number, k: number, s: string, zone: number}>, miss: number}` — Place the number of every zone that has a spot. The merge step already removed the zones that are too small; zones still without a spot (merge pass limit reached) are counted in `miss` rather than given an illegible number.
  - `st` `Object` — state (zones, spots, plan, o, w)

### `legend.js`

Legend geometry: one compact cell per colour (number, swatch, marker name on one line), filled down the columns of the block that mysLayout reserved beside or under the picture.

- **`mysLegend(lay, pal, o, pen, paper)`** → `Array<Object>` — Lay the legend cells out (all values in mm).
  - `lay` `Object` — page layout from mysLayout (pal: x, y, rows)
  - `pal` `Array<{hex: string, rgb: number[], name: string}>` — palette, number = index + 1
  - `o` `Object` — options (legW, legH, penNote, paperNote)
  - `pen` `number` — palette index of the lead colour: o.penNote goes in a cell after the last colour, with the colour number
  - `paper` `number` — palette index of the paper: same with o.paperNote

### `legfit.js`

Legend back on page 1: the page was laid out for many colours (legend on page 2), but the run found few, and the picture leaves room for them beside or under it.

- **`mysLegPlace(lay, k, o)`** → `?Object` — The page-1 place of a legend of k cells next to a picture of a fixed size, or null. The picture keeps its size and place, so zones and numbers stay as they are.
  - `lay` `Object` — layout from mysLayout2 (pw, ph, box, pal.page2)
  - `k` `number` — legend cells
  - `o` `Object` — options (margin, gap, legW, legH)
- **`mysLegFit(st)`** — Moves the legend to page 1 when the palette found has at most legOnPage colours and fits beside or under the picture (st.plan.lay changes; nothing else does).
  - `st` `Object` — state (plan, pal, pen, paper, o)

### `draw.js`

Page model in millimetres, shared by the SVG and PDF writers.

- **`mysDraw(st)`** → `Object` — Convert the fitted curves to page millimetres and gather numbers and legend.
  - `st` `Object` — state (curves, plan, o, pal, zones, peaks, w)

### `svg.js`

SVG writer: A4 page in millimetres, black 0.25 mm lines, <use> digits, side palette.

- **`mysSvgNums(d)`** → `string` — Markup of the zone numbers: one <use> per digit.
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


[← index.md](index.md) · [detail-2.md →](detail-2.md)

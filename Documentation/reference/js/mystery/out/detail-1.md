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

### `tone.js`

Tone of the lines: the colour of the frame, the outlines and the digits of a page, changed afterwards in its SVG and its PDF without drawing the page again (the legend stays black).

- **`mysToneG()`** → `string` — The start of the outline group of a page SVG: its class, then the stroke colour that changes.
- **`mysToneHex(hex)`** → `string` — A colour as "#rrggbb" (lower case), or "" when it is not one.
  - `hex` `string` — colour, with or without "#"
- **`mysToneRG(hex)`** → `string` — The PDF stroke colour operator of a colour, always 20 bytes ("0.722 0.627 0.494 RG"), so that changing the tone of a PDF never moves a byte (its offsets and lengths stay right).
  - `hex` `string` — "#rrggbb"
- **`mysToneSvg(svg, hex)`** → `string` — The SVG of a page with its lines and digits in another colour.
  - `svg` `string` — page SVG written by mysSvg (or its solution)
  - `hex` `string` — "#rrggbb"
- **`mysToneOf(svg)`** → `string` — The colour of the lines of a page SVG.
  - `svg` `string` — page SVG
- **`mysToneAt(b, i)`** → `boolean` — True when the PDF bytes at i hold a tone operator ("d.ddd d.ddd d.ddd RG").
  - `b` `Uint8Array` — PDF bytes
  - `i` `number` — index of its first byte
- **`mysTonePdf(pdf, hex)`** → `Uint8Array` — The PDF of a page with its lines and digits in another colour (a copy, same length).
  - `pdf` `Uint8Array` — PDF written by mysPdf
  - `hex` `string` — "#rrggbb"
- **`mysToneCan(pdf)`** → `boolean` — True when the tone of this PDF can be changed (written by 2.35 or later).
  - `pdf` `Uint8Array` — PDF bytes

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


[← index.md](index.md) · [detail-2.md →](detail-2.md)

# js / mystery / out

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [out](index.md)

Page output: digit font, number placement, legend, SVG and hand-written PDF writers, preview.

## Files

- [`fmt.js`](detail-1.md) — Compact number and path formatting (0.01 mm resolution) for the SVG and PDF writers.
- [`font.js`](detail-1.md) — Single-stroke digit font for the zone numbers (no font file, identical on every printer).
- [`numbers.js`](detail-1.md) — Zone numbers: one per zone, at the spot found by the merge step.
- [`legend.js`](detail-1.md) — Legend geometry: one compact cell per colour (number, swatch, marker name on one line), filled down the columns of the block that mysLayout reserved beside or under the picture.
- [`draw.js`](detail-1.md) — Page model in millimetres, shared by the SVG and PDF writers.
- [`svg.js`](detail-1.md) — SVG writer: A4 page in millimetres, black 0.25 mm lines, <use> digits, side palette.
- [`pdfdraw.js`](detail-1.md) — PDF page content stream. Drawing happens in millimetres, y down, through one `cm`.
- [`pdf.js`](detail-1.md) — Hand-written single-page PDF (vector, standard Helvetica fonts, no compression).
- [`preview.js`](detail-1.md) — Colour preview of the label map (what the finished picture will look like).
- [`solution.js`](detail-2.md) — The solution: the label map painted with the colour of each zone's marker.

[detail-1.md →](detail-1.md)

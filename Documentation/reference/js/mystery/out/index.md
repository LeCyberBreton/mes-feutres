# js / mystery / out

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [out](index.md)

Page output: digit font, number placement, legend, SVG and hand-written PDF writers, preview.

## Files

- [`fmt.js`](detail-1.md) — Compact number and path formatting (0.01 mm resolution) for the SVG and PDF writers.
- [`tone.js`](detail-1.md) — Tone of the lines: the colour of the frame, the outlines and the digits of a page, changed afterwards in its SVG and its PDF without drawing the page again (the legend stays black).
- [`white.js`](detail-1.md) — Numbers of the zones left white (paper or white marker): kept apart in the SVG and the PDF so that they can be hidden and shown again without drawing the page again.
- [`font.js`](detail-1.md) — Single-stroke digit font for the zone numbers (no font file, identical on every printer).
- [`numbers.js`](detail-1.md) — Zone numbers: one per zone, at the spot found by the merge step.
- [`legend.js`](detail-1.md) — Legend geometry: one compact cell per colour (number, swatch, marker name on one line), filled down the columns of the block that mysLayout reserved beside or under the picture.
- [`legfit.js`](detail-1.md) — Legend back on page 1: the page was laid out for many colours (legend on page 2), but the run found few, and the picture leaves room for them beside or under it.
- [`draw.js`](detail-2.md) — Page model in millimetres, shared by the SVG and PDF writers.
- [`svg.js`](detail-2.md) — SVG writer: A4 page in millimetres, black 0.25 mm lines, <use> digits, side palette.
- [`pdfdraw.js`](detail-2.md) — PDF page content stream. Drawing happens in millimetres, y down, through one `cm`.
- [`pdf.js`](detail-2.md) — Hand-written vector PDF: 1 page, or 2 when the legend has its own page.
- [`preview.js`](detail-2.md) — Colour preview of the label map (what the finished picture will look like).
- [`solution.js`](detail-2.md) — The solution: the label map painted with the colour of each zone's marker.

[detail-1.md →](detail-1.md)

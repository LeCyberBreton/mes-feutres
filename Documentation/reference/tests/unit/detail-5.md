# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `model-wish.test.js` (continued)

- a set to buy is listed after the markers to buy, with its shop link
- only catalogue sets can be on the list: a deleted set of your own never is

### `mystery-async.test.js`

Browser glue test with a stubbed canvas: same result as the synchronous path.

- mysBuildAsync plans the grid, reports progress in order, and matches the sync path
- worker reply carries the SVG and statistics but not the label map
- worker reply adds the PDF bytes only when asked

### `mystery-color.test.js`

Colour stage tests: Lab, CIEDE2000 against scikit-image, catalogue, palette choice.

- Lab conversion matches scikit-image on reference colours
- CIEDE2000 matches scikit-image (Sharma pairs, edge cases, 300 random pairs)
- hex parsing accepts #rgb and #rrggbb and rejects the rest
- catalogue keeps valid markers, normalises hex and adds Lab
- palette choice picks the markers closest to the picture colours, once each
- minSep keeps near-identical markers apart; assignment follows the nearest marker

### `mystery-fit.test.js`

Curve fitting tests: Douglas-Peucker, Bezier error bound, corners, closed loops.

- simplify keeps the ends, drops collinear points, keeps a real bend
- open chain fit stays within the tolerance of a noisy arc and keeps its ends
- closed loop fit returns to its start, even for a tiny loop
- sharp corners do not overshoot

### `mystery-grid.test.js`

Grid stage tests: bilateral smoothing, majority filter, zones, distance transform, poles.

- bilateral smoothing keeps flat areas and sharp edges, and reduces noise
- majority filter removes isolated pixels and 1 px lines, keeps blocks, keeps the input
- zones use 4-connectivity and report area and label
- distance map equals brute force distance to the nearest border pixel
- pole of a rectangle is its centre and its radius is half the short side

### `mystery-out.test.js`

Output tests: number formatting, relative path data, digit font, XML escaping.

- mysFmt writes short decimals from hundredths
- path data reads back to the rounded input, with no drift along the path
- digit font: ten digits, strokes inside the 6 x 10 box, definitions for <use>
- XML escaping and PDF text escaping

### `mystery-run.test.js`

End-to-end tests: size, exact frame, digit clearance, SVG/PDF validity, async path.

- result: every zone numbered, palette consistent, SVG far below 300 KB
- frame: exact rectangle, chain ends on the frame are exact, no curve leaves it
- digit clearance: no line enters a number box (plus 0.1 mm)
- SVG is well formed and contains one <use> per digit
- PDF: header, objects at their xref offsets, stream length, trailer
- same input, same output; empty collection is refused

### `mystery-style.test.js`

Repository rules for src/js/mystery: size, header, JSDoc, naming, index.json, offline.

- every file has at most 100 lines and 100 columns
- SPDX header and @file comment come first
- only functions at top level, all prefixed mys, all documented, names unique
- index.json lists every file and folder of its directory, and nothing else
- no network access and no inline styles in the sources

### `mystery-trace.test.js`

Tracing tests: every shared border once, nothing on the frame, pinned ends, Taubin.

- a vertical split gives one open chain from frame to frame
- a T junction gives three chains that meet at the junction vertex
- an island gives one closed loop of 12 vertices
- on random maps every edge is walked exactly once and none lies on the frame
- Taubin keeps the ends fixed, keeps a loop size, flattens a zig-zag

### `mystery-zones.test.js`

Zone clean-up tests: merging, number spots, thin parts, palette compaction.

- a speck is absorbed by its surroundings; big zones stay
- a number spot exists for a 6 mm zone and not for a 2 mm one
- thin tails are cut, wide shapes keep their outline
- compaction renumbers the labels that are still used


[← detail-4.md](detail-4.md) · [detail-6.md →](detail-6.md)

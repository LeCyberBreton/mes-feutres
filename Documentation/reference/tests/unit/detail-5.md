# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `model-spec.test.js`

Number lists of a set ("1-10, 12, A3"): ranges, padding, duplicates, errors and limits.

- a list of numbers and ranges becomes the numbers, in order, without duplicates
- leading zeros are kept across a range
- names with letters are accepted as they are
- an empty or missing text gives an empty list
- bad ranges and symbols are reported, the rest is still read
- a huge list is cut with an ellipsis instead of freezing the page

### `model-suppliers.test.js`

The suppliers (not brands): the list, a price and a link per marker, the price of a whole set, the cheapest and the old prices of the shopping list.

- the suppliers are the person\'s own list, by name, without the deleted ones and the nameless ones
- a link is kept only when it is an http or https address; a price only when it is a positive number
- a marker has its own price and link at a supplier, else the price of its set
- the cheapest supplier is marked, only when there are at least two prices to compare
- the price counts: prices of markers and of sets, per supplier
- the prices of the shopping list per set become the supplier « Ma boutique », once
- the price text uses the decimal separator of the language, nothing without a price

### `model-wish.test.js`

Sets to buy: the shopping list takes whole sets, its badge and its text, and how a set leaves the list.

- a set on the shopping list counts as something to buy; coming back to the collection takes it off the list
- a set to buy is listed after the markers to buy, with its shop link
- only catalogue sets can be on the list: a deleted set of your own never is

### `mystery-async.test.js`

Browser glue test with a stubbed canvas: same result as the synchronous path.

- mysBuildAsync plans the grid, reports progress in order, and matches the sync path
- worker reply carries the SVG and statistics but not the label map
- worker reply adds the PDF bytes only when asked

### `mystery-cells.test.js`

Mystery cut: cells of about cellMm, same colours, every cell numbered, same page twice.

- cells: every pixel has a cell, the tiling is the same each time, about c pixels wide
- the cut keeps the colour of every pixel and numbers every cell
- neighbouring cells carry the same number, so the outlines do not show the picture
- smaller cells, more zones; 0 means no cut

### `mystery-color.test.js`

Colour stage tests: Lab, CIEDE2000 against scikit-image, catalogue, palette choice.

- Lab conversion matches scikit-image on reference colours
- CIEDE2000 matches scikit-image (Sharma pairs, edge cases, 300 random pairs)
- hex parsing accepts #rgb and #rrggbb and rejects the rest
- catalogue keeps valid markers, normalises hex and adds Lab
- palette choice picks the markers closest to the picture colours, once each
- minSep keeps near-identical markers apart; assignment follows the nearest marker
- precise uses every colour asked for (up to 30) when the photo and the range allow it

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
- blur: 0 keeps the grid, a fine stripe texture fades, a flat colour stays flat
- detex: a balanced weave is blurred, thin lines on a plain board stay sharp

### `mystery-ink.test.js`

Ink stage tests: lead detection, walled zones, centre lines, chains, preset, options.

- ink off by default: the ink stage is a no-op and nothing is stamped
- mask: the cross and the vein are ink, the glass is not
- the lines never take a palette colour and the cells stay four zones
- a vein inside a zone is drawn as its own chain, a border is not drawn twice
- skeleton: a thick bar becomes one centre line, walked in one chain
- filters: local levels follow uneven light, spread is a window min / max
- the whole run stays valid in lead mode: SVG parses, every numbered zone has a spot

[← detail-4.md](detail-4.md) · [detail-6.md →](detail-6.md)

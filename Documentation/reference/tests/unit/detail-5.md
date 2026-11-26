# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `model-kinds.test.js` (continued)

- a product that changes kind moves its markers with it

### `model-search.test.js`

Searching the collection: list filters, text search, sorting by hue, and the closest marker to a colour.

- each filter keeps only the matching markers
- "nocol" lists the markers whose colour is not known yet
- a number is found whole or without its leading zeros; text is found without accents or case
- a colour name finds the markers of that colour
- a family filter keeps only that family; sorting by hue orders the markers
- nearest finds the marker with the same colour first, at distance 0
- nearest can skip a marker, ignore out-of-stock ones and cap the distance
- closeWord turns a distance into a word
- a search that starts with a brand or a product looks for the rest in that product

### `model-spec.test.js`

Number lists of a set ("1-10, 12, A3"): ranges, padding, duplicates, errors and limits.

- a list of numbers and ranges becomes the numbers, in order, without duplicates
- leading zeros are kept across a range
- names with letters are accepted as they are
- an empty or missing text gives an empty list
- bad ranges and symbols are reported, the rest is still read
- a huge list is cut with an ellipsis instead of freezing the page
- spaces around the dash of a range are allowed
- letters typed apart from their number join it, instead of becoming markers of their own
- a range with the same letters on both ends gives every number in between

### `model-suppliers.test.js`

The suppliers (not brands): the list, a price and a link per marker, the price of a whole set, the cheapest and the old prices of the shopping list.

- the suppliers are the person\'s own list, by name, without the deleted ones and the nameless ones
- a link is kept only when it is an http or https address; a price only when it is a positive number
- a marker has its own price and link at a supplier, else the price of its set
- the cheapest supplier is marked, only when there are at least two prices to compare
- the price counts: prices of markers and of sets, per supplier
- the prices of the shopping list per set become the supplier « Ma boutique », once
- the price text uses the decimal separator of the language, nothing without a price
- an amount is read with its currency and its spaces; what is not an amount is reported
- a supplier that does not sell a marker gives it no price, not even the price of its set, and is left out of the list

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


[← detail-4.md](detail-4.md) · [detail-6.md →](detail-6.md)

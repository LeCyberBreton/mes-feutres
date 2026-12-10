# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `mystery-run.test.js` (continued)


### `mystery-smooth.test.js`

Border noise: the vote filter on labels and the Gaussian smoothing of chains.

- vote: a rippled straight border becomes straight, a large shape stays, r < 1 changes nothing
- gauss: ends stay, a straight chain stays straight, a noisy one gets calmer
- gauss: a small loop keeps most of its size (sigma capped at a twelfth of its length)
- the whole run: shorter borders, every zone numbered, the page still valid

### `mystery-same.test.js`

The faster grid filters give exactly the values of their plain versions (tests/unit/mystery/plain*.js).

- the blur by blocks gives the plain blur, bit for bit, at any size
- with a mask, the needed pixels are the plain blur and the blocks without any are skipped
- the photo without texture is kept as it is by mysDetex
- the fill from the nearest known pixel gives the plain one
- the box filter and the minimum and maximum filters give the plain ones, bit for bit
- the smoothing by bands gives the whole smoothing, and a too narrow overlap does not
- helpers only with four processors or more, and bands only for big grids

### `mystery-same-grid.test.js`

2.39: the bilateral pass with its weight table and the distance transform by blocks of columns give exactly the values of their plain versions (tests/unit/mystery/plain-grid.js).

- the bilateral pass gives the plain one, bit for bit, at every spacing and size
- the distance transform by blocks gives the plain one, bit for bit

### `mystery-rezone.test.js`

2.39: after a merge pass, mysRezone gives the zones of mysFlood, mysDistPatch the map of mysDist, and the incremental merge ends in the same state as the plain loop.

- the zones after a pass are those of mysFlood, numbered the same way
- the patched distance map is mysDist, or the patch says it could not prove it
- a lone speck in a stripe is patched, and the patch matches mysDist
- the incremental merge ends in the state of the plain loop, on every preset

### `mystery-size.test.js`

Size mode of the A4 page: a marker of one group for the small zones, another for the large ones.

- without a threshold nothing changes: no preview and every marker is a free choice
- size mode gives a preview, keeps every zone numbered and the palette within its limit
- a very high threshold makes every zone small, a very low one makes every zone large
- a threshold in the middle uses both groups, and a small zone never carries a large-zone marker
- the threshold can change without computing the page again
- with the mystery cut a cell takes the size of its whole shape, not of the cell

### `mystery-style.test.js`

Repository rules for src/js/mystery: size, header, JSDoc, naming, index.json, offline.

- every file has at most 100 lines and 100 columns
- SPDX header and @file comment come first
- only functions at top level, all prefixed mys, all documented, names unique
- index.json lists every file and folder of its directory, and nothing else
- no network access and no inline styles in the sources

### `mystery-tone.test.js`

Tone of the lines: the frame, outlines and digits change colour in the SVG and the PDF of a finished page, without moving a byte of the PDF, and the legend stays black.

- a new page is black, with its outline group marked and a fixed-width colour in the PDF
- the SVG takes the tone for its lines and digits, the legend stays black, and the tone can change again
- a colour that is not one leaves the SVG and the PDF as they are
- the PDF changes tone in a copy of the same length, so its offsets still hold, and back to black
- a two-page PDF (legend on page 2) changes tone on both pages, the legend still black
- a PDF from before 2.35 (black written as « 0 G 0 g ») cannot change tone

### `mystery-trace.test.js`

Tracing tests: every shared border once, nothing on the frame, pinned ends, Taubin.

- a vertical split gives one open chain from frame to frame
- a T junction gives three chains that meet at the junction vertex
- an island gives one closed loop of 12 vertices
- on random maps every edge is walked exactly once and none lies on the frame
- Taubin keeps the ends fixed, keeps a loop size, flattens a zig-zag

### `mystery-warp.test.js`

Straightening a photo: homography, warp, automatic corners.

- homography: the rectangle corners go to the four given corners
- size: longest opposite sides, capped
- warp: the corners of the whole photo give the photo back
- auto corners on a plain wall, then the warp gives a straight red | blue picture
- auto corners: none when the picture fills the photo
- auto corners: none when the blob runs along three edges (a shelf, not a picture)

[← detail-6.md](detail-6.md) · [detail-8.md →](detail-8.md)

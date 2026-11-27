# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `mystery-detail.test.js`

Detail tests: smoothing reach in millimetres, 6-bit histogram, walled cells opened, the presets from the least to the most detailed.

- smoothing taps double until the reach is covered
- a wider reach still keeps a sharp edge and copies when there is no pass
- 6-bit histogram splits close dark colours that 5 bits join, and assignment follows it
- a cell walled in by light lines is opened towards the cell beyond
- presets go from the least to the most detailed
- the ultra preset builds a page where every zone has its number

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

### `mystery-lead.test.js`

Stained glass and precise modes: vivid colours, leads as zones, smaller numbers.

- vivid: levels go back to 0..255 and colours move away from grey; 0 keeps the photo
- scales: one size by default, three down to digitMinMm when set
- lead mode: the leads are outlined, never filled, and take the darkest marker
- the cells stay apart and the leads keep their own outline
- precise: finer than fine, no ink, every zone numbered
- small numbers: a scaled number is drawn with a matrix in the SVG and fits its zone
- chroma weight: a small saturated area wins a palette slot over one more grey

### `mystery-legpage.test.js`

Many colours: above 30 the legend has its own page (PDF page 2, separate SVG).

- up to 30 colours the legend stays beside the picture, on one page
- above 30 colours the picture takes page 1 and the legend fits page 2
- few colours found, a narrow photo: the legend comes back beside the picture, on one page
- few colours found, but the photo fills the page: the legend stays on page 2

### `mystery-lines.test.js`

Light lines kept as white zones, texture left alone, corners kept sharp.

- light mask: the frets are found, the weave and the plain areas are not
- the frets become white "paper" zones without a number, the cells between keep theirs
- extent filter: a long line stays, a compact speck goes
- corners: a square is cut at its four corners, a circle is not cut

### `mystery-out.test.js`

Output tests: number formatting, relative path data, digit font, XML escaping.

- mysFmt writes short decimals from hundredths
- path data reads back to the rounded input, with no drift along the path
- digit font: ten digits, strokes inside the 6 x 10 box, definitions for <use>
- XML escaping and PDF text escaping
- layout: the legend goes where it leaves the largest picture, never over it

### `mystery-reuse.test.js`

Keeping the lines and the smoothing for the next calculation gives the same page as computing them again, and the key changes with everything they depend on.

- another number of colours or fewer markers: same page with the kept lines and smoothing
- the key changes with the photo, the finesse, the orientation and the smoothing options

### `mystery-run.test.js`

End-to-end tests: size, exact frame, digit clearance, SVG/PDF validity, async path.

- result: every zone numbered, palette consistent, SVG far below 300 KB
- frame: exact rectangle, chain ends on the frame are exact, no curve leaves it
- digit clearance: no line enters a number box (plus 0.1 mm)
- SVG is well formed and contains one <use> per digit
- PDF: header, objects at their xref offsets, stream length, trailer
- same input, same output; empty collection is refused

[← detail-5.md](detail-5.md) · [detail-7.md →](detail-7.md)

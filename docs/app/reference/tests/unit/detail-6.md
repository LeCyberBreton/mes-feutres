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
- a grey gradient gets close shades in precise, ultra and lead, not in normal

### `mystery-faces.test.js`

The « Visages » mode: faces found, map of their parts, more colours and an outline for the face, every zone numbered, and a page made as any other when there is nobody.

- a drawn face is found whatever the tone of the skin, and nobody on the empty wall
- the map tells the eyes, the skin, the hair and the wall apart
- the outline of the face is a border of zones even before a wall of the same colour
- every zone has its number, from the lightest marker to the darkest
- without a face the page is made as any other, and says so
- the kept first stages give the same page with another number of colours

### `mystery-face-net.test.js`

The small pieces under the « Visages » mode: operations of the networks, squares looked at, one face per place, joined squares, the queue of the zones.

- convolutions: a 1 x 1 kernel mixes the channels, a 3 x 3 one of ones adds the neighbours
- pooling, enlarging and channel by channel products
- the squares cover the whole photo, in portrait and in landscape
- one face per place: the best score wins, a face further away stays
- overlapping squares are joined, also in a chain
- the queue gives its entries from the smallest to the largest

### `mystery-face-true.test.js`

The « Visages » mode is faithful: irises and teeth keep their colour, the skin is not stained.

- the iris and the teeth keep their own colour, whatever the skin
- neighbouring shades of skin get markers that differ as they do, not one orange and one green
- the pupil is darker than the iris, and the reflection of the light stays white paper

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

[← detail-5.md](detail-5.md) · [detail-7.md →](detail-7.md)

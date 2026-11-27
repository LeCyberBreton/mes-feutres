# Mystery page: the pipeline

[Documentation](../index.md) › [Architecture](index.md)

Nine stages run in this order (`mysStages()`); each one reads and writes the state `st`, so the
driver can pause between them. Lengths are millimetres, `s` is the size of a grid pixel in mm.

## Ink (optional, `lead` preset)

0. **ink** (`ink/`, `color/vivid.js`): off by default. The `precise` and `lead` presets (smaller
   numbers, leads as zones, vivid colours) are described in `mystery-ink.md`, the
   straightening in `mystery-warp.md`.

## Colours

1. **smooth** (`grid/smooth.js`): 5 x 5 bilateral filter on the RGB grid (range sigma 30, one
   pass). It flattens noise and texture, and keeps the edges that make the zones. With `smoothMm`
   (0.7 mm in `precise`, `ultra` and `lead`) the 5 x 5 taps are spread 1, 2, 4... pixels apart in
   successive passes until they reach that many millimetres (`mysSmoothSteps`): at 8 px/mm a single
   5 x 5 pass only covered 0.25 mm, so reflections and grain stayed as specks.
2. **palette** (`color/`): a histogram with 5 bits per channel (6 with `histBits` in `precise`,
   `ultra` and `lead`, with `maxBins` 4000) gives the occupied colour cells
   (at most `maxBins`, the most populated first) with their mean Lab value. A real CIEDE2000
   matrix compares every cell with every owned marker. Markers are added one by one (greedy
   facility location): each time the one that lowers the weighted colour error most, where a
   cell weighs `count^0.75` so that small but distinct colours still count, times
   `1 + chroma / chromaW` when `chromaW` is set (20 in `lead`: a small red window beats one more
   grey). Two chosen markers
   stay at least `minSep` apart. A swap pass (as in k-medoids) then improves the choice. The
   palette stops at `colors`, or earlier when the gain falls under `minGain`, never under
   `minColors`. Palette numbers follow lightness: 1 is the lightest.
3. **assign**: every cell takes the nearest chosen marker (CIEDE2000), then every pixel its
   cell's marker.
4. **mode**: 3 x 3 majority filter, twice. A pixel changes only when the winner has 5 votes.
   An optional vote over a disc of `voteMm` (`grid/vote.js`, off by default) gives each pixel
   the colour that covers most of its neighbourhood; it shortened the borders by 18 % but
   rounded frets and small inlays, so it is left off.

## Zones

5. **merge** (`zones/`): zones are 4-connected components (union-find). A zone is merged when it
   is smaller than `minAreaMm2` or when its number does not fit. It joins the neighbour whose
   colour is closest, cost = distance / (0.25 + share of the border), so a long shared border
   wins over a tiny one. The first two passes only look at the area; the next ones use the exact
   test below. After the merge the thin parts are cut: an opening with a disc of diameter
   `minWidthMm` removes every sliver that a marker tip could not colour, and the freed pixels go
   to the nearest zone. A second merge loop and a renumbering finish the stage.

**Number spot.** The exact Euclidean distance map (Felzenszwalb and Huttenlocher) gives the
pole of a zone, the centre of the plateau where the distance is nearly maximal. If the number
box (1 digit: 0.6 x 1.0 digit heights, 2 digits: 1.3 x 1.0) with `clearMm` plus a smoothing
allowance of 1.2 pixels fits at the pole, that is the spot; else nine nearby centres are tried.
With `digitMinMm` (1.1 mm in `lead`, digits 1.6 mm) the same test is repeated at two smaller
sizes before the zone counts as having no spot; the SVG draws such a number with a `matrix`.
The test looks at every pixel of the box: no foreign pixel, no border closer than the clearance.
A zone with no spot is merged away. The loop ends when every zone has a spot, or after
`maxMerge` full passes; `stats.unnumbered` counts the zones left without a number (none in
our runs).

## Lines

6. **trace** (`trace/lattice.js`, `walk.js`): the unit edges between pixels of different zones
   form a lattice; edges on the picture frame are never marked. Chains start at junctions and
   frame contacts, then closed loops are taken. Each edge is walked once, so a border shared by
   two zones is ONE line (never two lines side by side). A test checks "edges walked = edges
   marked" on random maps.
7. **fit** (`taubin.js`, `gauss.js`, `simplify.js`, `bezier.js`, `fit.js`): Taubin smoothing (lambda 0.5,
   mu -0.53, `taubin` iterations) removes the pixel staircase without shrinking the shapes; the
   two ends of a chain stay fixed, so lines that meet at a junction still meet. Then a Gaussian
   of `curveMm` (0.3 mm, `gauss.js`) takes out the ripples a few pixels long that Taubin keeps;
   an open chain is mirrored through its ends so they do not move, and on a closed loop sigma is
   at most a twelfth of its length (13 % shrink at most). Douglas-Peucker
   keeps the needed vertices, then cubic Bézier segments (Hermite form) are fitted; a segment
   that strays more than `fitTol` pixels is split at its worst vertex and fitted again. Turns
   sharper than about 57 degrees stay corners. SVG files weigh 50 to 90 KB (first prototype:
   693 KB).

## Page

8. **draw** (`layout.js`, `out/draw.js`): A4, margin 5 mm, gap 3 mm. The legend is a block of
   compact cells (30 x 5.5 mm: number, swatch, marker name on one line), either a column beside
   the picture or a band under it; with orient "auto" both orientations and both places are
   tried, and the one that gives the largest picture wins (a square photo: 400 cm2 instead of
   272 with the old fixed column; a 2.2:1 photo: 371 instead of 268).
   Curves and numbers are converted to millimetres. The frame is a `<rect>` with mitred corners.
9. **svg** (`out/svg.js`): black lines of 0.25 mm, no fill. Path data uses relative cubic
   commands in integer hundredths of a millimetre, with the rounding error carried along so
   that it never builds up. Digits are strokes of 2.4 mm height defined once in `<defs>` and
   drawn with `<use>`, so printing never depends on a font. Each legend cell has the number
   (bold, 3.2 mm), a 7 x 4 mm swatch of the marker colour and its name (14 characters at most,
   2.1 mm) in the standard Helvetica.

`mysPdf(draw)` writes the same page by hand: one content stream, the standard fonts Helvetica
and Helvetica-Bold, a cross-reference table. SVG and PDF agree to within 2 pixels at 150 dpi.

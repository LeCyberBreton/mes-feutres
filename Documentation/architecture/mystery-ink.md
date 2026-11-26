# Mystery page: precise and stained-glass modes, mystery cut, straightening

[Documentation](../index.md) › [Architecture](index.md)

Two presets and one tool aim at a coloured page that looks like the photo. Nothing is printed
in black: every area, the leads included, is left for the person to colour.

## `precise` ("Précis"): any photo

Built on `fine` with an 8 px/mm grid (so 1 mm details such as frets are 8 points wide), `minAreaMm2`
2, `minWidthMm` 0.6, one mode pass and smaller digits (1.6 mm, down to `digitMinMm` 1.1 mm: two
smaller sizes are tried before a zone counts as having no room, the SVG draws them with a `matrix`).
In the merge a zone without room for its number joins its closest neighbour through any shared
border, so `stats.unnumbered` is 0. The palette weighs each colour cell by `1 + chroma / chromaW`
(`chromaW` 40) so that a small bright area (an eye, a red window) wins a slot over one more grey. A
light Gaussian blur (`blurMm` 0.6, `grid/blur.js`, `mysDetex`: only where edges are dense and light
and dark balanced, so frets and strings stay sharp) runs before the bilateral filter, which would
otherwise keep a fine texture (a woven grille, a fabric) as edges and split it into blotches; on the
test photos below it changes the match by less than 0.1. `minGain` is 0, so the palette takes every
colour asked for (10, 14, 18, 22, 26 or 30 on the screen) unless `minSep` forbids it; with the
360-marker range, 20 colours instead of 14 match the test photos a little better (cat 6.22 → 6.08)
with about 10 % more areas; 30 colours: astronaut 8.32 → 8.03, the cat stops at 24 distinct colours.
Above 7.5 mm per row the legend is one column, below two. Measured on four free test photos (scikit-
image: astronaut, cat, coffee, rocket; each numbered zone painted with its marker and compared with
the photo, CIEDE2000): 7.5 to 9.7 against 8.5 to 9.9 for `fine`, with two to four times more zones
(150 to 210). Colour correction and line detection were tried there and left out: they made ordinary
photos worse (brighter cat, black night sky).

Thin light lines (`ink/light.js`, `lineLight`): a white top-hat of the luminance over `lineMm`
(0.8 mm) above `lineHat` (60), chroma under 70, outside fine textures (`mysTexture`), with an
extent of at least `lineLenMm` (3 mm), finds a white or silver binding and frets. These pixels go
through the ink path (protected from the mode filter and the merge, `inkZone`), then become zones
of the paper (`mysPaper`, white, legend note `paperNote`): too narrow for a number, they are left
white. Corners (`trace/corner.js`, `cornerMm` 0.8, turns over 60°) cut the chains before smoothing
so rectangles keep their corners. On a guitar photo the board, its frets and binding come out as
in the photo; the colour match stays within 0.2 of the version without them.

## `lead` ("Vitrail"): stained glass and drawings with black outlines

`precise` plus three options.

0. **ink** (`ink/`): with `ink: 1`, the dark lead lines are found (local black and white levels,
   hysteresis, black-hat for faint lines, size filter, gaps sealed) and painted over from their
   neighbours so they never reach the palette. After the mode filter they are stamped with the
   label `mysInk()` (255) so each glass cell is its own zone. A cell walled by lead on every side
   with no room for a number becomes lead. Options: `ink`, `inkLo`, `inkHi`, `inkFine`,
   `inkMinMm2`, `inkLenMm`, `inkSwallowMm2`, `inkShare`.
   - `vivid` (1.4, `color/vivid.js`), applied first: white balance and levels from the mean colour
     of the brightest and darkest 1 %, then colours pushed away from grey. A puzzle photographed
     under a lamp has its white near 210; without this the palette spent four slots on greys.
   - `inkZone` (`ink/pen.js`): after the merge the leads stay zones of their own (specks under
     `inkDotMm2` go to their neighbour), so both edges of a lead are traced like any border. They
     take the darkest marker owned (`mysPen`), added at the end of the palette when needed, and
     get a number where one fits. The legend row of that marker carries `penNote` (the screen
     passes "zones sans numéro"): a narrow area without a number is a lead.
   - `chromaW` 20.

Measured on a photo of a stained-glass picture (as above): 24.1 with thin lines and the old palette, 15.1
with this mode; area left without a number 15 % → 0.

## Mystery cut (`cellMm`, `zones/cells.js`, `zones/split.js`)

With `cellMm` (the screen offers 18, 13, 9, 6, 4 or 3 mm; 0 = off, any preset), every colour zone is
cut by a Voronoi tiling of about that size, so the outlines no longer show the picture and
neighbouring cells often carry the same number. The seeds sit on a jittered square grid (fixed
pseudo-random sequence: the same photo gives the same page) and distances are measured in a
gently waved plane, so cell borders curve like the colour borders and cannot be told from them.
The cut runs at the end of the merge stage: each cell keeps the colour of its zone; a cell with
no room for its number joins the sibling cell (same zone) it borders most, and only goes to a
sibling without room when that one is larger, so no move goes round in a circle; spots are
then placed again. Before that, a cell larger than 1.5 times c x c (the waves and the jitter stretch
some) is cut again by a finer tiling (0.6 c, another seed): at 10 mm the largest cell went from
169 to 148 mm2. The colour of every pixel is unchanged. A guitar photo at 10 mm: 60 zones
become 560, all numbered, in 0.5 s more.

For cells of 6 mm and less, the screen also makes the digits smaller (`PA_SMALL` in
`projects/page-a4-items.js`): at 3 mm the digits are 1.3 mm high (0.9 mm at least), at 4 mm 1.7 mm,
and the smallest zone allowed drops to 4 and 5 mm2, so that a number still fits nearly every cell
instead of the cells merging back. People colouring such pages use a magnifier and good light; the
sheet says so under the settings (`paDigitMm`). On a synthetic photo at 3 mm: about 4,000 cells, all
numbered, an SVG of about 850 KB.

## Straightening (`warp/`)

`mysHomog` solves the 8 x 8 system of the homography from the rectangle to four corners (top
left, top right, bottom right, bottom left); `mysWarpSize` takes the longer of each pair of
opposite sides; `mysWarp` reads every pixel with bilinear interpolation. `mysAutoQuad` proposes
the corners of a picture on a plain background: background = the most frequent 16-level colour
of the outer ring (a median fails when the picture touches two edges), mask of pixels more than
40 away, closing and opening, largest blob over 20 % of the photo, corners = extremes of x + y
and x - y. It returns null when nothing stands out. The screen (`projects/page-a4-warp.js`)
shows the photo with four handles to drag (pointer events), proposes the automatic corners,
and replaces the photo of the page by the straightened picture (read at 2400 px, written at 2000
px at most).

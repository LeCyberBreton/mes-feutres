# Mystery page: keeping the details

[Documentation](../index.md) › [Architecture](index.md)

What `precise`, `ultra` and `lead` do to keep small details, and what it was measured to give.
The presets themselves are in [mystery-ink.md](mystery-ink.md), the stages in
[mystery-pipeline.md](mystery-pipeline.md).

## Walled cells (`zones/unwall.js`)

A zone walled in by light lines on every side, with no room for its number (the cells
between the strings and frets of a guitar neck), used to become a line, then a white patch of
paper eating a third of the neck; now `mysUnwall` (`zones/unwall.js`) opens the light lines
around it so it joins the cells beyond, and the board keeps its colour.

## Smoothing and histogram

`smoothMm` 0.7 spreads the bilateral taps (`mysSmoothSteps`), `histBits` 6 splits dark and close
colours finer, `maxBins` 4000 keeps the rare cells that the finer histogram makes.

## Measures

Options (`smoothMm` 0.7, `histBits` 6, `maxBins` 4000, walled cells opened). Measured
with 99 colours asked and a synthetic range of 356 markers (the page painted with its markers
compared with the photo), on a guitar photo and the four test photos (mean CIEDE2000, then
the same on the 10 % of pixels with the strongest edges): guitar 8.32 → 8.19 (edges 14.53 → 13.95),
astronaut 5.75 → 5.73, cat 6.06 → 5.91, coffee 6.01 → 5.95, rocket 5.56 → 5.50, every edge figure
equal or better. Tried and left out: `lineHat` 45 or 35 with `lineLenMm` 2 (guitar 8.45 and
8.51, more zones), a thin-part cut before the merge (guitar 8.93: the frets turned dark).

## Closer markers (`minSep` 3)

Two chosen markers had to be 6 CIEDE2000 apart in every preset, so a gradient could not get its middle
shades: with 97 colours asked and the 494 gel pens of the catalogue, Ultra used 35 on average. At 3
(`precise`, `ultra`, `lead`), mean of six pictures in Ultra (guitar, the four test photos, a drawn gradient): 48
markers used, step between neighbouring markers in smooth areas 9.8 → 7.9, error seen from a distance (1 mm
blur) 4.7 → 4.5, 20 % more zones. Below 3 the gain is almost nil. `precise`: step 9.9 → 8.1. `lead`: step
12.9 → 11.8, same error. With gel and acrylic together (what a page starts with when you have both): error 3.8, step 6.4.
Tried and left out: choosing the markers again for the final zones, and passing the error of a zone on to
its neighbours (no gain).

## `ultra` ("Ultra"): the most detailed

`precise` with a 10 px/mm grid, zones from 1.2 mm2 and 0.45 mm wide, digits of 1.4 mm (down to
0.9 mm), `clearMm` 0.1, `fitTol` 0.4, `curveMm` 0.25, `lineLenMm` 2.5. The page is to be coloured
with a magnifier. Guitar 8.19 → 8.01 (edges 13.95 → 13.07), cat 5.91 → 5.85, rocket 5.50 → 5.37,
with 20 to 40 % more zones; on the server it takes 1.3 to 1.8 times as long as `precise` (11 to 18 s
against 7 to 10 s for a 2870 x 1915 grid) and about 410 MB instead of 300. It only helps when the
photo has at least about 10 pixels per millimetre of the picture (a 12 MP photo for a full page).

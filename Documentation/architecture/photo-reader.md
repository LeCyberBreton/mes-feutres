# Photo reader

[Documentation](../index.md) › [Architecture](index.md)

How the app finds the colour swatches printed on a coloring page and reads their colours, from a photograph or from a screenshot or PDF page. Everything runs on the device; nothing is uploaded. Code: [`js/detect/`](../reference/js/detect/index.md): pure functions on arrays of pixels, tested in Node. The feature that uses it is described in [projects](projects.md).

## Entry points

| Function | Input | Output |
|---|---|---|
| `detectPalette(img, opt)` | RGBA pixels `{ data, width, height }` | a `Detection` |
| `detectExact(img, opt)` | the same, for a screenshot or a PDF page (`detectPalette` calls it when `opt.exact` is true) | a `Detection` |
| `detectStrokes(img, opt)` | the same, a photo of strokes of felt-tip on white paper | a `Detection` of the strokes: see [measuring your range](calibration.md) |
| `detFlatness(img)`, `detLooksDigital(share)` | the same | the share of the most common exact colour; true from 50 % |

A `Detection` is `{ W, H, rad, paper, exact, swatches, sample }`. A swatch is `{ x, y, r, hex, raw }`: centre and radius relative to the picture, `hex` the colour corrected with the paper as white (equal to `raw` when read exactly) and `raw` the colour as photographed. `sample(x, y, r)` reads the colour under a tap with the same corrections.

## The steps for a photograph

1. **Working copy** (`detDownsample`): blocks of pixels are averaged so that the longest side is about `opt.max` (900), **in linear light**, so that averages and divisions are physically right. A picture under 24 px is « tiny » and gives nothing.
2. **Paper** (`detPaper`, `detPaperMask`): the median colour of the brightest pixels is the paper as the camera saw it.
3. **Lighting removed** (`detRemoveLighting`, with `detGrid`, `detLocalPaper`, `detNormalise`): three rounds of « estimate the paper around each cell, divide every pixel by it ». The paper becomes white wherever it is on the page. This is the **automatic white balance**, and it also levels shadows.
4. **Ink** (`detInkMask`): a pixel is ink when it is at least `ti` (7) away from white in CIELAB after a light blur, and not on an edge between two different colours (`te`, 3). Both thresholds rise with the **noise** measured on the paper (`detNoise`: 2.2 times its median step between neighbours, 3 times its median distance from white), and the edge test is relaxed for dark pixels, whose noise is larger. A clean photo measures zero noise and keeps 7 and 3.
5. **Holes** (`detFillHoles`): the number printed inside a swatch is filled back, but only a hole no bigger than the ink around it and under 2 % of the picture (a table cell, a letter, or the page itself on a table stays a hole).
6. **Erosion** (`detErode`): thin printed lines disappear and only filled shapes survive.
7. **Shapes** (`detComponents`) and **swatches** (`detKeepSwatches`): connected shapes, then the densest group of similar compact shapes. Fewer than three means « no palette on this photo ».
8. **Colours** (`detSwatchColours`): the median of the eroded interior of each swatch, in the corrected photo (`hex`) and in the raw photo (`raw`).
9. **Order** (`detReadingOrder`): rows from top to bottom, left to right, following the tilt of the rows.

`detAssemble` runs steps 5 to 9 and builds the `Detection`; `detSampler` builds `sample`.

## The exact reader (screenshots, PDF pages)

A digital picture has nothing to correct. `detectExact` skips steps 2 and 3 (the working planes are used as they are), takes the **background** as the most common exact colour (`detBackground`: white, cream, black, any shade), counts as ink whatever is at least `ti` = 2.5 away from it, and reads the colours **as they are**: `hex` equals `raw`.

`detFlatness` tells the two kinds of picture apart. A screenshot is made of a few exact colours and one of them covers half of the picture or more; a photograph never does. The threshold is deliberately high: reading a photograph as exact is worse than reading a screenshot as a photograph. `pjFirstRead` (in `projects/`) uses it to choose the first reading and falls back to the photograph reader when the exact one finds fewer than three swatches.

## Limits

- A photograph shows the printed colour through the camera and the light: the result is a close colour, not the printed one. This is why the app offers a second choice and a side-by-side comparison (see [projects](projects.md)).
- The reader finds round or square swatches of a similar size, at least three. A page without such a palette gives an empty answer, never a wrong guess.
- `opt.max` caps the working size (projects use 1000), `opt.te` and `opt.ti` set the sensitivity (a floor: noise can only raise them), `opt.mask` gives the paper-like pixels the noise is measured on, `opt.ref` (a Lab colour) replaces white as « not ink ».
- A glare or a hard shadow across a swatch still gives a wrong colour, and nothing warns about it. The [bench](bench.md) measures this on simulated photographs; it has not been checked on real ones.

## Rules for changes

- Keep `detect/` free of the page and of storage: no `document`, no `localStorage`. It must run in Node.
- One function per step and one file per step; a file that grows past 100 lines is split by theme.
- A change of a threshold or of a step needs a unit test on the synthetic pictures of `tests/unit/synth.js` (`photo`, `flat`, `grid`, `digital`), a run of the [bench](bench.md) (`python3 tests/run.py bench`), plus a look at real photographs.
- Do not copy the code or the data of another colour reader: the steps here are written from the problem, and the colours are the person's own.

## Next

[Bench](bench.md) · [Projects](projects.md) · [Reference of `js/detect/`](../reference/js/detect/index.md)

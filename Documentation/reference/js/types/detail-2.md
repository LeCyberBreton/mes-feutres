# js / types

[Reference](../../index.md) › [js](../index.md) › [types](index.md)

### `detect.js`

Shape of what the photo reader returns.

- **`Swatch`** *(type)* — A colour swatch found on a photo. x, y, r are relative to the width and height of the image.
  - `x` `number` — centre, 0–1
  - `y` `number` — centre, 0–1
  - `r` `number` — radius, relative to the width
  - `hex` `string` — colour corrected with the paper as white reference, "RRGGBB" (equal to raw when the picture is read exactly)
  - `raw` `string` — colour as photographed, "RRGGBB"
- **`Detection`** *(type)* — 
  - `W` `number` — working width in pixels
  - `H` `number` — working height in pixels
  - `rad` `number` — typical swatch radius in working pixels
  - `paper` `string` — colour of the paper (of the background for a digital picture), "RRGGBB" ("" when not found)
  - `exact` `boolean` — true when the picture was read as a digital source: colours are exact, nothing was corrected
  - `swatches` `Swatch[]` — in reading order
  - `sample` `function(number, number, number=): ?{hex: string, raw: string}` — reads the colour at a point (x, y relative, optional radius)
- **`Scan`** *(type)* — Working state of the photo reader, one per photo (see detect/). Planes are Float32Array of W × H values.
  - `W` `number` — working width in pixels
  - `H` `number` — working height in pixels
  - `N` `number` — W × H
  - `k` `number` — block size used to shrink the photo
  - `s` `number` — working scale (W / 900)
  - `tiny` `boolean` — the photo is too small to read
  - `R` `Float32Array` — red plane, linear light
  - `G` `Float32Array` — green plane
  - `B` `Float32Array` — blue plane
  - `nR` `Float32Array` — red plane with the lighting removed (paper = 1)
  - `nG` `Float32Array` — green plane with the lighting removed
  - `nB` `Float32Array` — blue plane with the lighting removed
  - `re` `number` — half-size of the erosion element
- **`Grid`** *(type)* — Coarse grid and running sums used to estimate the paper colour around each cell (see detect/image/).
  - `cs` `number` — cell size in pixels
  - `gw` `number` — cells per row
  - `gh` `number` — cells per column
- **`Component`** *(type)* — A connected shape found in the ink mask.
  - `id` `number` — label (1, 2, …)
  - `area` `number` — pixels
  - `cx` `number` — centre x
  - `cy` `number` — centre y
  - `bw` `number` — width of the bounding box
  - `bh` `number` — height of the bounding box
- **`ScanSwatch`** *(type)* — A swatch in working pixels, before it is made relative to the image size.
  - `cx` `number` — centre x
  - `cy` `number` — centre y
  - `rr` `number` — radius
  - `hex` `string` — colour with the lighting removed
  - `raw` `string` — colour as photographed


[← detail-1.md](detail-1.md)

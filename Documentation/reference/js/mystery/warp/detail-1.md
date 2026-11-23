# js / mystery / warp

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [warp](index.md)

### `homog.js`

Perspective correction: the homography that sends a rectangle onto four corners of the photo, the size of the straightened picture, and the resampling itself.

- **`mysHomog(q, W, H)`** → `number[]` — Homography from the rectangle [0, W] x [0, H] to a quadrilateral (corners in the order top left, top right, bottom right, bottom left), by Gaussian elimination of the 8 x 8 system.
  - `q` `number[]` — corners [x0, y0, x1, y1, x2, y2, x3, y3]
  - `W` `number` — width of the rectangle
  - `H` `number` — height of the rectangle
- **`mysWarpSize(q, cap)`** → `{w: number, h: number}` — Size of the straightened picture: the longer of each pair of opposite sides, scaled so that the long side is at most `cap` pixels.
  - `q` `number[]` — corners (as in mysHomog)
  - `cap` `number` — largest side in pixels
- **`mysWarp(g, q, w, h)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Straighten a grid: every pixel of the w x h result is read at its place in the quadrilateral, with bilinear interpolation.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — photo
  - `q` `number[]` — corners in photo pixels (as in mysHomog)
  - `w` `number` — width of the result
  - `h` `number` — height of the result

### `auto.js`

Find the four corners of a picture lying on a plain background (a puzzle on a table, a page on a wall): background colour from the photo edge, largest blob that differs from it.

- **`mysRing(g)`** → `number[]` — Most frequent colour of the outer ring of the photo (3 % of the short side): the background, even when the picture touches two edges of the photo.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — photo
- **`mysEdges(b, w, h)`** → `number` — Number of photo edges (0 to 4) the blob runs along for more than a third of their length: a picture on a background leaves background on at least two sides, so three or more means that the blob is the table or the shelf, not the picture.
  - `b` `Uint8Array` — blob mask
  - `w` `number` — width
  - `h` `number` — height
- **`mysAutoQuad(g)`** → `number[]|null` — Corners of the largest area that differs from the background, or null when there is no clear one (less than 20 % of the photo, no background at all, or a blob along three edges).
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — photo (a small copy is enough)


[← index.md](index.md)

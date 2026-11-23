# js / mystery / grid

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [grid](index.md)

### `blur.js`

Light Gaussian blur before the edge-preserving filter: a fine texture (a woven grille, a fabric, wood grain) would otherwise be kept as edges and split into blotches.

- **`mysBlur(g, sigma)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Separable Gaussian blur of an RGB grid (edges clamped).
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `sigma` `number` — standard deviation in pixels (0 = no blur)

### `smooth.js`

Edge-preserving smoothing (small bilateral filter) of the RGB grid.

- **`mysSmooth(g, passes, sigma)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Smooth the image with a 5 x 5 bilateral filter (range weight on the L1 colour distance).
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — source grid (left untouched)
  - `passes` `number` — number of filter passes (0 copies the input)
  - `sigma` `number` — range sigma in L1 colour units (about 30)

### `mode.js`

3 x 3 majority filter on a label map (removes isolated pixels and 1 px lines).

- **`mysMode(lab, w, h, passes)`** → `Uint8Array` — Replace a label by the most frequent one of its 3 x 3 window when that one has 5 votes or more.
  - `lab` `Uint8Array` — label per pixel (left untouched)
  - `w` `number` — width
  - `h` `number` — height
  - `passes` `number` — number of passes

### `flood.js`

Connected zones (4-connectivity) of equal labels, by union-find labelling.

- **`mysFlood(lab, w, h)`** → `{zid: Int32Array, Z: number, area: Int32Array, lab: Uint8Array}` — Split a label map into connected zones.
  - `lab` `Uint8Array` — label per pixel
  - `w` `number` — width
  - `h` `number` — height

### `edt.js`

Exact Euclidean distance transform (Felzenszwalb-Huttenlocher) and zone border distance.

- **`mysEdt1(f, n, d, v, z)`** — One-dimensional squared distance transform of f[0..n).
  - `f` `Float64Array` — input costs (0 at seeds, a huge value elsewhere)
  - `n` `number` — length
  - `d` `Float64Array` — output squared distances
  - `v` `Int32Array` — scratch (parabola positions, length n)
  - `z` `Float64Array` — scratch (parabola boundaries, length n + 1)
- **`mysEdt2(f, w, h)`** → `Float32Array` — Distance of every pixel to the nearest seed (value 0 in `f`); `f` is used as scratch.
  - `f` `Float32Array` — 0 at seed pixels, 1e20 elsewhere (modified)
  - `w` `number` — width
  - `h` `number` — height
- **`mysDist(zid, w, h)`** → `Float32Array` — Distance of every pixel to the nearest border pixel (zone change or picture frame). The free radius of a zone is the maximum of this map inside it, plus half a pixel.
  - `zid` `Int32Array` — zone id per pixel
  - `w` `number` — width
  - `h` `number` — height

### `peaks.js`

Free radius and best number position of every zone (pole of inaccessibility).

- **`mysPeaks(zid, d, Z, w, h)`** → `{r: Float32Array, at: Int32Array}` — For each zone, find the widest point: the centre of the plateau of near-maximal distance.
  - `zid` `Int32Array` — zone id per pixel
  - `d` `Float32Array` — distance map from mysDist
  - `Z` `number` — number of zones
  - `w` `number` — width
  - `h` `number` — height


[← index.md](index.md)

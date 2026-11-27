# js / mystery / grid

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [grid](index.md)

### `flood.js` (continued)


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


[← detail-1.md](detail-1.md)

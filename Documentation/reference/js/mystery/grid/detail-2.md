# js / mystery / grid

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [grid](index.md)

### `mode.js`

3 x 3 majority filter on a label map (removes isolated pixels and 1 px lines).

- **`mysMode(lab, w, h, passes)`** → `Uint8Array` — Replace a label by the most frequent one of its 3 x 3 window when that one has 5 votes or more.
  - `lab` `Uint8Array` — label per pixel (left untouched)
  - `w` `number` — width
  - `h` `number` — height
  - `passes` `number` — number of passes

### `vote.js`

Smooth the colour borders by a vote over a disc about r pixels wide: each colour is blurred as a mask and every pixel takes the colour that covers most of its neighbourhood. The 3 x 3 mode filter only removes single pixels; this removes the 1 mm ripples that photo grain and JPEG blocks leave along a straight edge.

- **`mysBox2(a, t, w, h, r)`** — Box blur (radius r, two passes: close to a Gaussian) of a mask, in place.
  - `a` `Float32Array` — values, changed
  - `t` `Float32Array` — scratch of the same size
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — radius in pixels
- **`mysVote(lab, w, h, r)`** → `Uint8Array` — Vote filter on a label grid.
  - `lab` `Uint8Array` — label per pixel
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — radius in pixels (0 = no change)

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


[← detail-1.md](detail-1.md)

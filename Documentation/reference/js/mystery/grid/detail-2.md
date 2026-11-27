# js / mystery / grid

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [grid](index.md)

### `peaks.js`

Free radius and best number position of every zone (pole of inaccessibility).

- **`mysPeaks(zid, d, Z, w, h)`** → `{r: Float32Array, at: Int32Array}` — For each zone, find the widest point: the centre of the plateau of near-maximal distance.
  - `zid` `Int32Array` — zone id per pixel
  - `d` `Float32Array` — distance map from mysDist
  - `Z` `number` — number of zones
  - `w` `number` — width
  - `h` `number` — height


[← detail-1.md](detail-1.md)

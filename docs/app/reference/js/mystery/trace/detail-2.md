# js / mystery / trace

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [trace](index.md)

### `bezier.js` (continued)

- **`mysPack(p, idx, segs, closed)`** → `Float32Array` — Pack segments as [x0, y0, (c1x, c1y, c2x, c2y, x, y) per segment].
  - `p` `Float32Array` — all vertices
  - `idx` `number[]` — kept indices
  - `segs` `Float64Array` — control points from mysCtrl
  - `closed` `boolean` — true for a loop

### `fit.js`

Fit a chain with as few cubic Beziers as the tolerance allows.

- **`mysCum(p, closed)`** → `Float64Array` — Cumulative chord length along the chain (n + 1 entries; the last one closes a loop).
  - `p` `Float32Array` — vertices
  - `closed` `boolean` — true for a loop
- **`mysWorst(p, idx, segs, closed, tol, cum)`** → `number[]` — Find, for each segment whose curve strays more than tol from the chain, the worst vertex.
  - `p` `Float32Array` — vertices
  - `idx` `number[]` — kept indices
  - `segs` `Float64Array` — control points from mysCtrl
  - `closed` `boolean` — true for a loop
  - `tol` `number` — tolerance
  - `cum` `Float64Array` — cumulative lengths from mysCum
- **`mysSplitGap(idx, n)`** → `number[]` — Add a vertex in the middle of the largest gap of a loop (a loop needs 4 kept vertices).
  - `idx` `number[]` — kept indices (ascending)
  - `n` `number` — number of vertices of the loop
- **`mysFitChain(p, closed, tol)`** → `Float32Array` — Simplify then fit a chain; segments that stray from the chain are split until within tol.
  - `p` `Float32Array` — smoothed vertices
  - `closed` `boolean` — true for a loop
  - `tol` `number` — tolerance in the unit of p


[← detail-1.md](detail-1.md)

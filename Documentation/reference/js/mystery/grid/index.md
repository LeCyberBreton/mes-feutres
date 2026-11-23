# js / mystery / grid

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [grid](index.md)

Pixel-grid stages: bilateral smoothing, majority filter, connected zones, distance transform.

## Files

- [`smooth.js`](detail-1.md) — Edge-preserving smoothing (small bilateral filter) of the RGB grid.
- [`mode.js`](detail-1.md) — 3 x 3 majority filter on a label map (removes isolated pixels and 1 px lines).
- [`flood.js`](detail-1.md) — Connected zones (4-connectivity) of equal labels, by union-find labelling.
- [`edt.js`](detail-1.md) — Exact Euclidean distance transform (Felzenszwalb-Huttenlocher) and zone border distance.
- [`peaks.js`](detail-1.md) — Free radius and best number position of every zone (pole of inaccessibility).

[detail-1.md →](detail-1.md)

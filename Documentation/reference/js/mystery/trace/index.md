# js / mystery / trace

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [trace](index.md)

Vector tracing: crack-edge lattice, each shared border walked once, Taubin smoothing, Bezier fit.

## Files

- [`lattice.js`](detail-1.md) — Crack-edge lattice: the unit edges between pixels that belong to different zones. Vertices are pixel corners (x, y), 0 <= x <= w, 0 <= y <= h. Horizontal edge (x, y) joins (x, y) to (x + 1, y); vertical edge (x, y) joins (x, y) to (x, y + 1). Both live in one array: horizontals first, verticals from offset `vo`. Edges on the picture frame are never marked: the frame is drawn exactly, on its own.
- [`walk.js`](detail-1.md) — Walk the lattice into chains: every shared border is followed exactly once.
- [`taubin.js`](detail-1.md) — Taubin smoothing (lambda | mu): removes the pixel staircase without shrinking shapes.
- [`simplify.js`](detail-1.md) — Douglas-Peucker simplification of a chain (iterative, open or closed).
- [`bezier.js`](detail-1.md) — Cubic Bezier segments through the kept vertices of a chain.
- [`fit.js`](detail-1.md) — Fit a chain with as few cubic Beziers as the tolerance allows.

[detail-1.md →](detail-1.md)

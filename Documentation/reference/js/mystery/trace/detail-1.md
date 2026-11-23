# js / mystery / trace

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [trace](index.md)

### `lattice.js`

Crack-edge lattice: the unit edges between pixels that belong to different zones. Vertices are pixel corners (x, y), 0 <= x <= w, 0 <= y <= h. Horizontal edge (x, y) joins (x, y) to (x + 1, y); vertical edge (x, y) joins (x, y) to (x, y + 1). Both live in one array: horizontals first, verticals from offset `vo`. Edges on the picture frame are never marked: the frame is drawn exactly, on its own.

- **`mysMasks(zid, w, h)`** → `{w: number, h: number, vo: number, e: Uint8Array}` — Mark every interior edge that separates two different zones (value 1; bit 2 = visited).
  - `zid` `Int32Array` — zone id per pixel
  - `w` `number` — width
  - `h` `number` — height
- **`mysEdgeIdx(m, x, y, d)`** → `number` — Index of the edge leaving vertex (x, y) in direction d (0 up, 1 right, 2 down, 3 left).
  - `m` `Object` — masks from mysMasks
  - `x` `number` — vertex x
  - `y` `number` — vertex y
  - `d` `number` — direction
- **`mysDegree(m, x, y)`** → `number` — Number of marked edges meeting at vertex (x, y).
  - `m` `Object` — masks from mysMasks
  - `x` `number` — vertex x
  - `y` `number` — vertex y
- **`mysNextDir(m, x, y, d)`** → `number` — Direction of the unvisited edge that continues a chain through a degree-2 vertex.
  - `m` `Object` — masks from mysMasks
  - `x` `number` — vertex x
  - `y` `number` — vertex y
  - `d` `number` — direction we arrived with

### `walk.js`

Walk the lattice into chains: every shared border is followed exactly once.

- **`mysTrace(m, x0, y0, d0)`** → `{pts: Float32Array, closed: boolean}` — Follow one chain from vertex (x0, y0) along direction d0, marking its edges as visited. A chain stops at the first vertex whose degree is not 2 (junction or frame contact).
  - `m` `Object` — masks from mysMasks
  - `x0` `number` — start vertex x
  - `y0` `number` — start vertex y
  - `d0` `number` — first direction
- **`mysChains(m)`** → `Array<{pts: Float32Array, closed: boolean}>` — Extract all chains: first those that start at a junction or frame contact, then the remaining closed loops (islands). Each lattice edge ends up in exactly one chain.
  - `m` `Object` — masks from mysMasks (the visited bits are modified)

### `taubin.js`

Taubin smoothing (lambda | mu): removes the pixel staircase without shrinking shapes.

- **`mysTaubin(pts, closed, iters)`** → `Float32Array` — Smooth a chain. The two end vertices of an open chain stay fixed, so chains that meet at a junction or touch the picture frame keep meeting exactly there.
  - `pts` `Float32Array` — vertices x, y, x, y, ...
  - `closed` `boolean` — true for a loop
  - `iters` `number` — number of lambda + mu pairs (0 returns the input)

### `gauss.js`

Gaussian smoothing of a chain, for the ripples a few pixels long that Taubin keeps. The ends of an open chain stay exactly in place (they are shared with other borders or the frame).

- **`mysGauss(pts, closed, sigma)`** → `Float32Array` — Smooth a polyline with a Gaussian of `sigma` points. An open chain is mirrored through its end points (p[-k] = 2 p[0] - p[k]) so the ends do not move and a straight end stays straight; a closed loop wraps around, with sigma at most a twelfth of its length (a loop then shrinks by 13 % at most) so small loops keep their shape.
  - `pts` `Float32Array` — x, y pairs
  - `closed` `boolean` — true for a loop
  - `sigma` `number` — standard deviation in points (below 0.5: no change)

### `corner.js`

Corners: a chain is cut at its sharp turns before smoothing, so the pieces are smoothed with their ends fixed and a rectangle keeps its corners (an inlay, a fret cell, a window).

- **`mysCorners(pts, closed, k, deg)`** → `number[]` — Indices of the corners of a chain: turning angle between p[i - k] → p[i] and p[i] → p[i + k] above `deg` degrees, the strongest within ±k.
  - `pts` `Float32Array` — x, y pairs (pixel lattice)
  - `closed` `boolean` — true for a loop
  - `k` `number` — arm length in points
  - `deg` `number` — smallest turn of a corner, in degrees
- **`mysCutCorners(ch, k, deg)`** → `Array<{pts: Float32Array, closed: boolean}>` — Cut a chain at its corners into open pieces that share their end points.
  - `ch` `{pts: Float32Array, closed: boolean}` — chain
  - `k` `number` — arm length in points
  - `deg` `number` — smallest turn of a corner, in degrees

### `simplify.js`

Douglas-Peucker simplification of a chain (iterative, open or closed).

- **`mysSimplify(p, closed, tol)`** → `number[]` — Keep the vertices needed to stay within `tol` of the chain.
  - `p` `Float32Array` — vertices x, y, x, y, ...
  - `closed` `boolean` — true for a loop (it is cut at vertex 0 and the farthest vertex)
  - `tol` `number` — maximal distance to the chain, in the unit of p

### `bezier.js`

Cubic Bezier segments through the kept vertices of a chain.

- **`mysCtrl(p, idx, closed)`** → `Float64Array` — Control points of one cubic per segment (8 numbers: P0, C1, C2, P1). Tangents follow the bisector of the neighbouring chords; at a sharp corner (turn above about 56 degrees) the curve leaves and arrives along the chords instead, so it never overshoots.
  - `p` `Float32Array` — all vertices of the chain
  - `idx` `number[]` — kept vertex indices (ascending)
  - `closed` `boolean` — true for a loop (last segment returns to the first vertex)
- **`mysBez(s, o, t)`** → `number[]` — Point of a cubic at parameter t.
  - `s` `Float64Array` — control points (8 numbers per segment)
  - `o` `number` — offset of the segment in s
  - `t` `number` — parameter in 0..1

[← index.md](index.md) · [detail-2.md →](detail-2.md)

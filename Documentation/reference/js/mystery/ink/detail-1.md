# js / mystery / ink

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [ink](index.md)

### `filter.js`

Small pixel filters of the ink stage: luminance, window min / max, local levels.

- **`mysLuma(g)`** → `Float32Array` — Luminance (0..255) of a grid, softened by a 3 x 3 box against sensor noise.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
- **`mysSpread(a, w, h, r, max)`** → `Float32Array` — Minimum or maximum over a (2r + 1) x (2r + 1) window, in two separable passes.
  - `a` `Float32Array` — values
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — radius in pixels
  - `max` `boolean` — true for the maximum, false for the minimum
- **`mysLevels(y, w, h, B, rb, max)`** → `Float32Array` — Local black (or white) level: the minimum (maximum) of B x B blocks, spread over rb blocks, then interpolated back to every pixel. Follows uneven light without costing a full-size window.
  - `y` `Float32Array` — luminance
  - `w` `number` — width
  - `h` `number` — height
  - `B` `number` — block size in pixels
  - `rb` `number` — spread radius in blocks
  - `max` `boolean` — true for the white level, false for the black level

### `floor.js`

Global black level of a photo, so flat bright glass is never mistaken for a lead.

- **`mysFloor(y)`** → `number` — Luminance below which 2 % of the pixels fall: the black of the photo.
  - `y` `Float32Array` — luminance per pixel (0..255)

### `detect.js`

Detect the dark lead lines (the "ink") of a photo: local contrast, hysteresis, size filter.

- **`mysKeepBig(m, w, h, minPx)`** → `Uint8Array` — Keep the 8-connected groups of a mask that hold at least minPx pixels.
  - `m` `Uint8Array` — mask (1 = set)
  - `w` `number` — width
  - `h` `number` — height
  - `minPx` `number` — smallest group kept
- **`mysHyst(sc, w, h, lo, hi)`** → `Uint8Array` — Hysteresis: pixels whose score reaches lo that touch a pixel reaching hi (8-connected).
  - `sc` `Float32Array` — score per pixel (higher = darker)
  - `w` `number` — width
  - `h` `number` — height
  - `lo` `number` — low threshold
  - `hi` `number` — high threshold
- **`mysInkMask(g, o, s)`** → `Uint8Array` — Ink mask of a grid, with gaps of 1 or 2 pixels sealed. Strong leads: dark relative to the local black and white levels, with hysteresis. Faint leads (blurred or washed out photos): narrow dark ridges found by a black-hat filter, kept when long enough to be more than a puzzle joint or a speck.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `o` `Object` — options (inkLo, inkHi, inkFine, inkMinMm2, inkLenMm)
  - `s` `number` — millimetres per grid pixel

### `skel.js`

Centre line of a mask: Zhang-Suen thinning, then removal of staircase corner pixels.

- **`mysZsPass(s, w, h, k)`** → `boolean` — One Zhang-Suen sub-iteration: delete the removable border pixels of the given kind.
  - `s` `Uint8Array` — skeleton, modified in place
  - `w` `number` — width
  - `h` `number` — height
  - `k` `number` — 0 or 1, the two sub-iterations
- **`mysSkelCorners(s, w, h)`** — Remove the corner pixel of every staircase step (a pixel with exactly one horizontal and one vertical neighbour): the two neighbours stay joined diagonally, and the line is 1 pixel wide.
  - `s` `Uint8Array` — skeleton, modified in place
  - `w` `number` — width
  - `h` `number` — height
- **`mysSkeleton(mask, w, h)`** → `Uint8Array` — Thin a mask to a 1 pixel wide centre line.
  - `mask` `Uint8Array` — 1 where there is ink
  - `w` `number` — width
  - `h` `number` — height

### `walk.js`

Walk a 1 pixel wide skeleton into chains of vertices.

- **`mysSkelNb(s, i, w, h)`** → `number[]` — Set neighbours (8-connected) of a pixel, the 4-connected ones first.
  - `s` `Uint8Array` — skeleton
  - `i` `number` — pixel index
  - `w` `number` — width
  - `h` `number` — height
- **`mysSkelFollow(s, seen, a, w, h)`** → `number[]` — Follow the line from pixel `a`, marking what it passes. At a fork it takes the first free neighbour; the other branches are walked later from their own end. When the line stops next to an already walked pixel, that pixel is added so that branches stay joined.
  - `s` `Uint8Array` — skeleton
  - `seen` `Uint8Array` — visited flags, updated
  - `a` `number` — start pixel
  - `w` `number` — width
  - `h` `number` — height
- **`mysSkelChains(s, w, h)`** → `Array<{pts: Float32Array, closed: boolean}>` — Chains of a skeleton as the trace stage makes them ({pts, closed}), vertices at pixel centres. Lines start at their ends first, then wherever pixels are left (loops, inner branches).
  - `s` `Uint8Array` — skeleton
  - `w` `number` — width
  - `h` `number` — height

### `pen.js`

Leads as zones to colour: the ink areas keep their own outline and take the darkest marker.

- **`mysPen(cat)`** → `number` — The darkest marker of the collection (lowest L*): the one to colour the leads with.
  - `cat` `Array<{lab: number[]}>` — catalogue from mysCatalog

[← index.md](index.md) · [detail-2.md →](detail-2.md)

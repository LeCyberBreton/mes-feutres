# js / mystery / ink

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [ink](index.md)

### `filter.js`

Small pixel filters of the ink stage: luminance, window min / max, local levels.

- **`mysLuma(g)`** → `Float32Array` — Luminance (0..255) of a grid, softened by a 3 x 3 box against sensor noise.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
- **`mysLevels(y, w, h, B, rb, max)`** → `Float32Array` — Local black (or white) level: the minimum (maximum) of B x B blocks, spread over rb blocks, then interpolated back to every pixel. Follows uneven light without costing a full-size window.
  - `y` `Float32Array` — luminance
  - `w` `number` — width
  - `h` `number` — height
  - `B` `number` — block size in pixels
  - `rb` `number` — spread radius in blocks
  - `max` `boolean` — true for the white level, false for the black level

### `spread.js`

Minimum and maximum filters. Wide windows use the van Herk / Gil-Werman method (three comparisons per pixel whatever the radius); a maximum does not depend on the order it is taken in, so the values are those of the plain filter.

- **`mysHerk(f, g, b, r, cnt)`** — Running maximum of a line padded with -Infinity: line[i] = max of f[i .. i + 2r] (van Herk).
  - `f` `Float64Array` — values, with r of -Infinity on each side, length a multiple of 2r + 1
  - `g` `Float64Array` — prefix maxima (work array, same length)
  - `b` `Float64Array` — suffix maxima (work array, same length)
  - `r` `number` — radius
  - `cnt` `number` — number of outputs; the result is left in g[0 .. cnt - 1]
- **`mysSpread(a, w, h, r, max)`** → `Float32Array` — Minimum or maximum over a (2r + 1) x (2r + 1) window, in two separable passes.
  - `a` `Float32Array` — values
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — radius in pixels
  - `max` `boolean` — true for the maximum, false for the minimum
- **`mysSpreadNear(a, w, h, r, max)`** → `Float32Array` — The plain filter, faster for the narrow windows (r ≤ 2).
  - `a` `Float32Array` — values
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — radius in pixels
  - `max` `boolean` — true for the maximum, false for the minimum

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

### `light.js`

Light lines: thin, bright and nearly grey strokes of the photo (a white or silver binding, frets, a white seam) are too narrow for a number, so the merge would erase them. They are found here and kept as zones left white: the paper is their colour.

- **`mysLightMask(g, o, s)`** → `Uint8Array` — Mask of the light lines: white top-hat (luminance minus its opening over lineMm) above lineHat, chroma under 70, extent at least lineLenMm, and not in a fine texture (mysTexture: a woven grille has light lines everywhere, they are not drawn).
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `o` `Object` — options (lineMm, lineHat, lineLenMm)
  - `s` `number` — mm per grid pixel
- **`mysKeepLong(m, w, h, len)`** → `Uint8Array` — Keep the 8-connected groups of a mask whose extent (longer side of their box) is at least len: a line is long, a speck of texture is not, however many pixels it has.
  - `m` `Uint8Array` — mask
  - `w` `number` — width
  - `h` `number` — height
  - `len` `number` — smallest extent in pixels
- **`mysPaper(st)`** → `number` — The paper as a palette entry: white, no marker; its legend row says to leave it white.
  - `st` `Object` — state (pal); adds the entry once and sets st.paper to its index

### `skel.js`

Centre line of a mask: Zhang-Suen thinning, then removal of staircase corner pixels.

- **`mysZsPass(s, w, h, k)`** → `boolean` — One Zhang-Suen sub-iteration: delete the removable border pixels of the given kind.
  - `s` `Uint8Array` — skeleton, modified in place
  - `w` `number` — width
  - `h` `number` — height
  - `k` `number` — 0 or 1, the two sub-iterations

[← index.md](index.md) · [detail-2.md →](detail-2.md)

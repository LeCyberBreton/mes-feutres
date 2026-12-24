# js / mystery / grid

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [grid](index.md)

### `blocks.js`

Helpers of the blur: the blocks it works on, which of them hold a needed pixel, its kernel.

- **`mysBlocks(want, w, h, B)`** → `Uint8Array` — Blocks of B × B pixels that hold a pixel with want > 0 (all of them without want).
  - `want` `Float32Array|undefined` — weight per pixel
  - `w` `number` — width
  - `h` `number` — height
  - `B` `number` — block side
- **`mysBlockSide()`** → `number` — Side of the blocks the blur works on.
- **`mysKernel(sigma)`** → `Float64Array` — Normalised Gaussian kernel.
  - `sigma` `number` — standard deviation in pixels

### `blur.js`

Light Gaussian blur before the edge-preserving filter: a fine texture (a woven grille, a fabric, wood grain) would otherwise be kept as edges and split into blotches. Worked by blocks (mysBlockSide) so that only the blocks that need it are blurred; every pixel is summed in the same order as a plain blur, so the values are the same to the last bit.

- **`mysBlurRow(src, tmp, q)`** — Horizontal pass for one row of one block column, three channels.
  - `src` `Uint8ClampedArray` — RGB grid
  - `tmp` `Float32Array` — output of the pass
  - `q` `Object` — {w, y, x0, x1, K, pad}
- **`mysBlurCol(tmp, out, q)`** — Vertical pass for one block.
  - `tmp` `Float32Array` — horizontal pass
  - `out` `Uint8ClampedArray` — blurred grid
  - `q` `Object` — {w, h, x0, x1, y0, y1, K, acc}
- **`mysBlur(g, sigma, want)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Separable Gaussian blur of an RGB grid (edges clamped).
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `sigma` `number` — standard deviation in pixels (0 = no blur)
  - `want` `Float32Array` — when given, only pixels with want > 0 are needed: the blocks without any are left at 0

### `texture.js`

Fine textures (a woven grille, a fabric): where they are, and a blur only there, so thin lines between plain areas (frets, seams) stay sharp.

- **`mysTexture(g, win)`** → `Float32Array` — How much each pixel lies in a fine texture (a woven grille, a fabric, grain), 0 to 1: more than a fifth to two fifths of the pixels around (window `win`) are on a luminance step, and light and dark share them about evenly (share above the local mean 0.8 to 0.95 balanced). A thin line between plain areas (a fret, a seam) is a minority in a plain neighbourhood: weight 0.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `win` `number` — half window, in pixels
- **`mysDetex(g, sigma, win)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Blur only where the photo is a fine texture (mysTexture): the blurred and the sharp photo are mixed by that weight, so frets, seams and outlines stay sharp and a weave turns to one tone. Only the blocks with some texture are blurred: elsewhere the weight is 0 and the photo is kept.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `sigma` `number` — blur in pixels where the texture is dense (0 = no change)
  - `win` `number` — half window of the texture test, in pixels

### `smooth.js`

Edge-preserving smoothing (small bilateral filter) of the RGB grid.

- **`mysSmoothSteps(reach)`** → `number[]` — Taps of the filter: 1 (one 5 x 5 pass), or 1, 2, 4... until the 5 x 5 kernels spaced that far apart reach `reach` pixels on each side, so the smoothing covers the same millimetres at every grid resolution ("a trous" passes: the cost grows with the log of the reach).
  - `reach` `number` — pixels on each side to cover (0 or less: one tap of 1)
- **`mysSmooth(g, passes, sigma, reach)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Smooth the image with a 5 x 5 bilateral filter (range weight on the L1 colour distance).
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — source grid (left untouched)
  - `passes` `number` — number of filter passes (0 copies the input)
  - `sigma` `number` — range sigma in L1 colour units (about 30)
  - `reach` `number` — pixels on each side to cover with spaced taps (mysSmoothSteps)
- **`mysSmoothWeights(sigma)`** → `Float64Array` — Weights of the bilateral filter, range x space, for the 25 taps and the 766 L1 distances. Each is the product of two Float32 values, exact in a Float64, so the page does not change.
  - `sigma` `number` — range sigma in L1 colour units
- **`mysSmooth1(g, sigma, k)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — One bilateral pass with its 5 x 5 taps `k` pixels apart.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — source grid (left untouched)
  - `sigma` `number` — range sigma in L1 colour units
  - `k` `number` — tap spacing in pixels

### `bands.js`

The smoothing by horizontal bands: each pixel of the smoothing only looks at pixels less than mysSmoothReach away, so a band computed with that many extra rows above and below gives its rows exactly as the whole photo would. The bands can then be smoothed side by side (Workers).

- **`mysSmoothGrid(grid, o, s)`** → `Uint8ClampedArray` — Detail removal then edge-preserving smoothing of a grid (the smoothing stage).
  - `grid` `{w: number, h: number, rgb: Uint8ClampedArray}` — photo grid (after the lines)
  - `o` `Object` — options
  - `s` `number` — millimetres per pixel
- **`mysSmoothReach(o, s)`** → `number` — How far (pixels) the smoothing stage looks: texture test (four box passes of its window and one pixel of slope), blur, then every bilateral step (two steps of k each side).
  - `o` `Object` — options
  - `s` `number` — millimetres per pixel
- **`mysBands(h, n, halo)`** → `Array<{y0: number, y1: number, a: number, b: number}>` — Cut the rows into n bands.
  - `h` `number` — grid height
  - `n` `number` — number of bands
  - `halo` `number` — extra rows each side
- **`mysBandCut(g, band)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — The rows a band reads.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `band` `{a: number, b: number}` — from mysBands
- **`mysBandPaste(out, part, band, w)`** — Put the kept rows of a smoothed band in place.
  - `out` `Uint8ClampedArray` — whole smoothed RGB
  - `part` `Uint8ClampedArray` — smoothed RGB of the band (rows a to b)
  - `band` `{y0: number, y1: number, a: number}` — from mysBands
  - `w` `number` — grid width
- **`mysHelpers(cores)`** → `number` — How many helper Workers to start for the smoothing: with four processors or more, one less than the processors minus one (the Worker of the calculation smooths a band too), at most three. With fewer, none: tried on two processors, the bands came out slower (the browser then lacks a free processor to compile the code and draw the page).
  - `cores` `number` — navigator.hardwareConcurrency (0 or undefined when unknown)
- **`mysTeamSize(st, cores)`** → `number` — How many bands to smooth side by side: the helpers and the Worker of the calculation, only for a grid of a million pixels or more whose smoothing does something (else starting costs more).
  - `st` `Object` — state (w, h, o, plan)
  - `cores` `number` — navigator.hardwareConcurrency (0 or undefined when unknown)


[← index.md](index.md) · [detail-2.md →](detail-2.md)

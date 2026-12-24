# js / detect / image

[Reference](../../../index.md) › [js](../../index.md) › [detect](../index.md) › [image](index.md)

### `downsample.js`

Step 1 of the photo reader: a small working copy of the photo, in linear light.

- **`detDownsample(img, opt)`** → `Scan` — Averages blocks of k × k pixels so that the longest side is about opt.max (900) pixels, and converts them to linear light. A photo that becomes smaller than 24 pixels comes back flagged "tiny" with no pixels.
  - `img` `{data: Uint8ClampedArray, width: number, height: number}` — RGBA pixels
  - `opt` `{max?: number}` — [max] working size

### `paper.js`

Step 2 of the photo reader: the colour of the paper, as the camera saw it.

- **`detHistMedian(arr, sel)`** → `number` — Median of the values of arr at the indices in sel, through a 2048-bin histogram.
  - `arr` `Float32Array` — one colour plane (linear light)
  - `sel` `number[]` — indices to look at
- **`detPaper(d)`** → `?number[]` — The global paper colour: median colour of the brightest pixels (above the 55th percentile of the luminance, one pixel in three).
  - `d` `Scan` — the scan
- **`detPaperMask(d, p0)`** → `Uint8Array` — Marks the pixels that look like paper: close to the paper colour and neutral.
  - `d` `Scan` — the scan
  - `p0` `number[]` — paper colour from detPaper()

### `grid.js`

The coarse grid on which the local paper colour is estimated.

- **`detGrid(d, p0)`** → `Grid` — Allocates the grid: cells of cs pixels, running sums (integral images) and the paper estimate per cell.
  - `d` `Scan` — the scan
  - `p0` `number[]` — global paper colour (fallback for cells with too little paper around)

### `local-paper.js`

The paper colour around each cell of the grid (lighting that changes across the page).

- **`detLocalPaper(d, g, mask)`** — Fills grid.bgR/bgG/bgB: for each cell, the mean colour of the paper-like pixels in a window that doubles (up to 4 times) until it holds at least 60 of them; the global paper colour when none is found.
  - `d` `Scan` — the scan
  - `g` `Grid` — the grid
  - `mask` `Uint8Array` — paper-like pixels

### `normalise.js`

The photo with the lighting taken out: every pixel divided by the local paper colour.

- **`detNormalise(d, g, n)`** — Divides every pixel by the paper colour around it (bilinear interpolation between grid cells); this is the automatic white balance: paper becomes white whatever the lamp or the shadows.
  - `d` `Scan` — the scan
  - `g` `Grid` — the grid, with bgR/bgG/bgB filled by detLocalPaper()
  - `n` `{R: Float32Array, G: Float32Array, B: Float32Array}` — output planes (overwritten)

### `lighting.js`

Removing the lighting: three rounds of « estimate the paper, divide by it ».

- **`detRemoveLighting(d, p0, mask)`** → `{R: Float32Array, G: Float32Array, B: Float32Array}` — Three rounds: estimate the local paper colour, normalise the photo, then (twice) redefine « paper-like » as « close to white once the lighting is removed », which finds the paper more precisely each time.
  - `d` `Scan` — the scan
  - `p0` `number[]` — global paper colour
  - `mask` `Uint8Array` — paper-like pixels (updated in place)

### `noise.js`

How noisy a photo is, read on the paper itself, so that the ink test can be as strict as the picture allows.

- **`detNoise(p, d, mask, ref)`** → `{step: number, dist: number}` — Reads the noise on the paper-like pixels (one in nine): the median step between the two neighbours of a pixel, which is what the edge test looks at, and the median distance from the colour that is not ink, both in Lab on the blurred planes. A sharp photo gives values near zero; a photo taken in a dark room gives large ones, and the fixed thresholds of the ink test would take the paper for ink.
  - `p` `Float32Array[]` — the blurred L, a and b planes
  - `d` `Scan` — the scan (W and H)
  - `mask` `Uint8Array` — paper-like pixels
  - `ref` `number[]` — Lab colour that is not ink

### `flatness.js`

Is the picture flat? A screenshot or the render of a PDF page is made of a few exact colours, one of them (the background) covering a large share of it; a photograph never is.

- **`detFlatness(img)`** → `number` — The share of the picture taken by its most common exact colour, counted on about 40 000 pixels spread over it: 0.8 for a screenshot of a page, under 0.05 for a photograph (noise and lighting make every pixel different).
  - `img` `{data: Uint8ClampedArray, width: number, height: number}` — RGBA pixels
- **`detLooksDigital(share)`** → `boolean` — True when a picture looks like a screenshot or a PDF page (a flat background) rather than a photograph. The bar is high on purpose: a wrong "digital" guess skips the lighting correction of a photograph, whereas a wrong "photo" guess costs a few ΔE at most on a white page. Screenshots measure 0.75 and more, photographs 0.05 and less.
  - `share` `number` — the result of detFlatness()

### `background.js`

The background of a digital page: its most common colour, whatever the shade (white, cream, black…).

- **`detBackground(d)`** → `?number[]` — The most common colour of the working copy: the box of 16 × 16 × 16 (on the square root of the light) with most pixels, then the median colour of the pixels around it.
  - `d` `Scan` — the scan


[← index.md](index.md)

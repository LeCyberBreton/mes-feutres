# js / mystery / color

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [color](index.md)

### `lab.js`

sRGB → CIE Lab (D65) conversion and hex colour parsing.

- **`mysLab(r, g, b)`** → `number[]` — Convert an sRGB colour to CIE L*a*b* (D65, 2 degree observer).
  - `r` `number` — red 0..255 (fractions allowed)
  - `g` `number` — green 0..255
  - `b` `number` — blue 0..255
- **`mysHexRgb(hex)`** → `number[]|null` — Parse "#rrggbb" or "#rgb" into bytes.
  - `hex` `string` — colour text

### `vivid.js`

Undo a dull photo: white balance and levels from the brightest and darkest 1 %, then a saturation boost, so the palette sees the colours of the picture rather than of the lamp.

- **`mysEnd(rgb, y, top)`** → `number[]` — Mean colour of the pixels whose luminance is in the top (or bottom) 1 %.
  - `rgb` `Uint8ClampedArray` — pixels
  - `y` `Float32Array` — luminance per pixel
  - `top` `boolean` — true for the brightest pixels
- **`mysVivid(rgb, k)`** → `Uint8ClampedArray` — Stretch each channel between the dark and bright ends, then push colours away from grey.
  - `rgb` `Uint8ClampedArray` — pixels (3 per pixel)
  - `k` `number` — saturation factor (1 = levels only, 0 = leave the photo as it is)

### `de00.js`

CIEDE2000 colour difference (Sharma, Wu, Dalal 2005), kL = kC = kH = 1.

- **`mysDe00(L1, a1, b1, L2, a2, b2)`** → `number` — CIEDE2000 distance between two Lab colours.
  - `L1` `number` — lightness of colour 1
  - `a1` `number` — a* of colour 1
  - `b1` `number` — b* of colour 1
  - `L2` `number` — lightness of colour 2
  - `a2` `number` — a* of colour 2
  - `b2` `number` — b* of colour 2

### `catalog.js`

Normalise the user's marker collection into the form the colour stages need.

- **`mysCatalog(items)`** → `Array<{id: *, name: string, hex: string, rgb: number[], lab: number[]}>` — Keep the entries with a valid hex colour and add their RGB and Lab values.
  - `items` `Array<{id?: *, name?: string, code?: string, hex: string, grp?: string}>` — owned markers (grp: "s" small zones or "b" large zones, in size mode)

### `hist.js`

5- or 6-bit-per-channel colour histogram with the mean Lab value of each occupied bin.

- **`mysHist(rgb, n, bits)`** → `{m: number, cnt: Float64Array, lab: Float32Array, slot: Int32Array, bits: number}` — Count pixels per colour cell (5 or 6 bits per channel) and keep only the occupied cells.
  - `rgb` `Uint8ClampedArray` — interleaved RGB bytes
  - `n` `number` — number of pixels
  - `bits` `number` — bits per channel (5 by default; 6 splits dark and close colours finer)

### `pick.js`

Palette selection: real CIEDE2000 cost matrix between the owned markers and the dominant colours of the picture, then a greedy choice (see choose.js).

- **`mysPick(h, cat, o)`** → `number[]` — Choose the markers that best represent the picture.
  - `h` `Object` — histogram from mysHist
  - `cat` `Array` — catalogue from mysCatalog
  - `o` `Object` — options (colors, minColors, minSep, rare, minGain, maxBins)

### `choose.js`

Greedy facility-location choice of markers (largest error reduction first).

- **`mysTooClose(cat, chosen, j, sep)`** → `boolean` — True when candidate `j` is too close (CIEDE2000 below `sep`) to an already chosen marker.
  - `cat` `Array` — catalogue
  - `chosen` `number[]` — chosen indices
  - `j` `number` — candidate index
  - `sep` `number` — minimal distance between two chosen markers
- **`mysRefine(D, w, cat, out, o)`** — Swap refinement (as in k-medoids): replace each chosen marker by the candidate that lowers the weighted colour error most, until no swap helps (at most 3 passes). The greedy start can waste a pick, for example a grey that is later made redundant.
  - `D` `Float32Array` — cost matrix from mysPick
  - `w` `Float64Array` — weight of every picture colour
  - `cat` `Array` — catalogue
  - `out` `number[]` — chosen indices, modified in place
  - `o` `Object` — options (minSep)
- **`mysGreedy(D, w, cat, o)`** → `number[]` — Pick markers one by one, each time the one that lowers the weighted colour error most.
  - `D` `Float32Array` — cost matrix, row j = marker j, column i = picture colour i
  - `w` `Float64Array` — weight of every picture colour
  - `cat` `Array` — catalogue
  - `o` `Object` — options (colors, minColors, minSep, minGain)

### `assign.js`

Label every pixel with its nearest palette colour (CIEDE2000, via histogram cells).

- **`mysAssign(h, rgb, n, pal, cells)`** → `Uint8Array` — Assign each pixel the index of the closest palette entry.
  - `h` `Object` — histogram from mysHist
  - `rgb` `Uint8ClampedArray` — interleaved RGB bytes
  - `n` `number` — number of pixels
  - `pal` `Array<{lab: number[]}>` — chosen palette (at most 255 entries)
  - `cells` `boolean` — return the index per histogram cell instead


[← index.md](index.md)

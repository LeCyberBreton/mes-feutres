# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

### `dom-stub.js`

Minimal stand-ins for the browser (document, window, storage...), enough to load the application files in Node. The page is empty: every lookup finds nothing, every drawing call is accepted and ignored.

- **`makeEl()`** → `Object` — A fake element: accepts the calls the application makes on elements and remembers nothing.
- **`makeStorage()`** → `Storage` — A storage like localStorage, kept in memory.
- **`installDom(opt)`** → `{storage: Storage}` — Puts the stand-ins on globalThis (an empty page, French browser, nothing stored).
  - `opt` `Object` — options

### `loader.js`

Loads the application sources the way the build assembles them, so single functions can be called from a test. Usage: const A = load(); A.hex2rgb('FF0000'); A.set('S', ...). Start-up code and global listeners are left out.

- **`fs`**
- **`path`**
- **`SRC`**
- **`LEFT_OUT`**
- **`read(f)`**
- **`ordered(root, folder)`** → `string[]` — Paths of the files below a source folder, in the order of its index.json files (the order of the build).
  - `root` `string` — source root, with a trailing separator
  - `folder` `string` — sub-folder
- **`catalogue()`** → `Object` — The catalogue as the page embeds it: one folder per product, one file per set.
- **`english()`** → `Object` — The French -> English dictionary, merged from the themed files.
- **`load(opt)`** → `Proxy` — Loads the application and returns its scope: reading A.name gives the current value of any top-level name, A.set(name, value) replaces one (to stub a function or to put a state in place).
  - `opt` `Object` — options

### `synth.js`

Synthetic photos for the photo-reader tests: a sheet of paper with round colour swatches, lit by a coloured and uneven light.

- **`srgbToLin(v)`**
- **`linToSrgb(v)`**
- **`rgbOf(hex)`**
- **`rng(seed)`** → `function(): number` — A small deterministic pseudo-random generator (the same photo on every run).
  - `seed` `number` — any integer
- **`grid(hexes, cols, o)`** → `Object[]` — Swatches laid out in rows: [{x, y, r, hex}].
  - `hexes` `string[]` — colours, in reading order
  - `cols` `number` — swatches per row
  - `o` `Object` — x0, y0 (first centre), dx, dy (pitch), r (radius)
- **`photo(o)`** → `{data: Uint8ClampedArray, width: number, height: number}` — Draws a photo of a sheet of paper. A swatch reflects its colour times the paper's; the light is the product of a colour cast and a brightness that falls off from left to right; the camera adds a little noise.
  - `o` `Object` — w, h; paper: [r, g, b] (sRGB); sw: swatches; cast: [r, g, b] light multipliers; shade: 0..1 darkening to the right; noise: ±levels; seed
- **`flat(w, h, rgb)`** → `{data: Uint8ClampedArray, width: number, height: number}` — A completely flat image of one colour (a blank page, a black screen).
  - `w` `number` — width
  - `h` `number` — height
  - `rgb` `number[]` — sRGB colour
- **`digital(o)`** → `{data: Uint8ClampedArray, width: number, height: number}` — A screenshot or a PDF page: one flat background and swatches with smooth edges (anti-aliased, one pixel wide), no noise and no light.
  - `o` `Object` — w, h; bg: [r, g, b] (sRGB); sw: swatches [{x, y, r, hex, square, hole}] (hole: a number in the colour of the page, cut in the swatch)

### `synth-strokes.js`

Synthetic photos of strokes of felt-tip on white paper, for the tests of the reader that measures your own markers.

- **`across(s, x, y)`** — Distance from a point to a stroke (a segment with round ends) and its position across the stroke, from -1 to 1.
- **`strokes(o)`** → `{data: Uint8ClampedArray, width: number, height: number}` — A photo of a sheet of white paper with strokes: thick segments with round ends. The light is a colour cast times a brightness that falls off from left to right; the ink reflects its colour times the paper's.
  - `o` `Object` — w, h; paper: [r, g, b]; st: [{x, y, len, w, ang, hex}]; cast; shade; noise; seed; streak: depth (0..1) of the streaks along the strokes; lines: pitch of printed lines (0 = none); table: width of the table seen around the sheet
- **`layout(hexes, cols, o)`** → `Object[]` — Strokes in a grid, drawn in reading order.
  - `hexes` `string[]` — colours
  - `cols` `number` — strokes per row
  - `o` `Object` — x0, y0 (centre of the first), dx, dy (pitch), len, w, ang, jitter (hand-drawn shift, ± pixels)

### `bench-check.test.js`

The bench's limits: a result outside them is reported, a scene's own limits replace the default ones, and the files are consistent.

- a result inside every limit gives no complaint
- a result outside a limit is reported, with the measure and the limit
- the limits of a scene replace the default ones, the others stay
- a measure without a limit is not checked
- summarise: recall and top 3 are shares of the swatches, false detections are per page
- every limit names a scene of the bench, and every scene has a name and a sentence

### `calibrate-plan.test.js`

« Mesurer ma gamme » : the markers to measure, the pairing with the strokes, the rows to check and the patch that saves the colours.

- the first markers proposed are the next ones that have no colour of their own
- the numbers typed are kept when they belong to the set, in the order given, without repeats
- first pairing: one stroke per marker in reading order; missing strokes leave empty rows, extra ones go after
- swap, gap and drop fix the pairing without losing a stroke by mistake
- a stroke that looks more like another marker of the sheet is a doubt; a colour far from all of them is not
- the patch gives each marker the colour read and leaves out the rows that were not confirmed
- a list of numbers is written as a short spec, the way it is typed

### `color-balance.test.js`

White balance with a reference white (what a tap on something white does).

- the reference white itself becomes white, and a white of FFFFFF changes nothing
- a colour seen under a warm lamp goes back to its own colour
- a colour brighter than the white is limited to white, and a black « white » does not divide by zero
- with a grey white, greys stay grey


[← index-2.md](index-2.md) · [detail-2.md →](detail-2.md)

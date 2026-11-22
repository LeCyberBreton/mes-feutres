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

### `color-balance.test.js`

White balance with a reference white (what a tap on something white does).

- the reference white itself becomes white, and a white of FFFFFF changes nothing
- a colour seen under a warm lamp goes back to its own colour
- a colour brighter than the white is limited to white, and a black « white » does not divide by zero
- with a grey white, greys stay grey

### `color-convert.test.js`

Colour conversions: hex parsing, RGB / HSL, linear light.

- isHex accepts six hexadecimal digits only
- hex2rgb reads the three channels
- parseHexInput cleans what a person types
- hex -> hsl -> hex gives the colour back (within one step of rounding)
- a grey keeps the previous hue, so sliders do not jump
- linear light round trip: byteHex / linHex / lin2srgb

### `color-lab.test.js`

CIELAB and the CIEDE2000 distance, against the published reference pairs.

- hex2lab: white is L=100, black is L=0, a mid grey has no chroma
- dE00 matches the published CIEDE2000 reference pairs (4 decimals)
- dE00 of a colour with itself is 0

### `color-names.test.js`

Colour vocabulary and display helpers: contrast, lightness shift, names and families.

- textOn returns white on dark colours and dark ink on light colours
- shiftL lightens or darkens and stays inside 3..97 %
- colorName gives the plain-language name, in French
- every colour belongs to one of the known families, and the sort key orders hues
- colorName speaks English when the browser does

### `data-backup.test.js`

Backups: reading a backup file safely and summarising what it holds.

- parseBackup reads a backup file, a bare state, and refuses anything else
- parseBackup drops keys that could reach the prototype

[← index.md](index.md) · [detail-2.md →](detail-2.md)

# tests / unit / mystery

[Reference](../../../index.md) › [tests](../../index.md) › [unit](../index.md) › [mystery](index.md)

### `load.js`

Test loader: concatenates src/js/mystery in index.json order and evaluates it in ONE scope, exactly like the app build, then returns every top-level `mys*` function.

- **`fs`**
- **`path`**
- **`ROOT`**
- **`order(dir, acc)`** → `string[]` — List the source files of a folder, following its index.json "order" (folders recurse).
  - `dir` `string` — folder
  - `acc` `string[]` — output list
- **`bundle()`** → `string` — Build the single-scope bundle text.
- **`load(extra)`** → `Object` — Evaluate the bundle and expose its functions.
  - `extra` `Object` — globals to inject into the sandbox (for example a fake canvas)

### `scene.js`

Deterministic synthetic pictures and a synthetic marker collection for the tests. The collection is generated from hue / lightness steps: it is NOT any brand's data.

- **`rng(seed)`** → `function(): number` — Small seeded random generator (mulberry32).
  - `seed` `number` — integer seed
- **`scene(w, h, seed)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Landscape-like picture: sky gradient, sun, two hills, a house, mild noise.
  - `w` `number` — width
  - `h` `number` — height
  - `seed` `number` — noise seed
- **`collection()`** → `Array<{id: number, name: string, hex: string}>` — Synthetic collection: 12 hues x 6 lightness steps + 8 greys + 4 skin tones, with codes T01...

### `portrait.js`

A drawn portrait for the tests (nobody real): a head, hair, eyes, eyebrows, nose and mouth before a wall of nearly the colour of the skin.

- **`portrait(w, h, skin, empty, smile)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Draw the portrait.
  - `w` `number` — width
  - `h` `number` — height
  - `skin` `number[]` — skin colour
  - `empty` `boolean` — only the wall and the shirt, nobody
  - `smile` `boolean` — an open mouth that shows the teeth, and a reflection in each eye

### `plain.js`

The plain versions of the grid filters, as they were before they were made faster: the tests require the fast ones to give the same values, to the last bit.

- **`plainBlur(g, sigma)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Plain separable Gaussian blur (edges clamped), one pixel at a time.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `sigma` `number` — standard deviation in pixels
- **`plainFill(lab, known, w, h)`** — Plain fill of the unknown pixels from the nearest known one (breadth first, 4 neighbours).
  - `lab` `Uint8Array|Int32Array` — labels, filled in place
  - `known` `Uint8Array` — 1 where the label is known (updated)
  - `w` `number` — width
  - `h` `number` — height

### `plain-filters.js`

The plain box, minimum and maximum filters, as they were before they were made faster (see plain.js).

- **`plainBox2(a, t, w, h, r)`** — Plain box filter, two passes, edges clamped (in place in a, t is work space).
  - `a` `Float32Array` — values
  - `t` `Float32Array` — work array
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — radius
- **`plainSpread(a, w, h, r, max)`** → `Float32Array` — Plain minimum or maximum over a (2r + 1) square window.
  - `a` `Float32Array` — values
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — radius
  - `max` `boolean` — true for the maximum

### `plain-grid.js`

The plain bilateral pass and distance transform, as they were before 2.39: the tests require the faster ones to give the same values, to the last bit.

- **`plainSmooth1(g, sigma, k)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Plain bilateral pass, 5 x 5 taps `k` pixels apart, weights multiplied at every tap.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `sigma` `number` — range sigma in L1 colour units
  - `k` `number` — tap spacing
- **`plainEdt2(edt1, f, w, h)`** → `Float32Array` — Plain separable distance transform: columns one at a time, then rows (mysEdt1 does the 1D part).
  - `edt1` `function` — the module's mysEdt1
  - `f` `Float32Array` — 0 at seeds, 1e20 elsewhere (modified)
  - `w` `number` — width
  - `h` `number` — height

### `plain-merge.js`

The merge loop as it was before 2.39: zones and distance map computed again over the whole grid after every pass. The tests require the incremental loop to end in the same state.

- **`plainMergeLoop(m, st)`** — Plain merge loop (whole mysFlood and mysDist at every pass).
  - `m` `Object` — module functions from load()
  - `st` `Object` — state (lab, w, h, o, plan, pal, pde)


[← index.md](index.md)

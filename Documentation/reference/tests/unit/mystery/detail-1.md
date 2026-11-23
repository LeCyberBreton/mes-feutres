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


[← index.md](index.md)

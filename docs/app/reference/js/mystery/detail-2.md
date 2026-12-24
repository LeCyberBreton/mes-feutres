# js / mystery

[Reference](../../index.md) › [js](../index.md) › [mystery](index.md)

### `reuse.js`

Keep the first two stages (lines and smoothing) of a calculation for the next one: they depend only on the photo, its grid and the options below, not on the markers nor on the number of colours.

- **`mysLate()`** → `string[]` — Options read only from the palette stage on: changing them keeps the lines and the smoothing.
- **`mysEarly()`** → `string[]` — The stages that can be kept, in order.
- **`mysEarlyKey(o, plan, photo)`** → `string` — What the first two stages depend on, as a text: equal texts give the same lines and smoothing.
  - `o` `Object` — options (mysOptions)
  - `plan` `{gw: number, gh: number, s: number}` — grid size and millimetres per pixel (mysPlan)
  - `photo` `string|number` — name of the photo, changed whenever the photo changes
- **`mysKeepEarly(st, key)`** → `Object` — The results of the first two stages, to keep (not copied: later stages never write in them).
  - `st` `Object` — state after the smoothing
  - `key` `string` — mysEarlyKey of the calculation
- **`mysReuseEarly(st, kept, key)`** → `boolean` — Put kept results back into a new state.
  - `st` `Object` — state from mysStart
  - `kept` `Object|null` — from mysKeepEarly
  - `key` `string` — mysEarlyKey of the new calculation

### `dom.js`

Browser glue: decode a photo, scale it to the working grid, run the pipeline in steps.

- **`mysSrcSize(src)`** → `number[]` — Pixel size of an image source.
  - `src` `*` — ImageBitmap, HTMLImageElement or canvas
- **`mysLoadImage(file)`** → `Promise<ImageBitmap|HTMLImageElement>` — Decode a photo file. EXIF orientation is applied by the browser (imageOrientation default).
  - `file` `Blob` — image file
- **`mysImageToGrid(src, w, h)`** → `{w: number, h: number, rgb: Uint8ClampedArray}` — Scale an image onto a w x h grid (transparent areas become white) and drop the alpha.
  - `src` `*` — image source accepted by drawImage
  - `w` `number` — grid width
  - `h` `number` — grid height
- **`mysYield()`** → `Promise<void>` — Let the browser paint and handle input between two stages.
- **`mysBuildAsync(src, items, over, hook)`** → `Promise<Object>` — Full conversion from an image, yielding to the UI between stages.
  - `src` `*` — decoded image
  - `items` `Array` — owned markers
  - `over` `Object` — option overrides
  - `hook` `function(string, number, number)` — progress callback (stage, index, count)


[← detail-1.md](detail-1.md)

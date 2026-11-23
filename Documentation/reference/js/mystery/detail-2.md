# js / mystery

[Reference](../../index.md) › [js](../index.md) › [mystery](index.md)

### `dom.js` (continued)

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

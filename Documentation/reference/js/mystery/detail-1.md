# js / mystery

[Reference](../../index.md) › [js](../index.md) › [mystery](index.md)

### `config.js`

Options, quality presets and number sizes of the photo → A4 mystery page. Lengths are millimetres unless a name ends with "Px".

- **`mysPresets()`** → `Object<string, Object>` — Quality presets, merged over the defaults by mysOptions.
- **`mysOptions(over)`** → `Object` — Build the option set: defaults, then the preset, then the caller overrides.
  - `over` `Object` — caller overrides; `preset` picks a preset name
- **`mysNeed(o, digits)`** → `{w: number, h: number, r: number}` — Size of a zone number and the free radius needed around its centre. The digit box is 6 x 10 font units wide/high with a 1 unit gap between digits.
  - `o` `Object` — options
  - `digits` `number` — number of digits (1 or 2)

### `layout.js`

Page layout: orientation, picture box, palette column and working grid size.

- **`mysLayout(o, aspect)`** → `Object` — Place the picture and the palette column on an A4 page.
  - `o` `Object` — options (orient, margin, gap, palW, palWLand)
  - `aspect` `number` — width / height of the picture
- **`mysPlan(o, w, h, g)`** → `Object` — Plan the working grid. With `g` the real grid is trusted (its size wins).
  - `o` `Object` — options
  - `w` `number` — source width in pixels
  - `h` `number` — source height in pixels
  - `g` `{w: number, h: number}` — grid already built
- **`mysNeedPx(plan, o, digits)`** → `number` — Free radius (grid pixels) a zone needs to hold its number, with a smoothing allowance.
  - `plan` `Object` — result of mysPlan
  - `o` `Object` — options
  - `digits` `number` — number of digits of the zone number

### `stages.js`

The pipeline stages. Each one reads and writes fields of the shared state `st`.

- **`mysStSmooth(st)`** — Edge-preserving smoothing of the photo.
  - `st` `Object` — state
- **`mysStPalette(st)`** — Histogram, then choice of the markers; palette numbers follow lightness (light first).
  - `st` `Object` — state
- **`mysStAssign(st)`** — Label every pixel with its palette index.
  - `st` `Object` — state
- **`mysStMode(st)`** — Majority filter on the labels.
  - `st` `Object` — state
- **`mysStMerge(st)`** — Merge zones that cannot carry a number, then drop unused palette colours.
  - `st` `Object` — state
- **`mysStTrace(st)`** — Trace each shared border once on the crack-edge lattice.
  - `st` `Object` — state
- **`mysStFit(st)`** — Smooth every chain (ends pinned) and fit Bezier curves.
  - `st` `Object` — state
- **`mysStDraw(st)`** — Build the page model in millimetres (curves, numbers, legend).
  - `st` `Object` — state
- **`mysStSvg(st)`** — Write the SVG document.
  - `st` `Object` — state

### `run.js`

Pipeline driver: stage list, state, timing and result. Pure, no DOM, worker friendly.

- **`mysNow()`** → `number` — Clock in milliseconds.
- **`mysStages()`** → `string[]` — Names of the stages, in execution order.
- **`mysStart(grid, items, over)`** → `Object` — Create the pipeline state.
  - `grid` `{w: number, h: number, rgb: Uint8ClampedArray}` — photo already scaled to the plan
  - `items` `Array` — owned markers [{id, name, hex}] (one marker type per project)
  - `over` `Object` — option overrides (see mysOptions)
- **`mysRun(st, name)`** — Run one stage and record its duration (ms) in st.t.
  - `st` `Object` — state
  - `name` `string` — stage name from mysStages
- **`mysResult(st)`** → `Object` — Collect the outputs of a finished run.
  - `st` `Object` — state after the last stage
- **`mysBuild(grid, items, over, hook)`** → `Object` — Run the whole pipeline synchronously.
  - `grid` `{w: number, h: number, rgb: Uint8ClampedArray}` — scaled photo
  - `items` `Array` — owned markers
  - `over` `Object` — option overrides
  - `hook` `function(string, number, number)` — called before each stage (name, i, count)
- **`mysWorkerReply(msg)`** → `{svg: string, stats: Object, palette: Array, pdf: (Uint8Array|undefined)}` — Worker entry: message {grid, items, over, pdf} in, light result out (no label map). Wire it in the worker bundle with: onmessage = (e) => postMessage(mysWorkerReply(e.data)). With `pdf: true` the reply also holds the PDF bytes; post them with [reply.pdf.buffer].
  - `msg` `{grid: Object, items: Array, over: Object, pdf: boolean}` — request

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

[← index.md](index.md) · [detail-2.md →](detail-2.md)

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
- **`mysInk()`** → `number` — Label of the ink in the label map (never a palette index).

### `layout.js`

Page layout: orientation, picture box, legend block and working grid size.

- **`mysLegBox(k, W, H, side, o)`** → `{w: number, h: number, cols: number, rows: number}` — Size of the legend block for k cells of legW x legH mm: a column on the right (as many rows as the height allows, then more columns) or a band at the bottom (as many columns as the width allows).
  - `k` `number` — number of rows (colours, plus the note of the lead colour)
  - `W` `number` — usable width (mm)
  - `H` `number` — usable height (mm)
  - `side` `boolean` — true for the right column, false for the bottom band
  - `o` `Object` — options (legW, legH)
- **`mysLayout(o, aspect)`** → `Object` — Page layout: orientation (both are tried with orient "auto") and legend place (right column or bottom band), whichever gives the largest picture; the legend sits next to the picture.
  - `o` `Object` — options (orient, margin, gap, legW, legH, colors, ink)
  - `aspect` `number` — width / height of the photo
- **`mysLayout2(o, aspect, k)`** → `Object` — Page layout when the legend has its own page (many colours): the picture takes the whole usable area of page 1, the legend fills page 2 in balanced columns, from the top left.
  - `o` `Object` — options (orient, margin, legH)
  - `aspect` `number` — width / height of the photo
  - `k` `number` — number of legend cells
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
- **`mysStMerge(st)`** — Merge zones that cannot carry a number, drop unused palette colours, cut into cells, then (size mode) give each zone the marker of the group that suits its size.
  - `st` `Object` — state
- **`mysStTrace(st)`** — Trace each shared border once on the crack-edge lattice.
  - `st` `Object` — state
- **`mysStFit(st)`** — Smooth every chain (ends pinned) and fit Bezier curves.
  - `st` `Object` — state
- **`mysStDraw(st)`** — Build the page model in millimetres (curves, numbers, legend); the legend comes back to page 1 when few colours were found and the picture leaves room (mysLegFit).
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

### `reuse.js`

Keep the first two stages (lines and smoothing) of a calculation for the next one: they depend only on the photo, its grid and the options below, not on the markers nor on the number of colours.

- **`mysLate()`** → `string[]` — Options read only from the palette stage on: changing them keeps the lines and the smoothing.
- **`mysEarly()`** → `string[]` — The stages that can be kept, in order.

[← index.md](index.md) · [detail-2.md →](detail-2.md)

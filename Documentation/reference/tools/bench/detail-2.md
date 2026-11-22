# tools / bench

[Reference](../../index.md) › [tools](../index.md) › [bench](index.md)

### `page.js` (continued)

- **`makePage(A, scene, seed)`** → `{img: Object, truth: Array<{x: number, y: number, r: number, marker: Object}>}` — Photographs a chart: the picture, and where each swatch is in it with the marker it was made from.
  - `A` `Object` — the application, loaded in Node
  - `scene` `Object` — from SCENES
  - `seed` `number` — which page of the scene
- **`readPage(A, img, exact)`** → `Object` — Reads a picture the way the application does after resizing it: the photo reader, or the exact reader for a screenshot.
  - `A` `Object` — the application, loaded in Node
  - `img` `Object` — pixels
  - `exact` `boolean` — read as a screenshot

### `score.js`

Bench: marks a reading against the right answer, and sums the pages of a scene up.

- **`mean(a)`**
- **`quantile(a, q)`**
- **`scorePage(A, det, truth, W, H)`** → `{total: number, found: number, fp: number, errs: number[], top1: number, top3: number, order: boolean}` — Marks one reading: which swatches were found (within 0.6 of a radius of the right place), how far off their colour is, whether the right marker is among the nearest one or three, how many swatches were invented, and whether the reading order is the order of the page.
  - `A` `Object` — the application, loaded in Node
  - `det` `Object` — the detection
  - `truth` `Object[]` — from makePage()
  - `W` `number` — picture width
  - `H` `number` — picture height
- **`summarise(pages)`** → `{recall: number, fp: number, de: number, de95: number, top1: number, top3: number, order: number}` — Sums the pages of a scene up.
  - `pages` `Array<Object>` — results of scorePage()
- **`LIMITS`** — Which way each measure is limited: recall, top3 and order must stay above their limit, fp and de below it.
- **`check(rows, limits)`** → `string[]` — Compares the rows of a run with thresholds.json: the limits of a scene replace the default ones.
  - `rows` `Array<Object>` — from run()
  - `limits` `Object` — the content of thresholds.json: { default: {...}, sceneName: {...} }

### `run.js`

Bench: runs the photo reader on charts photographed in every condition of SCENES and prints how well it does. Usage: node tools/bench/run.js [--pages 4] [--only hurried,blur] [--json] [--check] With --check the results are compared with thresholds.json and the exit code is 1 when a limit is not respected.

- **`run(o)`** → `Array<{name: string, about: string, pages: number}&Object>` — Runs the bench.
  - `o` `{pages?: number, only?: string[]}` — how many pages per scene (4), and which scenes (all)
- **`table(rows)`** → `string` — The results as a table of text.
  - `rows` `Array<Object>` — from run()


[← detail-1.md](detail-1.md)

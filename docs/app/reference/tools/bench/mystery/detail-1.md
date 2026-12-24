# tools / bench / mystery

[Reference](../../../index.md) › [tools](../../index.md) › [bench](../index.md) › [mystery](index.md)

### `bench.js`

Node benchmark of the photo → A4 pipeline: median time per stage and output size. Usage: node tools/bench/mystery/bench.js [--rgb file.rgb --w 640 --h 905] [--runs 5] [--preset fast|normal|fine] [--colors 14] [--out dir] [--cat catalog.json] [--over '{"minAreaMm2": 9}'] Without --rgb a synthetic picture is used. The raw file is interleaved RGB bytes. The first run (cold JIT) is reported as `coldMs`, the median of the next runs as `medianMs`.

- **`fs`**
- **`path`**
- **`args(argv)`** → `Object` — Parse `--key value` arguments.
  - `argv` `string[]` — arguments after the script name
- **`median(a)`** → `number` — Median of a list of numbers.
  - `a` `number[]` — values
- **`writeOut(m, last, dir)`** — Write the files of the last run (page, PDF, lines only, preview, number boxes).
  - `m` `Object` — loaded module functions
  - `last` `Object` — result of the last run
  - `dir` `string` — output folder
- **`a`**
- **`m`**
- **`w`**
- **`grid`**
- **`items`**
- **`over`**
- **`all`**
- **`last`**
- **`med`**
- **`sum`**
- **`st`**
- **`report`**

### `chrome.js`

Runs dist/mystery/phone_benchmark.html in headless Chrome (DevTools protocol). Usage: node tools/bench/mystery/chrome.js [--preset normal] [--passes 4] [--shot page.png] [--dark] Needs Node >= 22 (global WebSocket) and Chrome or Chromium (CHROME variable, else google-chrome).

- **`fs`**
- **`http`**
- **`os`**
- **`path`**
- **`PORT`**
- **`sleep(ms)`**
- **`arg(k, d)`** → `string` — Value of a `--key value` command line argument.
  - `k` `string` — key without dashes
  - `d` `string` — default
- **`getJson(p)`** → `Promise<Object>` — GET a JSON document from the DevTools HTTP endpoint.
  - `p` `string` — path
- **`session()`** → `Promise<function(string, Object=): Promise<Object>>` — Open a DevTools session on the first page target.
- **`main()`** — Start Chrome, load the page with ?auto=1, wait for it, print the measures.

### `verify.py`

Independent check of the files written by `bench.js --out DIR` (not a unit test).

- **`run(cmd)`** — Run a command and return its completed process (text output).
- **`dark(path)`** — Read a PNG as a boolean array, True where the pixel is dark.
- **`numbers_touched(d, nj, px)`** — Count the number boxes (plus 0.1 mm) crossed by a line in the 600 dpi raster.
- **`corners_square(lines, nj, px)`** — True when the outer corner pixel of the picture frame is inked (mitred corners).
- **`svg_vs_pdf(d, W, box)`** — Pixels drawn by only one of the two files inside the picture, at 150 dpi (1 px slack).
- **`check(d)`** — Run every check on one output folder and return the results as a dict.

### `phone.js`

Builds ONE self-contained HTML page (module code + demo photo + synthetic collection) that times the conversion on a real phone. Nothing is downloaded when the page runs. Usage: node tools/bench/mystery/phone.js [out.html]  (default: dist/mystery/phone_benchmark.html)

- **`fs`**
- **`path`**
- **`read(name)`** → `string` — Read a text file next to this script.
  - `name` `string` — file name
- **`build()`** → `string` — Assemble the page.
- **`PAGE`**
- **`out`**

### `phone_util.js`

Phone benchmark page: small helpers (element lookup, median, demo photo, cold/warm pairs).

- **`phEl(id)`** → `HTMLElement` — Element by id.
  - `id` `string` — element id
- **`phMedian(a)`** → `number` — Median of numbers.
  - `a` `number[]` — values
- **`phDemo()`** → `Blob` — The embedded demo photo.
- **`phPair(runs, f)`** → `{cold: number, warm: (number|null)}` — Cold (first run) and warm (median of the next runs) values of one measure.
  - `runs` `Object[]` — runs {wall, r}
  - `f` `function(Object): number` — measure of one run

### `phone_view.js`

Phone benchmark page: builds the timing table, the two big figures and the text summary.

- **`phTiles(d)`** — Show the two figures a person feels: first conversion (photo decoded) and the next ones.
  - `d` `Object` — measures {decode, runs}
- **`phTable(runs)`** — Fill the timing table (stages, then totals).
  - `runs` `Object[]` — runs {wall, r}
- **`phSummary(d)`** → `string` — One-paragraph text result that can be pasted in a chat.
  - `d` `Object` — measures {preset, passes, decode, pdfMs, pdfBytes, runs}


[← index.md](index.md) · [detail-2.md →](detail-2.md)

# tools / bench / mystery

[Reference](../../../index.md) › [tools](../../index.md) › [bench](../index.md) › [mystery](index.md)

Benchmarks of the photo to A4 mystery page: Node bench, phone page, headless Chrome run.

## Sub-folders

- [`demo/`](demo/index.md) — Demo photo for the phone benchmark page (public domain). *(0 files, 0 items)*

## Files

- [`bench.js`](detail-1.md) — Node benchmark of the photo → A4 pipeline: median time per stage and output size. Usage: node tools/bench/mystery/bench.js [--rgb file.rgb --w 640 --h 905] [--runs 5] [--preset fast|normal|fine] [--colors 14] [--out dir] [--cat catalog.json] [--over '{"minAreaMm2": 9}'] Without --rgb a synthetic picture is used. The raw file is interleaved RGB bytes. The first run (cold JIT) is reported as `coldMs`, the median of the next runs as `medianMs`.
- [`chrome.js`](detail-1.md) — Runs dist/mystery/phone_benchmark.html in headless Chrome (DevTools protocol). Usage: node tools/bench/mystery/chrome.js [--preset normal] [--passes 4] [--shot page.png] [--dark] Needs Node >= 22 (global WebSocket) and Chrome or Chromium (CHROME variable, else google-chrome).
- [`verify.py`](detail-1.md) — Independent check of the files written by `bench.js --out DIR` (not a unit test).
- [`phone.js`](detail-1.md) — Builds ONE self-contained HTML page (module code + demo photo + synthetic collection) that times the conversion on a real phone. Nothing is downloaded when the page runs. Usage: node tools/bench/mystery/phone.js [out.html]  (default: dist/mystery/phone_benchmark.html)
- [`phone_util.js`](detail-1.md) — Phone benchmark page: small helpers (element lookup, median, demo photo, cold/warm pairs).
- [`phone_view.js`](detail-1.md) — Phone benchmark page: builds the timing table, the two big figures and the text summary.
- [`phone_save.js`](detail-2.md) — Phone benchmark page: save a generated file, copy the text result, show the photo.
- [`phone_page.js`](detail-2.md) — Phone benchmark page: runs the conversion several times and shows what it measured.

Data files: `phone_page.html`, `phone_style.css`

[detail-1.md →](detail-1.md)

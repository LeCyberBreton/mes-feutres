# tools / bench

[Reference](../../index.md) › [tools](../index.md) › [bench](index.md)

The bench: the photo reader tried on charts photographed in many conditions (simulated), with the right answer known, to measure how well it reads and to catch regressions.

## Sub-folders

- [`mystery/`](mystery/index.md) — Benchmarks of the photo to A4 mystery page: Node bench, phone page, headless Chrome run. *(10 files, 53 items)*

## Files

- [`geometry.js`](detail-1.md) — Bench: where a flat page lands in the picture (margin, tilt, perspective) and the way back from a pixel to the page.
- [`glyphs.js`](detail-1.md) — Bench: the numbers printed inside the swatches of a colour chart (a 3 × 5 pixel font, two digits).
- [`render.js`](detail-1.md) — Bench: draws a colour chart as a camera would see it, in linear light: swatches on paper, printing, table, light and shadow.
- [`camera.js`](detail-1.md) — Bench: what the camera does to the light: blur, sensor noise, the colour compression of a JPEG and a lower resolution.
- [`scenes.js`](detail-1.md) — Bench: the conditions a chart is photographed in, from a perfect scan to a hurried photo with everything wrong at once.
- [`palette.js`](detail-1.md) — Bench: the colours of a chart (real markers of the catalogue, so that the right answer is known) and how the swatches are laid out.
- [`page.js`](detail-1.md) — Bench: one photographed chart with its right answer, and the reading of it by the application.
- [`score.js`](detail-2.md) — Bench: marks a reading against the right answer, and sums the pages of a scene up.
- [`run.js`](detail-2.md) — Bench: runs the photo reader on charts photographed in every condition of SCENES and prints how well it does. Usage: node tools/bench/run.js [--pages 4] [--only hurried,blur] [--json] [--check] With --check the results are compared with thresholds.json and the exit code is 1 when a limit is not respected.

Data files: `thresholds.json`

[detail-1.md →](detail-1.md)

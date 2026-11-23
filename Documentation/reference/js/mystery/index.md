# js / mystery

[Reference](../../index.md) › [js](../index.md) › [mystery](index.md)

Offline photo to numbered A4 colouring page (SVG and PDF): colours, zones, vector tracing, output.

## Sub-folders

- [`color/`](color/index.md) — Colour science: Lab conversion, CIEDE2000, catalogue, histogram, palette choice and assignment. *(7 files, 10 items)*
- [`grid/`](grid/index.md) — Pixel-grid stages: bilateral smoothing, majority filter, connected zones, distance transform. *(5 files, 7 items)*
- [`zones/`](zones/index.md) — Zone clean-up: merge zones too small or too thin for a number, cut thin parts, compact the palette. *(6 files, 12 items)*
- [`trace/`](trace/index.md) — Vector tracing: crack-edge lattice, each shared border walked once, Taubin smoothing, Bezier fit. *(6 files, 15 items)*
- [`out/`](out/index.md) — Page output: digit font, number placement, legend, SVG and hand-written PDF writers, preview. *(9 files, 17 items)*

## Files

- [`config.js`](detail-1.md) — Options, quality presets and number sizes of the photo → A4 mystery page. Lengths are millimetres unless a name ends with "Px".
- [`layout.js`](detail-1.md) — Page layout: orientation, picture box, palette column and working grid size.
- [`stages.js`](detail-1.md) — The pipeline stages. Each one reads and writes fields of the shared state `st`.
- [`run.js`](detail-1.md) — Pipeline driver: stage list, state, timing and result. Pure, no DOM, worker friendly.
- [`dom.js`](detail-1.md) — Browser glue: decode a photo, scale it to the working grid, run the pipeline in steps.

[detail-1.md →](detail-1.md)

# js / mystery

[Reference](../../index.md) › [js](../index.md) › [mystery](index.md)

Offline photo to numbered A4 colouring page (SVG and PDF): colours, zones, vector tracing, output.

## Sub-folders

- [`color/`](color/index.md) — Colour science: Lab conversion, CIEDE2000, catalogue, histogram, palette choice and assignment. *(8 files, 12 items)*
- [`grid/`](grid/index.md) — Pixel-grid stages: bilateral smoothing, majority filter, connected zones, distance transform. *(10 files, 27 items)*
- [`zones/`](zones/index.md) — Zone clean-up: merge zones too small or too thin for a number, cut thin parts, compact the palette. *(11 files, 24 items)*
- [`size/`](size/index.md) — Size mode: a marker of one range for the small zones and of another for the large ones. *(3 files, 6 items)*
- [`warp/`](warp/index.md) — Straighten a photo taken at an angle: four corners, homography, bilinear resampling, automatic corners. *(2 files, 6 items)*
- [`ink/`](ink/index.md) — Ink stage: find the dark lead lines of a photo, wall the zones with them, draw the lines no border covers. *(9 files, 25 items)*
- [`trace/`](trace/index.md) — Vector tracing: crack-edge lattice, each shared border walked once, Taubin smoothing, Bezier fit. *(8 files, 18 items)*
- [`out/`](out/index.md) — Page output: digit font, number placement, legend, SVG and hand-written PDF writers, preview. *(13 files, 34 items)*
- [`face/`](face/index.md) — The « Visages » mode: two small neural networks (faces, silhouettes) in plain JavaScript, the map of the parts of each face, and the stages it replaces. Outside the public page: in visages.js, loaded when the mode is used. *(24 files, 66 items)*

## Files

- [`config.js`](detail-1.md) — Options, quality presets and number sizes of the photo → A4 mystery page. Lengths are millimetres unless a name ends with "Px".
- [`layout.js`](detail-1.md) — Page layout: orientation, picture box, legend block and working grid size.
- [`stages.js`](detail-1.md) — The pipeline stages. Each one reads and writes fields of the shared state `st`.
- [`run.js`](detail-1.md) — Pipeline driver: stage list, state, timing and result. Pure, no DOM, worker friendly.
- [`reuse.js`](detail-2.md) — Keep the first two stages (lines and smoothing) of a calculation for the next one: they depend only on the photo, its grid and the options below, not on the markers nor on the number of colours.
- [`dom.js`](detail-2.md) — Browser glue: decode a photo, scale it to the working grid, run the pipeline in steps.

[detail-1.md →](detail-1.md)

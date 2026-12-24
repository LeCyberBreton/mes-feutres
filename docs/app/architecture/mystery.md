# Mystery page: photo to A4

[Documentation](../index.md) › [Architecture](index.md)

Turns a photo into a printable A4 colouring page: closed zones with one number each, and a side
column that lists every number with the colour and name of the marker to use. The page uses only
the markers of the chosen set. It runs on the device, with no network and no dependency, and
writes a vector SVG (millimetres) and a hand written PDF.

## Where things are

| Path | What |
|---|---|
| `src/js/mystery/` | The module: 38 files, about 1,900 lines, 69 KB (22 KB gzipped). |
| `tests/unit/mystery-*.test.js` | 42 unit tests; helpers in `tests/unit/mystery/`. |
| `tools/bench/mystery/` | Node bench, phone benchmark page, headless Chrome runner. |

Folders of the module: `color` (Lab, CIEDE2000, palette choice), `grid` (smoothing, majority
filter, zones, distance map), `zones` (merging, number spots, thin parts), `trace` (edge graph,
Taubin smoothing, Bézier fit), `out` (numbers, legend, SVG, PDF). Top level files: `config.js`
(options), `layout.js` (page and grid size), `stages.js` and `run.js` (driver), `dom.js` (browser).
Details of each stage: `mystery-pipeline.md`; precise and stained-glass modes: `mystery-ink.md`; straightening: `mystery-warp.md`. Tests and measures: `mystery-bench.md`; speed (Worker, kept stages, bands): `mystery-speed.md`.

## Public functions

- `mysBuildAsync(src, items, over, hook)`: browser entry. `src` is an ImageBitmap, an image or a
  canvas. It scales the photo, runs the 10 stages and yields to the UI between them.
  `hook(stage, i, count)` drives a progress bar.
- `mysBuild(grid, items, over, hook)`: the same, synchronous, on a grid `{w, h, rgb}` that is
  already scaled (`mysPlan` gives the grid size, `mysImageToGrid` fills it).
- `mysLoadImage(file)`: decodes a photo; the browser applies the EXIF orientation.
- `mysPdf(result.draw)`: PDF bytes (`Uint8Array`) of the same page.
- `mysWorkerReply(msg)`: Worker entry. `{grid, items, over, pdf}` in, `{svg, stats, palette,
  pdf?}` out. The label map stays in the Worker.
- `mysOptions(over)`, `mysPresets()`: options, see below.

`items` is `[{id, name, hex}]`: the markers of ONE set (a project uses one marker type). Hex is
`#rgb` or `#rrggbb`; invalid entries are skipped; an empty set throws an `Error`.
The result is `{svg, draw, stats, palette, labels, w, h}`. `palette` is `[{n, id, name, hex}]`
and `n` is the number printed on the page (1 is the lightest colour). `stats` holds the zone
count, the number of numbered zones, the SVG size and the time of each stage.

## Options

`over.preset` is `fast` (tests and benches only, not on the screen), `normal` (default), `fine`,
`precise`, `ultra`, `lead` (see [mystery-ink.md](mystery-ink.md)) or `face` (see [mystery-faces.md](mystery-faces.md)); `fine` left the screen in 2.45 and stays for the tests; other keys override the defaults.

| Key | Default | Meaning |
|---|---|---|
| `pxPerMm` | 2.2 / 3 / 4 / 8 / 10 | Grid pixels per millimetre (fast / normal / fine / precise / ultra). |
| `smoothMm` | 0 (0.7 in precise) | Reach of the bilateral filter in mm on each side; 0 = one 5 x 5 pass. |
| `histBits`, `maxBins` | 5, 700 to 1400 (6, 4000 in precise) | Bits per channel of the colour histogram, cells kept for the palette. |
| `colors`, `minColors` | 14, 10 | Upper bound and floor of the palette size. |
| `minSep` | 6 (3 in precise, ultra, lead) | Smallest CIEDE2000 distance between two chosen markers. |
| `minAreaMm2`, `minWidthMm` | 7, 1.6 | Smallest zone, thinnest part kept. |
| `digitMm`, `clearMm` | 2.4, 0.2 | Digit height and free space around a number. |
| `orient` | `auto` | `auto` (landscape when width / height is 1.15 or more), `port`, `land`. |
| `fitTol`, `taubin` | 0.5, 16 | Curve error (grid pixels) and smoothing iterations. |

## Integration checklist

1. Add `"mystery"` to `order` in `src/js/index.json`; list the three pages in `docs/app/architecture/index.md` and the folder `mystery` in `tools/bench/index.json` (done).
2. Map the marker set of the project to `items`; keep the set of the project, never the whole
   collection.
3. Add the action in the project screen. All user texts go through `T('…')` in the UI code: the
   module has no text of its own, only marker names and numbers.
4. On a low end phone run the module in a Worker: `onmessage = (e) => { const r =
   mysWorkerReply(e.data); postMessage(r, r.pdf ? [r.pdf.buffer] : []); }`. Build the grid on
   the main thread with `mysImageToGrid` (the size comes from `mysPlan`), or in the Worker
   with an `OffscreenCanvas`.
5. Save with the existing export path (`deliver()`). SVG is text, PDF
   is bytes. Nothing else leaves the device.
6. Run `node --test tests/unit/mystery-*.test.js`, then the repository suites.

## In the application

The sheet « pa » (`src/js/projects/page-a4-*.js`) calls the module. The calculation runs in a Web
Worker: `paWorkerSource()` cuts the module out of the page script (from `function mysPresets(` to the end
of `mysBuildAsync`), adds a few lines that run the ten stages with a message before each one, and
starts it from a Blob. If no Worker can be started it runs `mysBuildAsync` on the main thread, one stage
per task. The stop button ends the Worker at once. The files go through `deliver()`: a plain download, and the
share sheet first only on an iPhone or an iPad (`dlShareFirst`). « Créer un projet » keeps the page with the project
(see [projects](projects.md)). « Voir la solution » paints the label map with the legend colours (`mysSolution`, sent
by the Worker) under the outlines, without the numbers (`page-a4-sol.js`), behind « sure? » and a random sum.
Its switch « Masquer les contours et les numéros » (`pasolbare`, prop `bare`) shows and saves `paSolBare(svg)`:
the same page without the group of black lines (frame, outlines, zone numbers) nor the bold texts of the legend
(numbers and notes); the picture, the swatches and the marker names stay. « Afficher les numéros des zones »
(`pasolnum`, prop `nums`, never on together with `bare`) shows and saves `paSolNums`: the digits of the blank page,
coloured from its legend, black or white with a contrast of 4.5 or more. Numbers hidden in white zones stay hidden.

## Size mode (« Par taille »)

With `sizeTh` > 0 and markers tagged `grp` `"s"` (small zones) or `"b"` (large zones) the page chooses the marker of each zone by its size (`size/`). After the merge and the cut (`mysSizeInit`), `mysSizeApply(st, th)` gives a zone smaller than `th` mm² (the shape before the mystery cut, for a cell) a marker of group `s`, any other one of group `b`: a palette entry whose zones all need the other group becomes its twin (`mysTwin`, the closest marker of the other group), one with both sizes gets a second entry while the palette stays within `colors`. It restarts from the colouring of `mysSizeInit`, so the Worker answers a new threshold (`{ th }`) by re-running `draw` and `svg`, without computing the zones again. The result holds `sz`: a small picture of the page and the size of the zone under each point (`mysSizePreview`), which the sheet draws hatched.

# Mystery page: tests, benches, measures

[Documentation](../index.md) › [Architecture](index.md)

## Tests

`node --test tests/unit/mystery-*.test.js` runs 42 tests in about 2 seconds. No test downloads
anything and none uses a marker brand's data: the collection of the tests is generated from hue
and lightness steps (`tests/unit/mystery/scene.js`, names `T01`, `T02`, ...).

| File | What it proves |
|---|---|
| `mystery-color` | Lab and CIEDE2000 match scikit-image (311 pairs, 1e-4); palette choice. |
| `mystery-grid` | Bilateral filter, majority filter, zones, exact distance map. |
| `mystery-zones` | Small zones merge, number spots exist or not, thin tails are cut. |
| `mystery-trace` | Every edge is walked once on random maps; ends and junctions are exact. |
| `mystery-fit` | Curve error stays under the tolerance; closed loops close; corners keep. |
| `mystery-out` | Path data has no drift; digit font; XML and PDF escaping. |
| `mystery-run` | Whole page: frame, number clearance, well formed SVG, valid PDF. |
| `mystery-async` | Browser driver and Worker reply against a stub canvas. |
| `mystery-style` | 100 lines and 100 columns, SPDX header, JSDoc, unique `mys` names, no network. |

## Tools (`tools/bench/mystery/`)

- `bench.js`: median time per stage, cold (first run) and warm, statistics, and with `--out DIR`
  the files of the last run. `--rgb file --w W --h H` reads a raw RGB grid.
- `verify.py`: independent check of those files (needs rsvg-convert, qpdf, poppler, lxml):
  well formed SVG, qpdf, 600 dpi raster test that no line enters a number box, square frame
  corners, SVG and PDF drawing the same picture. Moving the numbers by 1.5 mm makes 20 of 88
  boxes fail, so the check can fail.
- `phone.js` (with `phone_page.html`, `phone_style.css` and `phone_*.js`) builds `dist/mystery/phone_benchmark.html`: one file with the module, a demo photo
  and a synthetic collection. Open it on the phone, pick the quality and the number of passes.
  It shows the stage times (cold and warm), the page and a text result to paste back.
- `chrome.js` runs that page in headless Chrome (Node 22 and DevTools protocol).

## Measures

Machine: 2 vCPU Intel Xeon 2.3 GHz, Node 22, Chrome 153. Photo: 640 x 905 demo photo, grid
sized by the preset. Figures vary by about 25 % between runs. Time is the sum of the ten stages.

| Preset | Grid | Node warm | Node cold | Chrome warm | Chrome cold | Zones | SVG |
|---|---|---|---|---|---|---|---|
| fast | 363 x 513 | 180 ms | 350 ms | 210 ms | 330 ms | 46-48 | 53 KB |
| normal | 495 x 700 | 290-370 ms | 480 ms | 360 ms | 400 ms | 47-51 | 70 KB |
| fine | 660 x 933 | 520 ms | 700 ms | 590 ms | 760 ms | 52-53 | 88 KB |

"Cold" is the first conversion after the page loads, which is what a person feels. In every
preset the merge stage takes about 60 % of the time and the smoothing about 20 %.
On the 640 x 905 grid of the first prototype the module needs 475 ms warm (prototype: 421 ms)
and writes an 84 KB SVG (prototype: 693 KB); `normal` uses 495 x 700, which is 3 pixels per mm.
Peak memory above the Node baseline: 35, 62 and 94 MB (fast, normal, fine). PDF writing takes
10 to 20 ms. Smallest zone: 18 to 31 mm2 (limit 7). Every zone has a number in every run.

**Phone.** Nothing was measured on a phone. Assumption: a core of an entry level phone
(Helio G85 class) is 3 to 6 times slower than this server, plus 0.4 to 1.2 s to decode and
scale a 12 MP photo. That gives about 1.5-3 s (fast), 2-4 s (normal) and 2.5-5.5 s (fine).
Replace these by the numbers of `phone_benchmark.html`.

## Known limits

- One number per zone, even a very large one; no answer sheet (page with the colours filled).
- The picture fits the space left by the legend (beside or under it, whichever is larger). A portrait photo of A4 proportions
  has the legend under it when that leaves a larger picture.
- `colors` is an upper bound (the screen offers 6, 10, 20, 30, 50, 70 or 99, capped at 97 so that the lead and the paper
  stay within two digits): fewer come out with a small marker set or a photo with few colours.
- Above `legOnPage` colours (30), `mysLayout2` gives the picture the whole of page 1 and the legend page 2: the PDF has
  two pages, `mysSvg` leaves the legend out and `mysSvgLeg` writes it as a second SVG. The grid is planned before the
  palette is known, so this follows the colours asked for; then, at the draw stage, `mysLegFit` (`out/legfit.js`) brings
  the legend back to page 1 when at most 30 colours were found and the legend fits beside or under the picture at its
  size (a narrow or a wide photo). The picture is not made smaller, so zones and numbers do not move.
- A photo of 24 MP or more is decoded whole (4 bytes per pixel) before scaling. If memory is
  short, decode with `createImageBitmap(file, {resizeWidth: 2400})` in `mysLoadImage`.
- The 100 column rule is checked for `src/js/mystery` only; some test lines are longer.

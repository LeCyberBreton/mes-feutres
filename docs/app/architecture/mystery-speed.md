# Mystery page: speed

[Documentation](../index.md) › [Architecture](index.md) › [Mystery page](mystery.md)

How the « Ma photo mystère » calculation is kept fast, and the rule that goes with it: **a faster
version must give the same page to the byte**.

## In the app

- The calculation runs in a Worker built from the page's own script (`projects/page-a4-worker.js`,
  glue in `projects/page-a4-glue.js`). The module is cut from `function mysPresets(` to the end of
  the file holding `mysBuildAsync` (`\n}\n\n`: the build unindents, so an inner `}` also starts a
  line). The end-to-end test checks the Worker gives the page itself, without error.
- The Worker is kept after a calculation (`projects/page-a4-spare.js`) and ended when the screen
  goes off. It keeps the results of the first two stages (`mystery/reuse.js`): the next calculation
  with the same `mysEarlyKey` (photo, grid, millimetres per pixel, every option except those of
  `mysLate`) starts at the palette and is sent without its grid.
- With four processors or more (`mysHelpers`), the smoothing of a grid of a million pixels or more is
  shared in horizontal bands (`grid/bands.js`) with up to three helper Workers, started and compiled
  at boot. A band reads `mysSmoothReach` extra rows each side, an upper bound of how far the
  smoothing looks, so its rows are exact. On two processors the bands were slower (no processor left
  for the compiler and the page): none there.
- The screen is kept on during the calculation (`ui/core/awake.js`); a calculation that stays silent
  after the phone slept starts again (`projects/page-a4-awake.js`), and closing its sheet asks first
  (`projects/page-a4-halt.js`).

## In the module

- `mysBlur` works by blocks of 32 pixels; `mysDetex` only asks for the blocks where the texture
  weight is above 0 (elsewhere the photo is kept as it is).
- `mysFill`, `mysBox2` and `mysSpread` (van Herk / Gil-Werman for radii above 2) do the same sums or
  comparisons in the same order as before, read in memory order.
- 2.39: `mysSmooth1` reads its weights from one table (`mysSmoothWeights`, range × space for the
  25 taps; each product of two Float32 is exact in a Float64) and computes its five rows once per
  line; `mysEdt2` runs its column pass on blocks of 16 columns read row by row.
- 2.39, incremental merge: after a merge pass (`mysAfterMerge`) the zones come from
  `mysRezone` (union of the zone graph, the new zone keeps the smallest old id, so the numbering of
  `mysFlood` is kept) and the distance map from `mysDistPatch`. In a pass borders only disappear,
  around the zones that changed colour, and the nearest border of a pixel is always one of its own
  zone; so a distance can change only within the free radius of such a zone. Each window is
  computed again on a crop twice as wide, and a value is kept only when no border outside the
  crop can be nearer; when the crops cover more than half the grid, or a value cannot be proved,
  `mysDist` computes the whole map. Opened walls (`mysUnwall`) always take the whole way.

## Checks

- `tests/unit/mystery-same.test.js`: each fast filter against its former version
  (`tests/unit/mystery/plain*.js`), bit for bit, and the smoothing by bands against the whole one.
- `tests/unit/mystery-reuse.test.js`: a kept start gives the same page; the key changes with what the
  first stages read.
- `tests/unit/mystery-same-grid.test.js` and `mystery-rezone.test.js` (2.39): the bilateral pass and
  the distance transform against `plain-grid.js`; `mysRezone` against `mysFlood`, `mysDistPatch`
  against `mysDist`, and the whole merge against the plain loop (`plain-merge.js`) on every preset.
- Measured for 2.39 on 34 pages (5 pictures, every preset, 6 to 97 colours, mystery cut, size
  mode; SVG, PDF, answer sheet, legend, labels and statistics hashed): all the same, 15 to 19 %
  less time by preset on a 2-core server; the smoothing 30 to 40 % less.
- Measured for 2.29 on 6 photos × 6 presets (42 pages, SVG + PDF + answer sheet hashed): all the same,
  about −30 % of time (−35 % in Ultra) on a 2-core server.

## Set aside

- A rewrite of `mysSmooth1` without bound checks: twice slower (the engine already optimises it).
- A tighter window for `mysDistPatch` than the free radius of the receiving zone: a speck inside a
  large zone really changes the distances far around it, so most patches would need a proof that
  is not written. Measured for 2.39: about one patch in four is proved; the rest goes to `mysDist`.

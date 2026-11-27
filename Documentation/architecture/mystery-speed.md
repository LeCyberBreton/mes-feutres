# Mystery page: speed

[Documentation](../index.md) › [Architecture](index.md) › [Mystery page](mystery.md)

How the « Page A4 à colorier » calculation is kept fast, and the rule that goes with it: **a faster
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
- The screen is kept on during the calculation (`projects/page-a4-awake.js`); a calculation that
  stays silent after the phone slept starts again.

## In the module

- `mysBlur` works by blocks of 32 pixels; `mysDetex` only asks for the blocks where the texture
  weight is above 0 (elsewhere the photo is kept as it is).
- `mysFill`, `mysBox2` and `mysSpread` (van Herk / Gil-Werman for radii above 2) do the same sums or
  comparisons in the same order as before, read in memory order.

## Checks

- `tests/unit/mystery-same.test.js`: each fast filter against its former version
  (`tests/unit/mystery/plain*.js`), bit for bit, and the smoothing by bands against the whole one.
- `tests/unit/mystery-reuse.test.js`: a kept start gives the same page; the key changes with what the
  first stages read.
- Measured for 2.29 on 6 photos × 6 presets (42 pages, SVG + PDF + answer sheet hashed): all the same,
  about −30 % of time (−35 % in Ultra) on a 2-core server.

## Set aside

- A rewrite of `mysSmooth1` without bound checks: twice slower (the engine already optimises it).
- Computing `mysDist` again only around merged zones: about 8 % of an Ultra page, equality not proven.

# tests / unit / mystery

[Reference](../../../index.md) › [tests](../../index.md) › [unit](../index.md) › [mystery](index.md)

Helpers of the mystery page tests: the module loader, a synthetic scene and reference tables for the colour maths.

## Files

- [`load.js`](detail-1.md) — Test loader: concatenates src/js/mystery in index.json order and evaluates it in ONE scope, exactly like the app build, then returns every top-level `mys*` function.
- [`scene.js`](detail-1.md) — Deterministic synthetic pictures and a synthetic marker collection for the tests. The collection is generated from hue / lightness steps: it is NOT any brand's data.
- [`portrait.js`](detail-1.md) — A drawn portrait for the tests (nobody real): a head, hair, eyes, eyebrows, nose and mouth before a wall of nearly the colour of the skin.
- [`plain.js`](detail-1.md) — The plain versions of the grid filters, as they were before they were made faster: the tests require the fast ones to give the same values, to the last bit.
- [`plain-filters.js`](detail-1.md) — The plain box, minimum and maximum filters, as they were before they were made faster (see plain.js).
- [`plain-grid.js`](detail-1.md) — The plain bilateral pass and distance transform, as they were before 2.39: the tests require the faster ones to give the same values, to the last bit.
- [`plain-merge.js`](detail-1.md) — The merge loop as it was before 2.39: zones and distance map computed again over the whole grid after every pass. The tests require the incremental loop to end in the same state.

Data files: `de00_ref.json`, `lab_ref.json`

[detail-1.md →](detail-1.md)

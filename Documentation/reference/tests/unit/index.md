# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

Unit tests (node:test): the application files are loaded in Node and single functions are called. No browser needed.

## Files

- [`dom-stub.js`](detail-1.md) — Minimal stand-ins for the browser (document, window, storage...), enough to load the application files in Node. The page is empty: every lookup finds nothing, every drawing call is accepted and ignored.
- [`loader.js`](detail-1.md) — Loads the application sources the way the build assembles them, so single functions can be called from a test. Usage: const A = load(); A.hex2rgb('FF0000'); A.set('S', ...). Start-up code and global listeners are left out.
- [`synth.js`](detail-1.md) — Synthetic photos for the photo-reader tests: a sheet of paper with round colour swatches, lit by a coloured and uneven light.
- [`color-balance.test.js`](detail-1.md) — White balance with a reference white (what a tap on something white does).
- [`color-convert.test.js`](detail-1.md) — Colour conversions: hex parsing, RGB / HSL, linear light.
- [`color-lab.test.js`](detail-1.md) — CIELAB and the CIEDE2000 distance, against the published reference pairs.
- [`color-names.test.js`](detail-1.md) — Colour vocabulary and display helpers: contrast, lightness shift, names and families.
- [`data-backup.test.js`](detail-1.md) — Backups: reading a backup file safely and summarising what it holds.
- [`data-merge-notes.test.js`](detail-2.md) — Merging favourites and notes, hostile backups and very large notes.
- [`data-merge.test.js`](detail-2.md) — Merging a backup into the current state: what is added, what differs, idempotence and undo.
- [`data-patch.test.js`](detail-2.md) — The patch engine: norm, applyPatch and inversePatch (the base of saving, undo and merging).
- [`data-state.test.js`](detail-2.md) — The saving flow: how a change reaches the state, the queue of pending changes and the undo.
- [`detect-digital.test.js`](detail-2.md) — Telling a screenshot or a PDF page from a photograph (flat background) and finding the background colour.
- [`detect-exact.test.js`](detail-2.md) — The exact reader: screenshots and PDF pages give back the colours they contain, whatever the background.
- [`detect-flat.test.js`](detail-2.md) — Photo reader on images that have nothing to read: flat pages, screens, tiny pictures, one lonely swatch.
- [`detect-holes.test.js`](detail-2.md) — Filling the small holes of ink shapes (the number printed in a swatch) without filling frames, letters or open shapes.
- [`detect.test.js`](detail-3.md) — Photo reader on synthetic photos: swatches found, colours read, coloured and uneven light, manual reading.
- [`exporters.test.js`](detail-3.md) — Files the person takes away: the CSV table and the printable PDF colour chart.
- [`i18n.test.js`](detail-3.md) — Language: detection from the browser and the stored choice, and the T() translation function.
- [`model-build.test.js`](detail-3.md) — The model built from the catalogue and the state: products, sets, markers, statistics.
- [`model-cart.test.js`](detail-3.md) — The shopping list: prices, links, quantities, groups, totals, the text to share and the purchase patch.
- [`model-kinds.test.js`](detail-3.md) — The kinds of marker: the kind of each product, the guess from a name, and the search restricted to one kind.
- [`model-search.test.js`](detail-3.md) — Searching the collection: list filters, text search, sorting by hue, and the closest marker to a colour.
- [`model-spec.test.js`](detail-3.md) — Number lists of a set ("1-10, 12, A3"): ranges, padding, duplicates, errors and limits.
- [`projects-confidence.test.js`](detail-4.md) — How sure a proposal is: second choice, hesitation between two markers that differ, and the words for the distance.
- [`projects-group.test.js`](detail-4.md) — The kind of markers of a project: which one it starts with, and that its proposals never mix two kinds.
- [`projects-mode.test.js`](detail-4.md) — Reading modes of a project (automatic, none, white by hand, exact): which colour each one keeps, and reading again.
- [`projects-rows.test.js`](detail-4.md) — The rows of a project: the marker to use for each colour, the one it replaces, and how sure the choice is.
- [`ui-bottombar.test.js`](detail-4.md) — The bottom bar of the home screen: its four buttons and the handlers behind them.
- [`ui-update.test.js`](detail-4.md) — The « new version available » banner: when it is offered, only once, and what its two buttons do.
- [`util.test.js`](detail-4.md) — Generic helpers: HTML escaping, object guards, text folding, plurals, numbers, ids, URLs and dates.

[detail-1.md →](detail-1.md)

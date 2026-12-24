# tests / unit

[Reference](../../index.md) › [tests](../index.md) › [unit](index.md)

Unit tests (node:test): the application files are loaded in Node and single functions are called. No browser needed.

## Sub-folders

- [`mystery/`](mystery/index.md) — Helpers of the mystery page tests: the module loader, a synthetic scene and reference tables for the colour maths. *(9 files, 17 items)*

## Files

- [`dom-stub.js`](detail-1.md) — Minimal stand-ins for the browser (document, window, storage...), enough to load the application files in Node. The page is empty: every lookup finds nothing, every drawing call is accepted and ignored.
- [`loader.js`](detail-1.md) — Loads the application sources the way the build assembles them, so single functions can be called from a test. Usage: const A = load(); A.hex2rgb('FF0000'); A.set('S', ...). Start-up code and global listeners are left out.
- [`synth.js`](detail-1.md) — Synthetic photos for the photo-reader tests: a sheet of paper with round colour swatches, lit by a coloured and uneven light.
- [`synth-strokes.js`](detail-1.md) — Synthetic photos of strokes of felt-tip on white paper, for the tests of the reader that measures your own markers.
- [`bench-check.test.js`](detail-1.md) — The bench's limits: a result outside them is reported, a scene's own limits replace the default ones, and the files are consistent.
- [`calibrate-plan.test.js`](detail-1.md) — « Mesurer ma gamme » : the markers to measure, the pairing with the strokes, the rows to check and the patch that saves the colours.
- [`color-balance.test.js`](detail-1.md) — White balance with a reference white (what a tap on something white does).
- [`color-convert.test.js`](detail-2.md) — Colour conversions: hex parsing, RGB / HSL, linear light.
- [`color-lab.test.js`](detail-2.md) — CIELAB and the CIEDE2000 distance, against the published reference pairs.
- [`color-names.test.js`](detail-2.md) — Colour vocabulary and display helpers: contrast, lightness shift, names and families.
- [`data-backup.test.js`](detail-2.md) — Backups: reading a backup file safely and summarising what it holds.
- [`data-merge-notes.test.js`](detail-2.md) — Merging favourites and notes, hostile backups and very large notes.
- [`data-merge.test.js`](detail-2.md) — Merging a backup into the current state: what is added, what differs, idempotence and undo.
- [`data-patch.test.js`](detail-2.md) — The patch engine: norm, applyPatch and inversePatch (the base of saving, undo and merging).
- [`data-state.test.js`](detail-2.md) — The saving flow: how a change reaches the state, the queue of pending changes and the undo.
- [`detect-digital.test.js`](detail-2.md) — Telling a screenshot or a PDF page from a photograph (flat background) and finding the background colour.
- [`detect-exact.test.js`](detail-3.md) — The exact reader: screenshots and PDF pages give back the colours they contain, whatever the background.
- [`detect-flat.test.js`](detail-3.md) — Photo reader on images that have nothing to read: flat pages, screens, tiny pictures, one lonely swatch.
- [`detect-holes.test.js`](detail-3.md) — Filling the small holes of ink shapes (the number printed in a swatch) without filling frames, letters or open shapes.
- [`detect-robust.test.js`](detail-3.md) — Photo reader on hard photos: a grainy photo in a dim, coloured light, and a small page lying on a table.
- [`detect-strokes.test.js`](detail-3.md) — Stroke reader on synthetic photos: strokes of felt-tip on white paper, in a column or a grid, under a coloured and uneven light.
- [`detect.test.js`](detail-3.md) — Photo reader on synthetic photos: swatches found, colours read, coloured and uneven light, manual reading.
- [`exporters.test.js`](detail-3.md) — Files the person takes away: the CSV table and the printable PDF colour chart.
- [`find-range.test.js`](detail-3.md) — The « by range » view of the colour search: one group per product, the filters, and what you do not have.
- [`i18n.test.js`](detail-3.md) — Language: detection from the browser and the stored choice, and the T() translation function.
- [`model-build.test.js`](detail-4.md) — The model built from the catalogue and the state: products, sets, markers, statistics.
- [`model-cart.test.js`](detail-4.md) — The shopping list: prices, links, quantities, groups, totals, the text to share and the purchase patch.
- [`model-cart-plan.test.js`](detail-4.md) — The shopping list by supplier: the cheapest supplier of each marker, one supplier for everything, shipping, the comparison and the text.
- [`model-cart-best.test.js`](detail-4.md) — The shopping list by supplier: the best total shipping included, a supplier chosen for one marker, and the options of the comparison.
- [`model-cart-skip.test.js`](detail-4.md) — An épuisé marker taken off the shopping list: it leaves the list and its counters, stays épuisé, and comes back on the list when asked.
- [`model-gone-search.test.js`](detail-4.md) — What you do not have: the search among the markers of removed sets, the stock rule, and the projects that picked them.
- [`model-gone.test.js`](detail-4.md) — Sets taken out of the collection: the patches that remove and restore them, and the list of removed sets.
- [`model-kinds.test.js`](detail-4.md) — The kinds of marker: the kind of each product, the guess from a name, and the search restricted to one kind.
- [`model-search.test.js`](detail-5.md) — Searching the collection: list filters, text search, sorting by hue, and the closest marker to a colour.
- [`model-spec.test.js`](detail-5.md) — Number lists of a set ("1-10, 12, A3"): ranges, padding, duplicates, errors and limits.
- [`model-suppliers.test.js`](detail-5.md) — The suppliers (not brands): the list, a price and a link per marker, the price of a whole set, the cheapest and the old prices of the shopping list.
- [`model-wish.test.js`](detail-5.md) — Sets to buy: the shopping list takes whole sets, its badge and its text, and how a set leaves the list.
- [`mystery-async.test.js`](detail-5.md) — Browser glue test with a stubbed canvas: same result as the synchronous path.
- [`mystery-cells.test.js`](detail-5.md) — Mystery cut: cells of about cellMm, same colours, every cell numbered, same page twice.
- [`mystery-color.test.js`](detail-5.md) — Colour stage tests: Lab, CIEDE2000 against scikit-image, catalogue, palette choice.
- [`mystery-fit.test.js`](detail-5.md) — Curve fitting tests: Douglas-Peucker, Bezier error bound, corners, closed loops.
- [`mystery-detail.test.js`](detail-6.md) — Detail tests: smoothing reach in millimetres, 6-bit histogram, walled cells opened, the presets from the least to the most detailed.
- [`mystery-faces.test.js`](detail-6.md) — The « Visages » mode: faces found, map of their parts, more colours and an outline for the face, every zone numbered, and a page made as any other when there is nobody.
- [`mystery-face-net.test.js`](detail-6.md) — The small pieces under the « Visages » mode: operations of the networks, squares looked at, one face per place, joined squares, the queue of the zones.
- [`mystery-face-true.test.js`](detail-6.md) — The « Visages » mode is faithful: irises and teeth keep their colour, the skin is not stained.
- [`mystery-grid.test.js`](detail-6.md) — Grid stage tests: bilateral smoothing, majority filter, zones, distance transform, poles.
- [`mystery-ink.test.js`](detail-6.md) — Ink stage tests: lead detection, walled zones, centre lines, chains, preset, options.
- [`mystery-lead.test.js`](detail-6.md) — Stained glass and precise modes: vivid colours, leads as zones, smaller numbers.
- [`mystery-legpage.test.js`](detail-6.md) — Many colours: above 30 the legend has its own page (PDF page 2, separate SVG).
- [`mystery-lines.test.js`](detail-6.md) — Light lines kept as white zones, texture left alone, corners kept sharp.
- [`mystery-out.test.js`](detail-7.md) — Output tests: number formatting, relative path data, digit font, XML escaping.
- [`mystery-reuse.test.js`](detail-7.md) — Keeping the lines and the smoothing for the next calculation gives the same page as computing them again, and the key changes with everything they depend on.
- [`mystery-run.test.js`](detail-7.md) — End-to-end tests: size, exact frame, digit clearance, SVG/PDF validity, async path.
- [`mystery-smooth.test.js`](detail-7.md) — Border noise: the vote filter on labels and the Gaussian smoothing of chains.
- [`mystery-same.test.js`](detail-7.md) — The faster grid filters give exactly the values of their plain versions (tests/unit/mystery/plain*.js).
- [`mystery-same-grid.test.js`](detail-7.md) — 2.39: the bilateral pass with its weight table and the distance transform by blocks of columns give exactly the values of their plain versions (tests/unit/mystery/plain-grid.js).
- [`mystery-rezone.test.js`](detail-7.md) — 2.39: after a merge pass, mysRezone gives the zones of mysFlood, mysDistPatch the map of mysDist, and the incremental merge ends in the same state as the plain loop.
- [`mystery-size.test.js`](detail-7.md) — Size mode of the A4 page: a marker of one group for the small zones, another for the large ones.
- [`mystery-style.test.js`](detail-7.md) — Repository rules for src/js/mystery: size, header, JSDoc, naming, index.json, offline.
- [`mystery-tone.test.js`](detail-8.md) — Tone of the lines: the frame, outlines and digits change colour in the SVG and the PDF of a finished page, without moving a byte of the PDF, and the legend stays black.
- [`mystery-trace.test.js`](detail-8.md) — Tracing tests: every shared border once, nothing on the frame, pinned ends, Taubin.
- [`mystery-warp.test.js`](detail-8.md) — Straightening a photo: homography, warp, automatic corners.
- [`mystery-white.test.js`](detail-8.md) — Numbers of the white zones: written apart, hidden and shown again in the SVG and the PDF without moving a byte of the PDF.
- [`mystery-zones.test.js`](detail-8.md) — Zone clean-up tests: merging, number spots, thin parts, palette compaction.
- [`projects-a4-busy.test.js`](detail-8.md) — « Ma photo mystère »: the calculation step names what each stage does; the levels of detail.
- [`projects-a4-prefs.test.js`](detail-8.md) — The A4 page on this device: its last settings come back checked one by one, its tone too, and the previous result is described in a few words.
- [`projects-buy.test.js`](detail-8.md) — « Quoi acheter » : the colours of a project that nothing you own covers, and the sets of the catalogue that would.
- [`projects-confidence.test.js`](detail-8.md) — How sure a proposal is: second choice, hesitation between two markers that differ, and the words for the distance.
- [`projects-done.test.js`](detail-9.md) — Numbers already coloured: a key that survives removed and re-read colours, the order of the rows, the progress bar, and « À la table » in the order of the boxes.
- [`projects-group.test.js`](detail-9.md) — The kind of markers of a project: which one it starts with, and that its proposals never mix two kinds.
- [`projects-gammes.test.js`](detail-9.md) — The types of set, the ranges a project combines, and the glitter option: glitter is never proposed by itself.
- [`projects-mode.test.js`](detail-9.md) — Reading modes of a project (automatic, none, white by hand, exact): which colour each one keeps, and reading again.
- [`projects-page.test.js`](detail-9.md) — A project made from a « Ma photo mystère »: its numbered palette, its « Lecture des couleurs » card, and how files reach a phone.
- [`projects-rows.test.js`](detail-9.md) — The rows of a project: the marker to use for each colour, the one it replaces, and how sure the choice is.
- [`projects-share.test.js`](detail-9.md) — « Partager en image »: the file name of the picture and its lines (number, colour, marker, set).
- [`projects-size.test.js`](detail-9.md) — The mode « Par taille » of a project made from a photo: zone sizes read on a photo of the whole page, the size class of each colour, and the ranges each class proposes.
- [`projects-solution.test.js`](detail-9.md) — The solution of a page: the painted label map, its place on the page, and its numbers.
- [`projects-warp-lock.test.js`](detail-10.md) — Straightening with A4 proportions: the zone fitted, a corner slid along the diagonal, the zone moved.
- [`ui-bottombar.test.js`](detail-10.md) — The bottom bar of the home screen: its four buttons and the handlers behind them.
- [`film-video.test.js`](detail-10.md) — Unit tests of the video of a page: the order of the colouring, the frame around the page, the spot shown up close and the MP4 file.
- [`ui-awake.test.js`](detail-10.md) — The screen kept on: one lock while a sheet asks for it, let go afterwards, asked again after a refusal.
- [`ui-home-tabs.test.js`](detail-10.md) — The title of the home screen and the switch between Accueil and Feutres.
- [`ui-install.test.js`](detail-10.md) — Installing on a phone: which browser it is, when the invitation shows, and the steps that go with it.
- [`ui-size.test.js`](detail-10.md) — Reading in comfort: a number is readable on every colour of the catalogue, and the display « Grand » is kept.

[index-2.md →](index-2.md)

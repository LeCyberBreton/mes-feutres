# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

Projects: a photo of a printed colour chart becomes a list of the closest markers you own.

## Files

- [`store.js`](detail-1.md) — The open project in memory and the readers of the stored projects (S.j).
- [`group.js`](detail-1.md) — The kind of markers a project proposes: one at a time, acrylics are never mixed with alcohol markers.
- [`mode.js`](detail-1.md) — How the colours of a project were read: automatic white balance, none, a white chosen by hand, or exactly.
- [`detect.js`](detail-1.md) — Running the photo reader on the picture kept in memory: the reading as a photograph and the exact reading.
- [`reread.js`](detail-1.md) — Reading the colours of a project again at the same places, and telling the paper from a colour.
- [`confidence.js`](detail-1.md) — How sure the proposal for a colour is: the second choice, and whether it comes as close as the first.
- [`rows.js`](detail-1.md) — For each colour read on the page: the marker to use and the ideal one when it is épuisé.
- [`buy-plan.js`](detail-2.md) — « Quoi acheter » : the fewest sets of the catalogue that would cover the colours of a project that your markers do not cover.
- [`home.js`](detail-2.md) — The call to action and the strip of projects on the home screen.
- [`load.js`](detail-2.md) — Reading a photo file: canvas, colour detection and thumbnail.
- [`start.js`](detail-2.md) — Starting a project from a photo: analysis, first save, photo chooser.
- [`html.js`](detail-2.md) — Markup of a project: one colour row and the « à racheter » card.
- [`read-html.js`](detail-2.md) — The card « Lecture des couleurs » of a project: source of the picture, white balance and what each choice means.
- [`photo.js`](detail-2.md) — The photo kept above the list, with a ring on every colour read.
- [`compare.js`](detail-2.md) — The sheet « Comparer »: the colour read and the two nearest markers side by side, large.
- [`kind.js`](detail-3.md) — Layer kind « proj » and the writers of the project.
- [`actions.js`](detail-3.md) — Handlers of the project sheet.
- [`actions-read.js`](detail-3.md) — Handlers of the card « Lecture des couleurs »: source, white balance, white pointed by hand, new detection.
- [`actions-cmp.js`](detail-3.md) — Handlers of the comparison of two markers.
- [`viewer.js`](detail-3.md) — The picture of a project enlarged: the sheet that opens when its thumbnail is touched.
- [`buy-html.js`](detail-3.md) — Markup of « Quoi acheter » : the card of the project, the sets to buy and the colours nothing covers.
- [`buy.js`](detail-3.md) — Layer kind « pjbuy » : the sets of the catalogue to buy to cover a project.
- [`inputs.js`](detail-3.md) — Input handlers of the project sheet.
- [`page-a4-items.js`](detail-4.md) — « Page A4 à colorier » : the default settings and the markers given to the mystery module.
- [`page-a4-html.js`](detail-4.md) — « Page A4 à colorier » : what the sheet shows at each step (settings, calculation, result).
- [`page-a4-warp.js`](detail-4.md) — « Page A4 à colorier » : straightening a photo taken at an angle (four corners to drag).
- [`page-a4-kind.js`](detail-4.md) — Layer kind « pa »: the sheet « Page A4 à colorier » (photo to a numbered colouring page).
- [`page-a4-worker.js`](detail-4.md) — « Page A4 à colorier » : the calculation in a Web Worker, built from the module's own source text.
- [`page-a4-run.js`](detail-4.md) — « Page A4 à colorier » : loading the photo and running the calculation.
- [`page-a4-cart.js`](detail-5.md) — « Page A4 à colorier » : the épuisé markers of the page and the shopping list.
- [`page-a4-keep.js`](detail-5.md) — « Page A4 à colorier » : the blank page of a project (SVG and PDF), kept on this device. The notebook (S) stays small and is shared by backups and devices; the page is too large for it, so it lives in IndexedDB, under the id of its project. Everything resolves (never rejects): without IndexedDB the project simply has no page to show.
- [`page-a4-proj.js`](detail-5.md) — « Page A4 à colorier » : the project made from a page (its thumbnail is the blank page, its colours are the numbered palette of the page) and what the project sheet shows of it.
- [`page-a4-sol.js`](detail-5.md) — « Page A4 à colorier » : the solution (the page as it looks once coloured) and the two playful checks before it is shown: « are you sure? », then a small sum.
- [`page-a4-sol-kind.js`](detail-5.md) — Layer kind « pasol »: the solution of a page, behind two checks (« sure? », then a sum).
- [`page-a4-actions.js`](detail-6.md) — « Page A4 à colorier » : the handlers of the sheet and of the entry buttons.

[detail-1.md →](detail-1.md)

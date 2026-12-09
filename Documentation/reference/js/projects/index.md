# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

Projects: a photo of a printed colour chart becomes a list of the closest markers you own.

## Files

- [`store.js`](detail-1.md) — The open project in memory and the readers of the stored projects (S.j).
- [`group.js`](detail-1.md) — The first kind of markers a project proposes (its field g); the kinds it combines are in gammes.js.
- [`gammes.js`](detail-1.md) — The ranges (« gammes ») a project combines: several kinds of markers on one coloring, and the option that lets you swap a marker for a glitter one by hand. Glitter sets are never proposed by themselves.
- [`size.js`](detail-1.md) — The mode « Par taille » of a project made from a photo: a range for the small areas of the coloring, another for the large ones, from the size of each colour measured on a photo of the whole page.
- [`mode.js`](detail-1.md) — How the colours of a project were read: automatic white balance, none, a white chosen by hand, or exactly.
- [`detect.js`](detail-1.md) — Running the photo reader on the picture kept in memory: the reading as a photograph and the exact reading.
- [`reread.js`](detail-2.md) — Reading the colours of a project again at the same places, and telling the paper from a colour.
- [`confidence.js`](detail-2.md) — How sure the proposal for a colour is: the second choice, and whether it comes as close as the first.
- [`rows.js`](detail-2.md) — For each colour read on the page: the marker to use and the ideal one when it is épuisé.
- [`buy-plan.js`](detail-2.md) — « Quoi acheter » : the fewest sets of the catalogue that would cover the colours of a project that your markers do not cover.
- [`home.js`](detail-2.md) — The call to action and the strip of projects on the home screen.
- [`load.js`](detail-2.md) — Reading a photo file: canvas, colour detection and thumbnail.
- [`start.js`](detail-2.md) — Starting a project from a photo: analysis, first save, photo chooser.
- [`html.js`](detail-2.md) — Markup of a project: one colour row and the « à racheter » card.
- [`size-html.js`](detail-3.md) — The mode « Par taille » in the project sheet: the card under the ranges, and the size of each colour in its row.
- [`read-html.js`](detail-3.md) — The card « Lecture des couleurs » of a project: source of the picture, white balance and what each choice means.
- [`photo.js`](detail-3.md) — The photo kept above the list, with a ring on every colour read.
- [`compare.js`](detail-3.md) — The sheet « Comparer »: the colour read and the two nearest markers side by side, large.
- [`kind.js`](detail-3.md) — Layer kind « proj » and the writers of the project.
- [`actions.js`](detail-3.md) — Handlers of the project sheet.
- [`actions-read.js`](detail-3.md) — Handlers of the card « Lecture des couleurs »: source, white balance, white pointed by hand, new detection.
- [`size-actions.js`](detail-4.md) — Handlers of the mode « Par taille » of a project made from a photo.
- [`actions-cmp.js`](detail-4.md) — Handlers of the comparison of two markers.
- [`viewer.js`](detail-4.md) — The picture of a project enlarged: the sheet that opens when its thumbnail is touched.
- [`buy-html.js`](detail-4.md) — Markup of « Quoi acheter » : the card of the project, the sets to buy and the colours nothing covers.
- [`buy.js`](detail-4.md) — Layer kind « pjbuy » : the sets of the catalogue to buy to cover a project.
- [`inputs.js`](detail-4.md) — Input handlers of the project sheet.
- [`page-a4-items.js`](detail-4.md) — « Page A4 à colorier » : the default settings and the markers given to the mystery module.
- [`page-a4-gam.js`](detail-4.md) — « Page A4 à colorier » : the card « Gammes à combiner » of the settings (several kinds of markers on one page).
- [`page-a4-size.js`](detail-5.md) — « Page A4 à colorier » : the mode « Par taille » (one range for the small zones, another for the large ones): its settings, and on the result the picture of the whole drawing with the threshold to try.
- [`page-a4-size-done.js`](detail-5.md) — « Page A4 à colorier » : the result of the mode « Par taille »: the picture of the whole drawing with the small zones hatched, and the threshold to try without computing the zones again.
- [`page-a4-html.js`](detail-5.md) — « Page A4 à colorier » : what the sheet shows at each step (settings, calculation, result).
- [`page-a4-warp-lock.js`](detail-5.md) — « Page A4 à colorier » : the straightening with the proportions of an A4 sheet (portrait or landscape). The zone is then a rectangle of the photo: a drag inside moves it, a drag on a corner slides that corner along the diagonal, the opposite corner staying in place. Corners in fractions of the photo, as `p.quad`.
- [`page-a4-warp.js`](detail-6.md) — « Page A4 à colorier » : straightening a photo taken at an angle (four corners to drag, or a zone of A4 proportions: see page-a4-warp-lock.js). The drags are wired in page-a4-warp-wire.js.
- [`page-a4-warp-wire.js`](detail-6.md) — « Page A4 à colorier » : the drags of the straightening (pointer events, so mouse, finger and pen all work). Free corners move one by one; in an A4 mode a corner slides along the diagonal and the inside moves the zone.
- [`page-a4-kind.js`](detail-6.md) — Layer kind « pa »: the sheet « Page A4 à colorier » (photo to a numbered colouring page).
- [`page-a4-glue.js`](detail-6.md) — « Page A4 à colorier » : the code the Worker runs after the module (see page-a4-worker.js).
- [`page-a4-worker.js`](detail-6.md) — « Page A4 à colorier » : the calculation in a Web Worker, built from the module's own source text.
- [`page-a4-spare.js`](detail-6.md) — « Page A4 à colorier » : the Worker kept between two calculations (its code compiled, the lines and the smoothing of the last photo kept), and the names of the photos that say when those still hold.
- [`page-a4-run.js`](detail-6.md) — « Page A4 à colorier » : loading the photo and running the calculation.
- [`page-a4-awake.js`](detail-7.md) — « Page A4 à colorier » : the screen stays on during the calculation, and a calculation that a phone stopped while asleep starts again when the screen comes back.
- [`page-a4-cart.js`](detail-7.md) — « Page A4 à colorier » : the épuisé markers of the page and the shopping list.
- [`page-a4-keep.js`](detail-7.md) — « Page A4 à colorier » : the blank page of a project (SVG and PDF), kept on this device. The notebook (S) stays small and is shared by backups and devices; the page is too large for it, so it lives in IndexedDB, under the id of its project. Everything resolves (never rejects): without IndexedDB the project simply has no page to show.
- [`page-a4-proj.js`](detail-7.md) — « Page A4 à colorier » : the project made from a page (its thumbnail is the blank page, its colours are the numbered palette of the page) and what the project sheet shows of it.
- [`page-a4-sol.js`](detail-7.md) — « Page A4 à colorier » : the solution (the page as it looks once coloured) and the two playful checks before it is shown: « are you sure? », then a small sum.
- [`page-a4-tone.js`](detail-7.md) — Tone of the lines of an A4 page (frame, outlines and digits): six beiges and greys that show less through the colouring than black, the choice of this device, and the row of swatches.
- [`page-a4-sol-kind.js`](detail-8.md) — Layer kind « pasol »: the solution of a page, behind two checks (« sure? », then a sum).
- [`page-a4-actions.js`](detail-8.md) — « Page A4 à colorier » : the handlers of the sheet and of the entry buttons.
- [`page-a4-leave.js`](detail-8.md) — « Page A4 à colorier » : the question put before a page that is not yet a project is closed.
- [`new.js`](detail-8.md) — The button of the Projets page: a picture is chosen first, then what to make of it (find the markers of a printed colour chart, or a numbered A4 page to colour).

[detail-1.md →](detail-1.md)

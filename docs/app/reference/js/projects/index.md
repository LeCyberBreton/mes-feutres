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
- [`done.js`](detail-2.md) — The numbers already coloured in a project: one touch on a number marks it, the rows still to colour come first, a bar shows how far the colouring is, and the project can then be marked as finished. Kept in the project as `dn` (key of a colour → 1, 0 once unmarked).
- [`buy-plan.js`](detail-2.md) — « Quoi acheter » : the fewest sets of the catalogue that would cover the colours of a project that your markers do not cover.
- [`home.js`](detail-2.md) — The home screen « Que veux-tu faire ? »: the three choices, the project to go on with, then the other projects.
- [`load.js`](detail-3.md) — Reading a photo file: canvas, colour detection and thumbnail.
- [`start.js`](detail-3.md) — Starting a project from a photo: analysis, first save, photo chooser.
- [`html.js`](detail-3.md) — Markup of a project: one colour row and the « à racheter » card.
- [`size-html.js`](detail-3.md) — The mode « Par taille » in the project sheet: the card under the ranges, and the size of each colour in its row.
- [`read-html.js`](detail-3.md) — The card « Lecture des couleurs » of a project: source of the picture, white balance and what each choice means.
- [`photo.js`](detail-3.md) — The photo kept above the list, with a ring on every colour read.
- [`compare.js`](detail-3.md) — The sheet « Comparer »: the colour read and the two nearest markers side by side, large.
- [`kind.js`](detail-3.md) — Layer kind « proj » and the writers of the project.
- [`actions.js`](detail-4.md) — Handlers of the project sheet.
- [`actions-read.js`](detail-4.md) — Handlers of the card « Lecture des couleurs »: source, white balance, white pointed by hand, new detection.
- [`size-actions.js`](detail-4.md) — Handlers of the mode « Par taille » of a project made from a photo.
- [`actions-cmp.js`](detail-4.md) — Handlers of the comparison of two markers.
- [`viewer.js`](detail-4.md) — The picture of a project enlarged: the sheet that opens when its thumbnail is touched.
- [`table.js`](detail-4.md) — « À la table »: the markers of a project in large print, in the order of their sets (the way they lie in the boxes), each one ticked once coloured; the screen stays on while it is open.
- [`share-draw.js`](detail-4.md) — A project drawn as a picture to share: its thumbnail, its name, then each colour with the marker to take, in large print on a paper background (the same in every theme). Two columns above 12 colours.
- [`share.js`](detail-5.md) — « Partager en image »: the picture of a project (see share-draw.js) shown first, with or without its thumbnail and its progress, then shared with the apps of the phone, or saved as a PNG file. Made on the device.
- [`buy-html.js`](detail-5.md) — Markup of « Quoi acheter » : the card of the project, the sets to buy and the colours nothing covers.
- [`buy.js`](detail-5.md) — Layer kind « pjbuy » : the sets of the catalogue to buy to cover a project.
- [`inputs.js`](detail-5.md) — Input handlers of the project sheet.
- [`page-a4-items.js`](detail-5.md) — « Ma photo mystère » : the default settings and the markers given to the mystery module.
- [`page-a4-gam.js`](detail-6.md) — « Ma photo mystère » : the card « Gammes à combiner » of the settings (several kinds of markers on one page).
- [`page-a4-size.js`](detail-6.md) — « Ma photo mystère » : the mode « Par taille » (one range for the small zones, another for the large ones): its settings; the threshold is tried on the result, the small zones hatched on the page.
- [`page-a4-size-done.js`](detail-6.md) — « Ma photo mystère » : the step « Répartir les feutres » of the mode « Par taille »: the small zones hatched on the page itself, the threshold to try without computing the zones again, and the check that must be given before the page can be saved.
- [`page-a4-hatch.js`](detail-6.md) — The small zones hatched right on the page to colour (mode « Par taille »), on the screen only: a transparent layer laid over the drawing, so the colours of the photo stay a surprise.
- [`page-a4-film.js`](detail-6.md) — « Ma photo mystère » : the button of the video on the result. The code of the video (folder film/) is not in the public page: it comes with video.js, the first time it is asked for (then kept for offline use).
- [`page-a4-html.js`](detail-6.md) — « Ma photo mystère » : what the sheet shows at each step (settings, calculation, result).
- [`page-a4-warp-lock.js`](detail-7.md) — « Ma photo mystère » : the straightening with the proportions of an A4 sheet (portrait or landscape). The zone is then a rectangle of the photo: a drag inside moves it, a drag on a corner slides that corner along the diagonal, the opposite corner staying in place. Corners in fractions of the photo, as `p.quad`.
- [`page-a4-warp.js`](detail-7.md) — « Ma photo mystère » : straightening a photo taken at an angle (four corners to drag, or a zone of A4 proportions: see page-a4-warp-lock.js). The drags are wired in page-a4-warp-wire.js.
- [`page-a4-warp-wire.js`](detail-7.md) — « Ma photo mystère » : the drags of the straightening (pointer events, so mouse, finger and pen all work). Free corners move one by one; in an A4 mode a corner slides along the diagonal and the inside moves the zone.
- [`page-a4-kind.js`](detail-7.md) — Layer kind « pa »: the sheet « Ma photo mystère » (photo to a numbered colouring page).
- [`page-a4-glue.js`](detail-7.md) — « Ma photo mystère » : the code the Worker runs after the module (see page-a4-worker.js).
- [`page-a4-worker.js`](detail-7.md) — « Ma photo mystère » : the calculation in a Web Worker, built from the module's own source text.
- [`page-a4-spare.js`](detail-8.md) — « Ma photo mystère » : the Worker kept between two calculations (its code compiled, the lines and the smoothing of the last photo kept), and the names of the photos that say when those still hold.
- [`page-a4-run.js`](detail-8.md) — « Ma photo mystère » : loading the photo and running the calculation.
- [`page-a4-awake.js`](detail-8.md) — « Ma photo mystère » : a calculation that a phone stopped while asleep starts again when the screen comes back (what keeps the screen on is ui/core/awake.js).
- [`page-a4-keep.js`](detail-8.md) — « Ma photo mystère » : the blank page of a project (SVG and PDF), kept on this device. The notebook (S) stays small and is shared by backups and devices; the page is too large for it, so it lives in IndexedDB, under the id of its project. Everything resolves (never rejects): without IndexedDB the project simply has no page to show.
- [`page-a4-proj.js`](detail-8.md) — « Ma photo mystère » : the project made from a page (its thumbnail is the blank page, its colours are the numbered palette of the page) and what the project sheet shows of it.
- [`page-a4-proj-html.js`](detail-8.md) — The page of a page project: the page to colour (touched, it opens up close), in the tone chosen, and one row of short buttons: PDF, SVG, legend (second page) and solution.
- [`page-a4-proj-tone.js`](detail-9.md) — The tone of the lines of a page project, changed after it was saved: the project keeps the tone (`ik`), and the page kept on the device (SVG, PDF, solution) and the thumbnail follow it, also after « Annuler ». Pages made before 2.35 keep their black lines.
- [`page-a4-sol.js`](detail-9.md) — « Ma photo mystère » : the solution (the page as it looks once coloured) and the question asked before it is shown: « are you sure? ».
- [`page-a4-sol-nums.js`](detail-9.md) — The zone numbers over the coloured solution: read again from the blank page, so that the pages already kept have them too, each one in black or white, whichever reads better on its colour.
- [`page-a4-tone.js`](detail-9.md) — Tone of the lines of an A4 page (frame, outlines and digits): six beiges and greys that show less through the colouring than black, the choice of this device, and the row of swatches.
- [`page-a4-white.js`](detail-9.md) — The switch « hide the numbers of the white zones » above a page, and the choice of this device.
- [`page-a4-fab.js`](detail-10.md) — The floating button of the A4 page: in the settings, « Choisir une photo » then « Calculer la page »; on the result, ✓ to check the sharing out of the markers, then the floppy disk that saves the project and opens it; and the arrow back to the settings.
- [`page-a4-more.js`](detail-10.md) — « Plus d'options » of the A4 page: ranges and the mode « Par taille », orientation, mystery cut, markers in stock only, and back to the default settings; folded, one line says what they are.
- [`page-a4-prefs.js`](detail-10.md) — The last settings of the A4 page, kept on this device (outside the data and the backup) and given back at the next page; anything unknown or out of range is left out.
- [`page-a4-prev.js`](detail-10.md) — The previous result of the A4 page, kept in memory while the sheet is open (never saved, the photo neither): « ← » keeps it, the settings can bring it back, and after a new calculation the two can be compared, each with the settings that made it.
- [`page-a4-zoom.js`](detail-10.md) — The page to colour seen up close: the whole page, twice or four times as large, moved with a finger, to judge the tone of the lines and read the smallest numbers before printing.
- [`page-a4-sol-kind.js`](detail-10.md) — Layer kind « pasol »: the solution of a page, behind one question (« sure? »).
- [`page-a4-actions.js`](detail-11.md) — « Ma photo mystère » : the handlers of the sheet and of the entry buttons.
- [`page-a4-leave.js`](detail-11.md) — « Ma photo mystère » : the question put before a page that is not yet a project is closed.
- [`page-a4-halt.js`](detail-11.md) — « Ma photo mystère » : the question put before a calculation is stopped by closing its sheet or the app.

[detail-1.md →](detail-1.md)

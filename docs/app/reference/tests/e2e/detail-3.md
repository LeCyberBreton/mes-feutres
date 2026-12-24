# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_page_a4.py`

Rule: « Ma photo mystère » turns a photo into a numbered page, which can be saved as a PDF or an SVG and kept as a project.

- The page shows, then the PDF and the SVG download as real files.
- The floating button adds a project and opens it; Échap closes it.
- The title and the floating button are translated.
- A Worker is started (the module is rebuilt from the page script), runs without error and gives the page itself, not the main thread.

### `test_page_a4_buy.py`

Rule: the markers of a page project that are épuisé go on the shopping list from one button at the top of the project.

- With every marker épuisé, one button at the top of the project puts the ones the page uses on the list, then it disappears.

### `test_page_a4_faces.py`

« Ma photo mystère », mode « Visages »: its place, its 99 colours, its file loaded at the first use, the faces told on the result.

- « Fin » is gone, « Visages » ends the line; choosing it sets 99 colours, leaving it gives back the number before.
- Nothing is loaded before the calculation; the result tells one face; a photo without a face says so; the file is asked for once.
- A « Normal » page first, then « Visages » on the same sheet: the kept Worker, started without the code, is replaced.
- The file cannot be fetched: a message, and the settings stay.

### `test_page_a4_worker.py`

Rule: the Worker of « Ma photo mystère » answers « Interrompre » at once, is kept for the next calculation, and a calculation the phone stopped in its sleep starts again.

- The first Worker never answers, as if the phone had stopped it: after the screen comes back, the calculation starts again in a new Worker and gives the page.
- « Interrompre le calcul » brings the settings back while the Worker computes.
- A second calculation (another number of colours) reuses the Worker of the first one.
- With eight processors the smoothing is shared with helper Workers; the page is the one made alone.

### `test_page_a4_warp.py`

Rule: a photo taken at an angle can be straightened before the page is made (four corners, found by themselves on a plain background).

- The four handles land within 3 % of the corners of the picture.
- A drag moves a handle; « Redresser » keeps the new photo; the page is made from it, cut in mystery cells.

### `test_page_a4_warp_fit.py`

Rule: while a photo is straightened, the photo, its four corners, the choice of the zone and the buttons all show at once, without scrolling or overlapping.

- No scroll, handles and buttons on screen, the box keeps the shape of the photo.

### `test_page_a4_warp_lock.py`

Rule: in « A4 portrait » or « A4 paysage », the zone keeps the proportions of an A4 sheet; the inside moves it, a corner slides on the diagonal.

- A4 portrait, then A4 paysage, then Libre: the zone follows, the hint says what a drag does.
- The bottom right corner dragged sideways only: the zone grows or shrinks with the same shape.
- The four corners move together; « Redresser » sets the page in portrait.

### `test_page_a4_project.py`

Rule: a project made from a « Ma photo mystère » shows the blank page, saves it again and reads its colours from the page legend; a phone downloads the files.

- Where the share sheet cannot save on the device, the PDF and the SVG are downloaded.
- The project opens on the page (not the photo), with its numbered colours, and saves the PDF and the SVG again.

### `test_page_a4_leave.py`

Rule: a « Ma photo mystère » that is not yet a project is never closed without asking.

- Cross, Escape, dimmed background and back button put the question; « Revenir » keeps the page.
- « Enregistrer le projet et fermer » closes both sheets and adds the project.
- « Fermer sans enregistrer » closes both sheets and adds no project.
- The floating button stays in view at the bottom right, over no button; it saves without a question and opens the project, whose cross closes at once.

### `test_page_a4_halt.py`

Rule: a calculation is never stopped by a stray touch, and the screen stays on during it and while the page or its solution is shown.

- Cross, Escape, dimmed background and back button ask; « Continuer » keeps the calculation; « Arrêter et fermer » closes.
- The calculation ends behind the question: the page shows, with nothing over it.
- The browser is told to ask before the page is left, during a calculation and not before.
- One lock during the calculation, on the page, its project, its solution; none once all is closed.

### `test_page_a4_solution.py`

Rule: the solution of a page (the picture already coloured) is shown only after « are you sure? », from the page and from its project.

- « Non » closes the gate; « Oui » shows the coloured page at once, with no numbers; the switch hides the outlines and the legend numbers too.
- The project of the page opens the same gate and shows the solution.

### `test_page_a4_tone.py`

Rule: the lines and numbers of an A4 page take a beige or grey tone, chosen above the page without a new calculation, kept for the next page, and changed again from the project (with « Annuler »).

- Medium beige at first; a swatch recolours the page with no calculation; the choice is kept on the device; the swatches fit on a narrow phone.
- In the project the swatches rewrite the page, its files and its thumbnail; « Annuler » goes back; after a reload the page keeps its tone.

[← detail-2.md](detail-2.md) · [detail-4.md →](detail-4.md)

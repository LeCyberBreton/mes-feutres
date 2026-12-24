# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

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

### `test_page_a4_solution.py`

Rule: the solution of a page (the picture already coloured) is shown only after « are you sure? » and a right sum, from the page and from its project.

- « Non » closes the gate; a wrong sum asks another one; the right sum shows the coloured page with no numbers; the switch hides the outlines and the legend numbers too.
- The project of the page opens the same gate and shows the solution.

### `test_page_a4_tone.py`

Rule: the lines and numbers of an A4 page take a beige or grey tone, chosen above the page without a new calculation, kept for the next page, and changed again from the project (with « Annuler »).

- Medium beige at first; a swatch recolours the page with no calculation; the choice is kept on the device; the swatches fit on a narrow phone.
- In the project the swatches rewrite the page, its files and its thumbnail; « Annuler » goes back; after a reload the page keeps its tone.
- Touching the page opens it whole, then twice and four times as large.

### `test_page_a4_white.py`

Rule: the numbers of the white zones of an A4 page can be hidden above the page without a new calculation, the choice follows into the project and its PDF, and can be changed there.

- Shown at first; hidden at a touch, kept in the project and its PDF; shown again there.

### `test_page_a4_settings.py`

Rule: the settings of the A4 page put the photo first and fold the rarer options; the floating button chooses the photo then computes; the last settings come back; the previous result can be brought back and compared.

- The floating button chooses the photo, then computes; fineness and colours are in view; the other options are folded with a summary.
- A page made in « Précis », 20 colours, cells of 9 mm: the next sheet opens on them; « Réglages par défaut » goes back to Normal and 10.
- « ← » keeps the result: the settings offer to come back to it; after a new page « Autre résultat » goes from one to the other with its settings; the one shown is saved.

### `test_page_a4_size.py`

Rule: the A4 page can combine ranges and choose the markers by size of area (gel for the small areas, acrylic for the large ones), with a threshold that can change.

- « Par taille » shows the range of the small areas (gel) and the one of the large areas; the threshold comes after the calculation.
- The small zones are hatched on the page itself (no picture in colour), the counts follow the slider, the page is made again for the new threshold without a calculation, and it can only be saved once the sharing out is checked.
- Saving keeps the two ranges, so the project opens on both.


[← detail-2.md](detail-2.md) · [detail-4.md →](detail-4.md)

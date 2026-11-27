# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_calibrate_fix.py` (continued)

- Touch a row, choose « Échanger », touch the other row: the colours change places in the pins and in the save.
- Markers that already have a colour: strokes in the wrong order are flagged and left out of the save; « Échanger » fixes both.
- « Garder » says the order is right after all: the colour read goes in, whatever the marker looked like before.

### `test_collection.py`

Rule: counting markers, running out of one and finding it on the shopping list works, and survives a reload.

- + adds a spare in reserve; « Je ne l’ai plus » moves it to épuisé and to the shopping list; a reload keeps it all.
- The tab and the tile « À racheter » open the same list.
- Number of sets, épuisés and réserve stay side by side from the narrowest phone to a tablet; the full label comes when there is room.
- Typing a number in the search box lists the sets that hold it.

### `test_backup.py`

Rule: a backup saved from one notebook restores the same stock into another one.

- Download the file from the first notebook, give it to the second one, confirm: same counters.
- Pasting nonsense shows a message and changes nothing.

### `test_delete_set.py`

Rule: a set leaves the collection only after two deliberate steps, and comes back from the list of deleted sets.

- Touching « Supprimer » is not enough: the sheet names the set and what goes with it, and asks for a tick.
- The set goes, the product stays (it has another set); « Annuler » brings it back; so does the menu.
- Chen Rui has one set: deleting it removes the card from the home screen; the list brings both back.
- The colours of a deleted alcohol set are not offered any more; the card of ranges has gone with it.

### `test_english_file.py`

Rule: the English translations are a file (en.js) that the public site loads only for readers whose language is English, or when they switch to English.

- No request for en.js, and the page is in French.
- en.js is loaded and the page is in English from the first screen.
- From French: en.js is fetched, then the screens are in English, and a reload keeps English.
- A failed load shows a message in French and changes nothing.
- The page asks the service worker to keep en.js; offline, with no browser cache, the app still opens in English.

### `test_kinds.py`

Rule: a project proposes the ranges (acrylic, alcohol, gel) you tick, one at least, glitter apart; the kind of a product can be changed.

- Acrylic first (you own the most of it); alcohol joins it, then acrylic leaves; the last range cannot be switched off; « Annuler » goes back.
- After a reload the project keeps its ranges; the next project starts on them.
- No range in the project: the proposals are acrylic, and the card is there.

### `test_home_nav.py`

Rule: the bottom bar is the only navigation (Projets, Collection, À racheter, Menu, with their numbers), and the picture button of Projets loads a picture, then asks what to make of it.

- The app opens on Projets; no switch at the top; Projets and Collection are shown by the bar, with the number of projects and sets.
- Picture button, a photo: two choices of the same size; « Page A4 à colorier » opens the sheet with the photo, ready to straighten.

### `test_page_a4.py`

Rule: « Page A4 à colorier » turns a photo into a numbered page, which can be saved as a PDF or an SVG and kept as a project.

- The page shows, then the PDF and the SVG download as real files.
- « Créer un projet » adds a project to the strip; Échap closes the sheet.
- The title and the start button are translated.
- A Worker is started (the module is rebuilt from the page script), runs without error and gives the page itself, not the main thread.
- With every marker épuisé, one button puts the ones the page uses on the list, then it disappears.

### `test_page_a4_worker.py`

Rule: the Worker of « Page A4 à colorier » answers « Interrompre » at once, is kept for the next calculation, and a calculation the phone stopped in its sleep starts again.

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


[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)

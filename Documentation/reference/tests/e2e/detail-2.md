# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_calibrate_fix.py` (continued)

- Touch a row, choose « Échanger », touch the other row: the colours change places in the pins and in the save.
- Markers that already have a colour: strokes in the wrong order are flagged and left out of the save; « Échanger » fixes both.
- « Garder » says the order is right after all: the colour read goes in, whatever the marker looked like before.

### `test_collection.py`

Rule: counting markers, running out of one and finding it on the shopping list works, and survives a reload.

- + adds a spare in reserve; « Je ne l’ai plus » moves it to épuisé and to the shopping list; a reload keeps it all.
- Courses and the tile « À racheter » open the same list.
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

### `test_kinds.py`

Rule: a project proposes the ranges (acrylic, alcohol, gel) you tick, one at least, glitter apart; the kind of a product can be changed.

- Acrylic first (you own the most of it); alcohol joins it, then acrylic leaves; the last range cannot be switched off; « Annuler » goes back.
- After a reload the project keeps its ranges; the next project starts on them.
- No range in the project: the proposals are acrylic, and the card is there.

### `test_page_a4.py`

Rule: « Page A4 à colorier » turns a photo into a numbered page, which can be saved as a PDF or an SVG and kept as a project.

- The page shows, then the PDF and the SVG download as real files.
- « Créer un projet » adds a project to the strip; Échap closes the sheet.
- The title and the start button are translated.
- A Worker is started (the module is rebuilt from the page script) and still gives the page and a PDF.
- With every marker épuisé, one button puts the ones the page uses on the list, then it disappears.

### `test_page_a4_warp.py`

Rule: a photo taken at an angle can be straightened before the page is made (four corners, found by themselves on a plain background).

- The four handles land within 3 % of the corners of the picture.
- A drag moves a handle; « Redresser » keeps the new photo; the page is made from it, cut in mystery cells.

### `test_page_a4_project.py`

Rule: a project made from a « Page A4 à colorier » shows the blank page, saves it again and reads its colours from the page legend; a phone downloads the files.

- Where the share sheet cannot save on the device, the PDF and the SVG are downloaded.
- The project opens on the page (not the photo), with its numbered colours, and saves the PDF and the SVG again.

### `test_page_a4_solution.py`

Rule: the solution of a page (the picture already coloured) is shown only after « are you sure? » and a right sum, from the page and from its project.

- « Non » closes the gate; a wrong sum asks another one; the right sum shows the coloured page with no numbers.
- The project of the page opens the same gate and shows the solution.

### `test_page_a4_size.py`

Rule: the A4 page can combine ranges and choose the markers by size of area (gel for the small areas, acrylic for the large ones), with a threshold that can change.

- « Par taille » shows the range of the small areas (gel), the one of the large areas, and the threshold.
- The picture is drawn, the counts follow the slider, and the page is made again for the new threshold without a calculation.
- « Créer un projet » keeps the two ranges, so the project opens on both.

### `test_product_kinds.py`

Rule: the kind of a product (acrylic, alcohol, gel) can be changed, and a new product takes it from its name.

- Languo gel pens become acrylic: the product says so, and a project then offers two kinds only.
- « alcool » in the name selects Alcool; once you pick a kind yourself the name no longer changes it.

### `test_range.py`

Rule: « Par gamme » shows the closest marker of every range, whether you own it or could buy it.

- With the Flysea set in the collection, its marker is the identical one; the other ranges follow.
- Once the set is removed, « Tout » still shows it, marked « à acheter »; « Que j’ai » hides it; « À acheter » keeps only it.
- The menu offers to put the set on the list or to say you have it.

[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)

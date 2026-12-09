# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_page_a4_warp_fit.py`

Rule: while a photo is straightened, the photo, its four corners, the choice of the zone and the buttons all show at once, without scrolling or overlapping.

- No scroll, handles and buttons on screen, the box keeps the shape of the photo.

### `test_page_a4_warp_lock.py`

Rule: in « A4 portrait » or « A4 paysage », the zone keeps the proportions of an A4 sheet; the inside moves it, a corner slides on the diagonal.

- A4 portrait, then A4 paysage, then Libre: the zone follows, the hint says what a drag does.
- The bottom right corner dragged sideways only: the zone grows or shrinks with the same shape.
- The four corners move together; « Redresser » sets the page in portrait.

### `test_page_a4_project.py`

Rule: a project made from a « Page A4 à colorier » shows the blank page, saves it again and reads its colours from the page legend; a phone downloads the files.

- Where the share sheet cannot save on the device, the PDF and the SVG are downloaded.
- The project opens on the page (not the photo), with its numbered colours, and saves the PDF and the SVG again.

### `test_page_a4_leave.py`

Rule: a « Page A4 à colorier » that is not yet a project is never closed without asking.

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

### `test_page_a4_settings.py`

Rule: the settings of the A4 page put the photo first and fold the rarer options; the floating button chooses the photo then computes; the last settings come back; the previous result can be brought back and compared.

- The floating button chooses the photo, then computes; fineness and colours are in view; the other options are folded with a summary.
- A page made in « Fin », 20 colours, cells of 9 mm: the next sheet opens on them; « Réglages par défaut » goes back to Normal and 10.
- « ← » keeps the result: the settings offer to come back to it; after a new page « Autre résultat » goes from one to the other with its settings; the one shown is saved.

### `test_page_a4_size.py`

Rule: the A4 page can combine ranges and choose the markers by size of area (gel for the small areas, acrylic for the large ones), with a threshold that can change.

- « Par taille » shows the range of the small areas (gel) and the one of the large areas; the threshold comes after the calculation.
- The small zones are hatched on the page itself (no picture in colour), the counts follow the slider, the page is made again for the new threshold without a calculation, and it can only be saved once the sharing out is checked.
- Saving keeps the two ranges, so the project opens on both.

### `test_product_kinds.py`

Rule: the kind of a product (acrylic, alcohol, gel) can be changed, and a new product takes it from its name.

- Languo gel pens become acrylic: the product says so, and a project then offers two kinds only.
- « alcool » in the name selects Alcool; once you pick a kind yourself the name no longer changes it.

### `test_range.py`

Rule: « Par gamme » shows the closest marker of every range, whether you own it or could buy it.

- With the Flysea set in the collection, its marker is the identical one; the other ranges follow.
- Once the set is removed, « Tout » still shows it, marked « à acheter »; « Que j’ai » hides it; « À acheter » keeps only it.
- The menu offers to put the set on the list or to say you have it.

### `test_suppliers.py`

Rule: the suppliers are a list the person edits, apart from the brands; each marker has a price and a link at each one, the cheapest is marked, and a whole set can share a price.

- Two suppliers, sorted; a bad site is refused; a rename is kept; « Annuler » puts a deleted one back.
- Prices are saved when the field is left, survive a reload, mark the best price and open links only when they are http.
- « Même prix pour tout le coffret » fills the other markers of the set; the one with its own price keeps it.
- Opening the suppliers brings the price and link of a set from the shopping list into « Ma boutique ».

### `test_list_fixes.py`

Rule: a price typed with its currency is kept, a text that is not a price is reported, the price of a whole set can be read and taken away, and the × of the shopping list takes any marker off it, an épuisé one included.

- « 1,50 € » is saved as 1.5; « abc » shows a message and stays in the field so it can be corrected.
- « 4,90 € » becomes 4.9; « quatre » is refused with a message.
- The form opens on the supplier that gives the set a price, follows the supplier chosen, and emptied it removes the price.

[← detail-2.md](detail-2.md) · [detail-4.md →](detail-4.md)

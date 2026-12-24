# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_page_a4_solution.py` (continued)

- « Non » closes the gate; « Oui » shows the coloured page at once, with no numbers; the switch hides the outlines and the legend numbers too.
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

### `test_product_kinds.py`

Rule: the kind of a product (acrylic, alcohol, gel) can be changed, and a new product takes it from its name.

- Languo gel pens become acrylic: the product says so, and a project then offers two kinds only.
- « alcool » in the name selects Alcool; once you pick a kind yourself the name no longer changes it.

### `test_range.py`

Rule: « Par gamme » shows the closest marker of every range, whether you own it or could buy it.

- With the Flysea set in the collection, its marker is the identical one; the other ranges follow.
- Once the set is removed, « Tout » still shows it, marked « à acheter »; « Que j’ai » hides it; « À acheter » keeps only it.
- The menu offers to put the set on the list or to say you have it.

### `test_readability.py`

Rule: on a phone, no text is under 14 px and what a finger touches is at least 44 px, in both displays; « Grand » enlarges texts and buttons, is offered by the first tour and by the menu, and stays; the numbers of the markers that are out of stock stay readable.

- On an ordinary phone, then on a narrow one.
- « Grand » enlarges the texts, puts four dots on a row and is still there when the app opens again.
- The first card holds the two displays; touching « Grand » applies at once, and the next card no longer shows them.
- The dot turns pale and shows its cross; the number is not faded.

### `test_marker_card.py`

Rule: the card of a marker shows its colour in large, its stock, « Je ne l'ai plus » and « À acheter »; the rest waits under « Plus ». Above the dots of a set, one touch on a colour keeps that family.

- Name of the colour, note and star on top; the rest hidden, then shown, and it stays unfolded on the next marker.
- « À acheter » puts the marker on the list, a second touch takes it off.
- What can replace it is not folded under « Plus ».
- The line says the colour and how many; the row stays where it was; « Toutes les couleurs » brings the 360 back.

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
- The marker leaves the list and the counter, stays épuisé; « À acheter » puts it back.

### `test_ergonomics.py`

Rule: a marker is found the way the app names it (« GuangNa 612 »), a link can be typed without https://, the list by supplier opens on the best total and every line of it can be acted on, the menu is in groups, and an empty set shows no filter.

- « GuangNa 612 » finds the 612 of GuangNa only.
- « marche.example » becomes https://marche.example, on the supplier and on a marker.

[← detail-3.md](detail-3.md) · [detail-5.md →](detail-5.md)

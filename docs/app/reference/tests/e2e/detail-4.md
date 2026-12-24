# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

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
- The marker leaves the list and the counter, stays épuisé; « Acheter plus tard » puts it back.

### `test_ergonomics.py`

Rule: a marker is found the way the app names it (« GuangNa 612 »), a link can be typed without https://, the list by supplier opens on the best total and every line of it can be acted on, the menu is in groups, and an empty set shows no filter.

- « GuangNa 612 » finds the 612 of GuangNa only.
- « marche.example » becomes https://marche.example, on the supplier and on a marker.
- Each choice says what it does; « Le moins cher » is the best total; a marker without a price has « Ajouter un prix », « Acheté » and the ×.
- Four headings; the theme line says which one is on.
- A set without numbers: no chips, no search field.
- « Vendu ici » off: the price of the set no longer counts there and the list sends the marker elsewhere; « Annuler » puts it back.

### `test_projects.py`

Rule: a page scanned from the bottom bar is read the right way (exact for a screenshot, white balance for a photo), and the reading can be changed and undone.

- The first reading depends on the picture; a screenshot gives its colours exactly.
- Photo, then Capture d’écran: the line changes; « Annuler » brings the first reading back.
- « Aucune » reads the colours as photographed; « Manuelle » waits for a tap on something white.
- The row says the second marker is almost as close; « Comparer » shows both; choosing one keeps it.

### `test_project_done.py`

Rule: in a project, a touch on a number marks it as coloured (kept, undone by a second touch); the rows still to colour come first; « À la table » shows the markers in large print, in the order of the boxes, and ticks them too; once all is coloured the project can be marked as finished.

- The first number ticked goes to the end and counts; a reload keeps it; ticking all offers « Marquer terminé ».
- « À la table » lists every colour, ticks one, and the project shows it ticked.

### `test_project_share.py`

Rule: a project can be shared as a picture made on the device: a preview first, with or without the thumbnail and the progress, then the apps of the phone or a PNG file.

- The preview comes, the switches draw it again (smaller without the thumbnail), and the file is a PNG 1080 px wide.

### `test_project_size.py`

Rule: a project made from a photo can choose its markers by size of area, from a photo of the whole coloring, with a threshold and a size you can correct.

- Without a photo of the whole coloring no row has a size; the card says what to add.
- The big circles are large areas; a threshold above their size makes them small; a tap on a size changes one row.

### `test_thumbnail.py`

Rule: the thumbnail of a project opens enlarged when it is touched, and one tap brings the project back.

- While the photo is in memory the photo itself is shown; once saved the thumbnail is about 360 pixels and under 36 000 characters.
- The enlarged picture fills the sheet; a tap, the cross and Escape all bring the project back.
- A 150-pixel thumbnail still opens (it is only less sharp).

### `test_tour_themes.py`

Rule: besides the discovery, the guided tour has one tour on each theme (A4 page, ranges of a project, suppliers), chosen from the menu, which never changes the data.

- Four tours are listed, with a line that says what each one is about.
- It opens the sheet, shows the ranges, the choice by size and the threshold, and ends with the solution; nothing is saved.
- With a project: the card of ranges, the choice by size, and the type of a set.
- No project: the first step says to scan a palette, the steps whose controls are missing are passed.
- The card « Où l'acheter », the price for a whole set, the list of suppliers, and the menu.
- The choice and the first step are translated.


[← detail-3.md](detail-3.md) · [detail-5.md →](detail-5.md)

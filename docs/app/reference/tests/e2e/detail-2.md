# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_gloss_catalog.py` (continued)


### `test_cart_suppliers.py`

Rule: the shopping list can be read by supplier (the cheapest for each marker, or one supplier), with shipping, a comparison and a total that is always shown.

- With nothing priced the line is dimmed and asks for a price.
- Each supplier gets its markers, its price, its shipping and its total; the footer adds them up.
- The comparison opens with « Un seul fournisseur »; choosing a supplier closes it, reads the list at its prices and lists what it does not sell.
- « Meilleur total » is a row of the comparison; the swap button of a line moves that marker to another supplier, « Automatique » puts it back.
- « Tout acheté » of a supplier restocks its markers only; the footer lists the total of each supplier.

### `test_calibrate.py`

Rule: « Mesurer ma gamme » reads strokes on white paper, shows what it understood and saves nothing before the person says so.

- Twelve markers to start with, the instructions, and a photo button that is off when no number is left.
- Twelve strokes for twelve markers: one pin each, a save button that counts them, and nothing saved before the tap.
- No stroke on the paper: a message, and the first screen is still there.

### `test_calibrate_fix.py`

Rule: what « Mesurer ma gamme » got wrong can be fixed row by row before anything is saved.

- Eleven strokes for twelve markers: the summary says so, « Pas d’aplat pour ce feutre » realigns the rows.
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
- The page of the public site does not hold it; an English reader reads it all the same.
- From French: the guide follows the language once en.js is there.
- From French: en.js is fetched, then the screens are in English, and a reload keeps English.
- A failed load shows a message in French and changes nothing.
- The page asks the service worker to keep en.js; offline, with no browser cache, the app still opens in English.

### `test_guide_file.py`

Rule: the public site serves the French guide as a file (guide-fr.js), fetched the first time the guide opens and kept by the service worker for offline use; the page itself no longer holds it.

- Not in the page, not loaded at start; opening the guide brings it, with its sections, and opening it again needs nothing more.
- Once the service worker is installed, the guide is in its cache before anyone opened it: the guide works offline.

### `test_kinds.py`

Rule: a project proposes the ranges (acrylic, alcohol, gel) you tick, one at least, glitter apart; the kind of a product can be changed.

- Acrylic first (you own the most of it); alcohol joins it, then acrylic leaves; the last range cannot be switched off; « Annuler » goes back.
- After a reload the project keeps its ranges; the next project starts on them.
- No range in the project: the proposals are acrylic, and the card is there.

### `test_home_nav.py`

Rule: the bottom bar is the only navigation (Accueil, Feutres, Courses, Menu); Accueil always offers three large choices, then the project to go on with, then the others.

- The app opens on Accueil, with no search, counter or round button; Feutres brings them.
- The three choices stay above it; the finished project is with the others; a touch opens the project.
- « 45 sur 99 » fits under the small cards, on an ordinary and a narrow phone, in both displays.
- ?go=search (a shortcut of the installed app) puts the cursor in the search field, which is not on Accueil.
- « Transformer ma photo en coloriage » opens the sheet « Ma photo mystère »; the photo given there can be straightened, and the page made.


[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)

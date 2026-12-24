# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_ergonomics.py` (continued)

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

### `test_tour_file.py`

Rule: the public site serves the texts of the guided tours as a file (visite.js), fetched when a tour starts and kept by the service worker for offline use; the page itself no longer holds them.

- Not in the page, not loaded by someone who has seen the tour; starting it brings the file once.
- An empty notebook that has seen nothing: the tour opens without a tap.
- The file cannot be fetched and is not kept yet: a message, and the app stays usable.
- Once the service worker is installed, the tour is in its cache before anyone started it.

### `test_tour_themes.py`

Rule: besides the discovery, the guided tour has one tour on each theme (A4 page, ranges of a project, suppliers), chosen from the menu, which never changes the data.

- Four tours are listed, with a line that says what each one is about.
- It opens the sheet, shows the ranges, the choice by size and the threshold, and ends with the solution; nothing is saved.
- With a project: the card of ranges, the choice by size, and the type of a set.
- No project: the first step says to scan a palette, the steps whose controls are missing are passed.
- The card « Où l'acheter », the price for a whole set, the list of suppliers, and the menu.
- The choice and the first step are translated.

### `test_update.py`

Rule: when a new version of the app is published, the page that is open says so once, and offers to reload.

- The banner has its text and two buttons; « Plus tard » takes it away.
- A second new version, after « Plus tard », does not bring it back.
- « Recharger » navigates to the same address.

### `test_legal.py`

Rule: the legal notice is two touches away, complete in both languages, and offers a public contact.

- In French and in English; no text is left untranslated.
- Nothing sticks out of a screen 320 pixels wide.

### `test_mute_network.py`

Rule: the app opens in a few seconds when the network never answers (a VPN in airplane mode, a very weak network).

- In French and in English, in less than eight seconds; the notebook is the one saved before.


[← detail-4.md](detail-4.md)

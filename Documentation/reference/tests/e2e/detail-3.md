# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_projects.py`

Rule: a page scanned from the bottom bar is read the right way (exact for a screenshot, white balance for a photo), and the reading can be changed and undone.

- The first reading depends on the picture; a screenshot gives its colours exactly.
- Photo, then Capture d’écran: the line changes; « Annuler » brings the first reading back.
- « Aucune » reads the colours as photographed; « Manuelle » waits for a tap on something white.
- The row says the second marker is almost as close; « Comparer » shows both; choosing one keeps it.

### `test_project_size.py`

Rule: a project made from a photo can choose its markers by size of area, from a photo of the whole coloring, with a threshold and a size you can correct.

- Without a photo of the whole coloring no row has a size; the card says what to add.
- The big circles are large areas; a threshold above their size makes them small; a tap on a size changes one row.

### `test_thumbnail.py`

Rule: the thumbnail of a project opens enlarged when it is touched, and one tap brings the project back.

- While the photo is in memory the photo itself is shown; once saved the thumbnail is about 360 pixels and under 36 000 characters.
- The enlarged picture fills the sheet; a tap, the cross and Escape all bring the project back.
- A 150-pixel thumbnail still opens (it is only less sharp).

### `test_update.py`

Rule: when a new version of the app is published, the page that is open says so once, and offers to reload.

- The banner has its text and two buttons; « Plus tard » takes it away.
- A second new version, after « Plus tard », does not bring it back.
- « Recharger » navigates to the same address.


[← detail-2.md](detail-2.md)

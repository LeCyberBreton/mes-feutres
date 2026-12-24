# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

### `test_thumbnail.py` (continued)

- A 150-pixel thumbnail still opens (it is only less sharp).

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


[← detail-4.md](detail-4.md)

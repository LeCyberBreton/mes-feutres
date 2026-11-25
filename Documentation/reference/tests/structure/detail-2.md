# tests / structure

[Reference](../../index.md) › [tests](../index.md) › [structure](index.md)

### `test_images.py` (continued)

- No picture over 330 kB, no more than 4.6 MB in all (screenshots are quantized to 256 colours).

### `test_icons.py`

Rule: the icons have the sizes the manifest announces, wear the colours of the interface and, for the maskable one, keep their art in the safe zone.

- Square PNG files of 180, 192 and 512 pixels.
- icon.svg is valid and holds the five fluorescent colours of the theme.
- Every bright pixel lies inside the circle of 40 % of the side (what Android never crops).
- The four corners are black (at most a faint violet haze), like the screens of the app.

### `test_documentation.py`

Rule: the Documentation folder is complete, up to date, short per page and free of broken links.

- What python3 tools/make_docs.py would write is what is on disk.
- A page is read on a phone: long lists are cut into several pages.
- The first page links to the architecture, the guidelines and the reference.
- No page is an orphan: each is linked from the index of its folder.
- A first line « # Title » and a link to the page above (the index has no parent).
- Every link between pages, and from a page to a file of the repository, leads somewhere.


[← detail-1.md](detail-1.md)

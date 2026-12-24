# tests / structure

[Reference](../../index.md) › [tests](../index.md) › [structure](index.md)

### `test_trim.py` (continued)

- A line end that follows a word, a bracket or a // comment stays, and so does the one before a build marker.
- A line end that separates two words of a value stays.

### `test_images.py`

Rule: the pictures of docs/img weigh on every clone of the repository for good, so only those that are used are kept, and they stay light.

- A picture that no README and no manifest (the French screenshots) names is deleted: it would only weigh on the repository.
- No picture over 330 kB, no more than 4.6 MB in all (screenshots are quantized to 256 colours).

### `test_icons.py`

Rule: the icons have the sizes the manifest announces, wear the colours of the interface and, for the maskable one, keep their art in the safe zone.

- Square PNG files of 180, 192 and 512 pixels.
- icon.svg is valid and holds the five fluorescent colours of the theme.
- Every bright pixel lies inside the circle of 40 % of the side (what Android never crops).
- The four corners are black (at most a faint violet haze), like the screens of the app.

### `test_documentation.py`

Rule: the docs/app folder is complete, up to date, short per page and free of broken links.

- What python3 tools/make_docs.py would write is what is on disk.
- A page is read on a phone: long lists are cut into several pages.
- The first page links to the architecture, the guidelines and the reference.
- No page is an orphan: each is linked from the index of its folder.
- A first line « # Title » and a link to the page above (the index has no parent).
- Every link between pages, and from a page to a file of the repository, leads somewhere.

### `test_security_headers.py`

Rule: the public site sends strict security headers, and they allow exactly the scripts and the style of its page.

- The headers the security specification asks for, for every address.
- No unsafe source and no other site.
- As many fingerprints as scripts written in the page.


[← detail-1.md](detail-1.md)

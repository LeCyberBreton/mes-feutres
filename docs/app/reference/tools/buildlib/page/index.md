# tools / buildlib / page

[Reference](../../../index.md) › [tools](../../index.md) › [buildlib](../index.md) › [page](index.md)

Assembling the page: templates, head tags, manifest and service worker.

## Files

- [`render.py`](detail-1.md) — Templates: text files of src/html/ with {{name}} placeholders.
- [`head.py`](detail-1.md) — Tags of the page head: licence notice, install tags, and the link-preview tags of the public page.
- [`manifest.py`](detail-1.md) — The web app manifest (name, icons, shortcuts and, on the public site, screenshots).
- [`stamp.py`](detail-1.md) — The build number: ties a page to the service worker that was made with it.
- [`security.py`](detail-1.md) — The _headers file of the public site: security headers, with the fingerprints of the scripts and the style written in the page.
- [`sw.py`](detail-1.md) — The service worker: opens the app without a network after the first visit.
- [`assemble.py`](detail-1.md) — Putting the pieces together: the page and its public variant.

[detail-1.md →](detail-1.md)

# tools / buildlib / page

[Reference](../../../index.md) › [tools](../../index.md) › [buildlib](../index.md) › [page](index.md)

### `render.py`

Templates: text files of src/html/ with {{name}} placeholders.

- **`render(name, values)`** — Reads src/html/<name> and replaces every {{key}} by its value; a missing value is an error.

### `head.py`

Tags of the page head: licence notice, install tags, and the link-preview tags of the public page.

- **`notice(version)`** — The HTML comment at the top of every page (licence).
- **`extra()`** — Install tags (manifest, icons, theme colour) for the standalone and public pages.
- **`json_ld(version)`** — Structured data (schema.org) of the public page, as JSON safe inside a script element.
- **`share(version)`** — Title, description, Open Graph, Twitter and JSON-LD tags of the public page.

### `manifest.py`

The web app manifest (name, icons, shortcuts and, on the public site, screenshots).

- **`base()`** — The manifest without screenshots.
- **`png_size(path)`** — Width and height of a PNG file, read from its header.
- **`with_screenshots()`** — The manifest of the public site: the same, plus the screenshots found in docs/img/fr/.

### `stamp.py`

The build number: ties a page to the service worker that was made with it.

- **`stamp(html)`** — Gives an installable page its build number (the first eight characters of the hash of the page with the slot still in place) and returns (page with the number, number). The service worker carries the same number, so the page can tell when the worker that took over is not the one that served it.

### `security.py`

The _headers file of the public site: security headers, with the fingerprints of the scripts and the style written in the page.

- **`fingerprint(text)`** — The source expression that allows one inline script or style, and nothing else.
- **`policy(html)`** — The Content-Security-Policy of a page. The fingerprint of the empty style is for ui/css/sheet.js on older browsers; blob: is for the Workers of « Ma photo mystère » and for the pictures made on the device.
- **`headers_file(html)`** — The text of _headers (html: the final page, build number included).

### `sw.py`

The service worker: opens the app without a network after the first visit.

- **`sw_js(build, keep, files)`** — The worker for a page with a given build number; a new page gets a new cache name, so old copies are dropped, and the worker announces its build to the open pages when it takes over. keep: files of the site kept only on a device that asks for them, and carried over to the next version there (the public site: en.js, for English readers). files: more files cached on every device at install (the public site: guide-fr.js, visite.js).

### `assemble.py`

Putting the pieces together: the page and its public variant.

- **`seeded_js(code, seed)`** — The JavaScript of the page with the sample data in its slot ('null' = an empty notebook).
- **`english_loader(url)`** — The tag that loads en.js (url: its address, with the fingerprint of that file), before the page script, for a reader whose language is English (the same choice as detectLang() in i18n/lang.js).
- **`page(parts, seed, lean)`** — One page, with its install tags. parts: what sources.parts.load() returns. seed: JSON text of the sample data ('null' = an empty notebook). lean: the English dictionary and guide are not in the page: they are a file (en.js) loaded for English readers (public site).
- **`public(standalone_html, version)`** — The public page: the standalone page with the link-preview tags in place of the plain title.


[← index.md](index.md)

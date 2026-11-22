# tests / e2e

[Reference](../../index.md) › [tests](../index.md) › [e2e](index.md)

End-to-end tests: the public site is built, served on a local port and driven in Chromium (Playwright). They are skipped when Playwright or Chromium is missing.

## Files

- [`build_site.py`](detail-1.md) — The site under test: the public build, made once per run into a temporary folder, and the notebook the app starts with.
- [`server.py`](detail-1.md) — A small web server for the end-to-end tests: serves a folder on a free local port, in a thread.
- [`helpers.py`](detail-1.md) — Shared by the end-to-end tests: a test case that drives the app in Chromium (Playwright); the site is built by build_site.py, served by server.py.
- [`fixtures.py`](detail-1.md) — Pictures drawn for the tests: a screenshot of a palette and its photograph (warm light, shadow, noise). Nothing here comes from a real person.
- [`test_boot.py`](detail-1.md) — Rule: the app starts without a single error in the console, in both languages and both themes, and serves what it needs to be installed.
- [`test_collection.py`](detail-1.md) — Rule: counting markers, running out of one and finding it on the shopping list works, and survives a reload.
- [`test_backup.py`](detail-1.md) — Rule: a backup saved from one notebook restores the same stock into another one.
- [`test_kinds.py`](detail-1.md) — Rule: a project proposes one kind of markers (acrylic, alcohol, gel) and never a mix; the kind of a product can be changed.
- [`test_product_kinds.py`](detail-1.md) — Rule: the kind of a product (acrylic, alcohol, gel) can be changed, and a new product takes it from its name.
- [`test_projects.py`](detail-1.md) — Rule: a page scanned from the bottom bar is read the right way (exact for a screenshot, white balance for a photo), and the reading can be changed and undone.
- [`test_thumbnail.py`](detail-1.md) — Rule: the thumbnail of a project opens enlarged when it is touched, and one tap brings the project back.
- [`test_update.py`](detail-2.md) — Rule: when a new version of the app is published, the page that is open says so once, and offers to reload.

[detail-1.md →](detail-1.md)

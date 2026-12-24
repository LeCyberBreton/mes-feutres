# tools / buildlib / outputs

[Reference](../../../index.md) › [tools](../../index.md) › [buildlib](../index.md) › [outputs](index.md)

### `common.py`

Helpers shared by the outputs: neutrality check, and the files every installable page needs.

- **`check_neutral(name, text)`** — The app never names the third-party app the first colours were read from.
- **`write_install_files(folder, html, manifest, keep, files)`** — index.html (stamped with its build number), manifest, service worker, icons, licence and third-party notices of an installable page. keep: files of the folder the service worker keeps for offline use on the devices that ask for them; files: more files it keeps on every device from the start (the public site: guide-fr.js, visite.js).

### `standalone.py`

Output 1: the standalone folder (and its zip), to be put online by hand; private, it holds the sample data.

- **`zip_folder(folder, target)`** — Zips the files of a folder (flat).
- **`build(parts, seed)`** — Writes dist/standalone/ (with LISEZ-MOI.txt) and dist/feutres-autonome.zip.

### `public.py`

Output 2: the public site (Cloudflare Workers): an empty notebook, link-preview tags, screenshots; never any personal data.

- **`build(parts, private_seed)`** — Writes dist/public/. private_seed: the sample data JSON (or None), only used to prove that none of it was published.


[← index.md](index.md)

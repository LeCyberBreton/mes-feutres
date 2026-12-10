# Privacy and release

[Documentation](../index.md) › [Guidelines](index.md)

What must never be published, and how a version is released. Checked by `test_repo_hygiene`, `test_build` and `test_icons`.

## Privacy

- **The data belongs to the person.** It stays on their device (`localStorage`) or, in the Claude artifact, in their own Claude document. Nothing is sent anywhere else: the photo reader, the PDF and the CSV all run on the device.
- **The public build holds no personal data.** `SEED` is `null` in `dist/public/`, so the public page is an empty notebook. `build.py` fails if the private seed appears in it.
- **`seed_stock.json` is private.** It is the maintainer's sample data: listed in `.gitignore`, never committed, never copied into a test, a screenshot or a document. Tests use invented collections.
- **`dist/` is git-ignored.** The public site is copied to the repository root at release (see below), never committed from `dist/`.
- **No secret** in any file: no token, key or password. A test scans for the usual patterns. Never paste a token into a command that is logged.
- **No other application's name, code or data.** The code, the tests and these pages do not name the application the first colours were read from (a test searches for it), and nothing of it is copied: the code is written from the problem. The catalogue colours are approximate, and the person's own colour always wins.
- **Licence**: AGPL-3.0-only. Every source file carries the two licence lines, `LICENSE` is copied into every output and the About sheet links to the source code.
- **Third-party material**: anything that comes from elsewhere (data, a picture, a table of numbers) gets a credit next to it and a line in `THIRD-PARTY.md`, which is copied next to `LICENSE`. Code is only mixed in under a licence compatible with the AGPL (MIT, BSD, Apache-2.0…), and only after checking it.
- **No dependency at run time.** Do not add a library, a font, an analytics script or a remote image: the page works offline and calls no server.

## Versions

The version is written once in `src/js/data/config.js` (`APP_VER`) and at the top of both changelogs (`## 2.7 — 2026-11-22`). A test compares the three. Use `major.minor`: a new minor version for what people can see. A changelog entry explains the change in plain words for the people who use the app, in French (`CHANGELOG.fr.md`) and in English (`CHANGELOG.md`), with a last part « under the hood » for developers.

## Releasing

1. Work in small commits; each one passes `python3 tests/run.py`.
2. Raise `APP_VER` and write the entry in both changelogs.
3. Regenerate what depends on the code: the reference (`python3 tools/make_docs.py`), the icons (`python3 tools/make_icons.py`, `make_preview.py`) and the screenshots of `docs/img/` when a screen changed (`python3 tools/make_screens.py`, about a minute; `fr`, `en` or a screen name such as `cart` limit it).
4. Run `python3 tests/run.py all`. **Everything must pass before anything is published.**
5. Build with `python3 build.py`, open `dist/public/index.html` and look at it in both themes and both languages, on a phone-sized window.
6. Commit the sources with a message that says what changed for the person. While the former GitHub Pages site is still on, also copy `dist/public/` to the repository root (`cp -r dist/public/. .`).
7. **Push to GitHub** (`LeCyberBreton/mes-feutres`): push a branch, then merge it into `main`. Only push what passed the tests. The code always goes to GitHub **first**: nothing is deployed that is not on `main`.
8. **Deploy** to <https://mes-feutres.lecyberbreton.workers.dev/> (Worker `mes-feutres`). If the repository is linked to the Worker in the Cloudflare dashboard, the push to `main` starts the build: check that it succeeds. If no build starts, deploy by hand from a clean, up-to-date copy of `main`: `npx wrangler login` (once), then `npx wrangler deploy`.
9. **Check the site**: open `sw.js?v=<anything new>` at that address and compare the cache name (`feutres-…`) with the one in `dist/public/sw.js` built from the same commit, then check the version in the About sheet.
10. Check the update on a phone that already has the app. Opening or reloading it online gives the new version at once (the worker answers network first), so **no banner** shows and the About sheet already reads the new number: that is the normal case. The banner « Nouvelle version disponible » only shows on a page that was **already open on the old version** (an installed app left in the background) when it comes back to the screen; « Recharger » then loads the new version. To see it, keep the old version open while the new one is published.

The files of the site at the root (`index.html`, `en.js`, `guide-fr.js`, `sw.js`, `manifest.webmanifest`, the icons) are build output: never edit them by hand.

## Private outputs

Next to `seed_stock.json` the build also writes the Claude artifact and the standalone zip (`dist/artifact/`, `dist/standalone/`, `dist/feutres-conjointe.zip`). They hold the sample data: share them only with the person they are made for, and never commit them. The artifact is published from `dist/artifact/index.html`.

## Icons and images

The screenshots of `docs/img/` are shot by `tools/make_screens.py` (Playwright, Chromium and Pillow, like the end-to-end tests): the public site is built, served on a local port, and each screen is driven at 390 × 844 px (3×, 256 colours) on an **invented** notebook (`tools/artwork/screens_data.py`) with a fixed date; the photo is the guitar of the README. Change what a screen shows there, not in the pictures. The link-preview image needs the Poppins fonts (`palette.FONT_DIR`).

The icons are drawn by code (`tools/artwork/`, run by `make_icons.py`): an SVG, then the PNG sizes 180, 192, 512 and a maskable 512. They use the colours of the interface; `test_icons` checks the sizes, the colours of `base/tokens-neon.css` and that the picture stays inside the safe zone of a maskable icon. Do not draw them by hand: change the generator and run it. The screenshots of `docs/img/` show the app with invented data, never the maintainer's.

## Next

[New feature](new-feature.md) · [Build and offline use](../architecture/build-and-pwa.md)

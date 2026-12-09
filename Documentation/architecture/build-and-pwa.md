# Build and offline use

[Documentation](../index.md) › [Architecture](index.md)

How the small files become one page, the three outputs, the service worker and the « new version » banner. Code: [`build.py`](../reference/tools/index.md) and `tools/buildlib/` (the build), [`src/html/`](../reference/html/index.md) (the templates).

## The build

`python3 build.py` reads `src/` and writes `dist/` (environment: `OUTDIR` for the output folder, `FEUTRES_SRC` for the sources). The modules are in `tools/buildlib/`:

| Folder | Role |
|---|---|
| `sources/` | reads the JavaScript, the CSS, the catalogue and the English dictionary (`js.py`, `css.py`, `data.py`); `parts.py` loads them once |
| `page/` | assembles the page: templates (`render.py`), head tags (`head.py`), manifest (`manifest.py`), markers (`markers.py`), build number (`stamp.py`), service worker (`sw.py`), the three variants (`assemble.py`) |
| `outputs/` | writes the three outputs: `artifact.py`, `standalone.py`, `public.py` |
| `tree.py` | reads a folder through its `index.json` files: **the order of the `order` lists is the order of the build** |

What happens to the sources:

- **JavaScript**: files in `index.json` order; licence lines, JSDoc blocks, whole-line comments and blank lines are removed (`//#…` markers stay), `trim.py` removes the one-line block comments that follow code (`/*…*/` build markers stay), then `compact.py` removes the indentation and trailing spaces of the lines of code (lines are never joined, strings, templates, regular expressions and comments are left alone); the English dictionary replaces `/*EN*/{}/*END*/`; the whole is wrapped in one function (an IIFE).
- **CSS**: files in `index.json` order, comments removed, as well as the line ends and indentation after `{`, `}`, `;` and `,`.
- **Catalogue**: the product folders become one JSON text embedded in the page.
- **Templates** (`src/html/*.html`, `sw.js`, `lisez-moi.txt`): `{{name}}` placeholders filled by `render()`.

## Three outputs from one source

| Output | For | Differences |
|---|---|---|
| `dist/artifact/index.html` | a private Claude artifact | `//#STANDALONE … //#END` blocks removed; data synced in the Claude document |
| `dist/standalone/` + `feutres-conjointe.zip` | a private copy for someone without an account | standalone code kept, `STANDALONE` true, the seed data in place |
| `dist/public/` | the public site (Cloudflare Workers) | standalone code kept, `SEED` is `null` (an empty notebook), link-preview tags, screenshots, `.nojekyll`; the English dictionary and the English guide (`ui/help/text-en*.js`) are the file `en.js`, loaded by a tag of the head only when the language is English (`loadEnglish()` when you switch to English), not cached ahead by the service worker so that French readers never download it: an English page asks the worker to keep it (`keepEnglish()`), and the next version's worker takes it again on that device; the French guide (`ui/help/text-fr*.js`) is the file `guide-fr.js`, loaded when the guide opens (`helpLoadFR()`) and cached by the worker at install for everyone (`files` of `sw_js`), so the guide works offline |

The artifact and standalone outputs exist only next to the private `seed_stock.json`, which is never published (see [privacy and release](../guidelines/privacy-and-release.md)). Build-time slots are plain markers in the code: `/*STANDALONE*/false` (becomes `true`), `/*SEED*/null` (becomes the seed or stays `null`), `/*EN*/{}/*END*/`. A build asserts that each slot exists exactly once, and that the public page contains no seed and none of the forbidden wording.

Code that must exist only in the pages that run by themselves (service worker, back button, update banner) sits between `//#STANDALONE` and `//#END`.

## Offline use and updates

- `boot/sw.js` registers `sw.js` in the web and installed builds. The worker (`src/html/sw.js`) caches the page, the manifest, the icons and, on the public site, `guide-fr.js`; it answers **network first** (the latest version when online) and falls back to the cache, whatever the query of the address (`en.js?v=…`, `?go=cart`). The files of `KEEP` (the public site: `en.js`) are cached only when a page asks for them by a message, and carried over by the next version on that device.
- `page/stamp.py` gives each installable page a **build number**: the first eight characters of the hash of the page, written in `<meta name="build">`. `page/sw.py` gives the worker the same number: its cache is named `feutres-<build>` (older `feutres-…` caches are deleted, never those of another application on the same address) and, when it takes over, it posts `{ build }` to every open page.
- **Banner** (`ui/update/`): `listenForUpdate()` compares the posted build with the page's own. If they differ, the page is old: `showUpdate()` shows « Nouvelle version disponible » with « Recharger » (reload) and « Plus tard » — once per visit. `recheckOnReturn()` asks the worker to look for a new version whenever the app comes back to the screen, because an installed app can stay open for days.
- Two builds of the same sources give the same bytes (a test checks it), so the number only changes when the page does.

## Hosting

`wrangler.jsonc` describes a Cloudflare Worker that holds static files only, served at <https://mes-feutres.lecyberbreton.workers.dev/>: `npx wrangler deploy` runs `python3 build.py`, then sends `dist/public/`. The code is pushed to GitHub first, then deployed, by the link between the repository and the Worker or by hand (see [privacy and release](../guidelines/privacy-and-release.md)). The host redirects `/index.html` to `/`, and a redirected answer cannot serve a navigation: the worker therefore keeps the page under `./` only.

## Installable app

`page/manifest.py` writes the manifest: name, icons (180, 192, 512 and a maskable 512, drawn by `tools/artwork/`), colours, shortcuts (`?go=` opens a screen, handled by `boot/deeplink.js`) and, for the public site, screenshots from `docs/img/fr/`.

The app itself offers the installation (`js/ui/install/`, public and standalone pages only): on a phone, in the browser, a card on the home screen opens the sheet « install » with the steps of that device. Where the browser sends `beforeinstallprompt`, one button replaces the steps. The card goes away once refused or installed (`localStorage` key `feutres-install`); the menu keeps the sheet while the app is not opened from its icon.

## Next

[Guidelines](../guidelines/index.md) · [Reference of `tools/`](../reference/tools/index.md)

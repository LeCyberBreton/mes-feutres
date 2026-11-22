# Overview

[Documentation](../index.md) › [Architecture](index.md)

What the application is made of and how a tap on the screen becomes a new screen.

## One page, built from small files

The source is made of hundreds of small files; the person receives **one HTML page** that holds the style sheet, the catalogue of markers, the English dictionary and one script. `python3 build.py` joins the files in the order given by the `index.json` of each folder (see [build and offline use](build-and-pwa.md)).

There is **no module system**: all the JavaScript shares one scope, so a top-level name defined in one file can be used in every other file. Two consequences:

- every top-level name is **unique** in the whole application (a test checks it);
- top-level *statements* run in file order, so anything used while loading (a `const`, a registry such as `ACT`) must come earlier in the order than its first use. Functions are only called after loading, so they can call each other in any order.

## The layers of the JavaScript

The build order of `src/js/index.json` is also the order of the layers, from the most general to the most specific.

| Folder | Role |
|---|---|
| `types/` | JSDoc shapes of the data (no code) |
| `i18n/`, `util/`, `icons/` | the translation function `T()`, small generic helpers, line icons |
| `color/` | colour maths: conversions, CIEDE2000 distance, names, families, sorting |
| `detect/` | the photo reader, working on arrays of pixels |
| `data/` | the state `S`, patches, saving, backup and merge |
| `model/` | the collection as the screens see it: products, sets, markers, shopping list |
| `exporters/` | the CSV table, the PDF colour chart, the hand-off of a file |
| `ui/` | sheets, home screen, click and input handlers, global listeners |
| `projects/`, `tour/` | two features built on `ui/`: photo projects and the guided tour |
| `boot/` | service worker, deep links, `boot()` called last |

`color/`, `detect/` and `model/` never touch the page or the storage: they are the easy part to test. The model does not write the state either; it asks `change()` to.

## From a tap to a new screen

```text
tap ─▶ onDocClick ─▶ ACT[data-act](element, layer, event)
                          │ change(patch)  or  changeU(patch, message)
                          ▼
                 S patched · patch queued · renderAll()
                          │                     │
                          ▼                     ▼
                 flush() saves          buildModel() → M
                 (this device or        renderHome(), then KINDS[kind].update(L)
                  the Claude document)  for every open sheet; setR() rewrites
                                        only the regions whose HTML changed
```

1. Every control carries `data-act="name"` (or `data-in="name"` for a field). One listener per event type on `document` finds it and calls `ACT[name]` or `IN[name]` — see [screens](screens.md).
2. A handler never edits the page: it calls `change(patch)`, the only way to modify the state — see [state and storage](state-and-storage.md).
3. `renderAll()` rebuilds the model `M` from the catalogue and the state; then every screen redraws itself from `M` and `S`.

## Start-up

`boot()` in `boot/start.js` runs last: it applies the theme, draws the home screen, then chooses the storage: `startLocal()` (web and installed builds: `localStorage`) or `startDb()` (Claude artifact: a shared document). `boot/sw.js` registers the service worker and `boot/deeplink.js` opens the page asked for by `?go=` (the shortcuts of the installed app).

## Three outputs from one source

The same files build the Claude artifact, a standalone page (private zip) and the public site. They differ by one flag (`STANDALONE`), by the optional seed data (`SEED`) and by `//#STANDALONE … //#END` blocks, which exist only in the pages that run by themselves. See [build and offline use](build-and-pwa.md) and [privacy and release](../guidelines/privacy-and-release.md).

## Where to go next

[State and storage](state-and-storage.md) · [Screens](screens.md) · [Reference of `js/`](../reference/js/index.md)

# js / ui / photo

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [photo](index.md)

### `load.js`

The loaded photo and the zoom levels; loading an image file into a canvas.

- **`PH`** — The photo being sampled in the colour editor: canvas, context, zoom and reticle position (kept while the app is open).
- **`ZOOMS`** — Zoom levels of the photo.
- **`phLoad(file, done)`** — Loads an image file into a canvas (largest side 2000 px).
  - `file` `File` — the image
  - `done` `Function` — called with true, or false when unreadable

### `sample.js`

Reading the colour under the reticle and drawing the magnifier.

- **`phSample()`** → `string` — Median colour of a small window around the reticle (robust against text and edges).
- **`phLens(root)`** — Draws the magnifier around the reticle.
  - `root` `ParentNode` — element that contains the region

### `render.js`

The photo panel: empty state, scroll area with reticle and zoom bar.

- **`phHTML()`** → `string` — Markup of the photo panel: the empty state, or the scroll area with its zoom bar and hint.
- **`phRetPlace()`** — Puts the reticle where PH.x / PH.y say (one live rule: only one photo is in memory).
- **`phRender(L, keepCenter)`** — Redraws the photo panel, optionally keeping the centre of the view.
  - `L` `Layer` — the sheet (layer) the function works on
  - `keepCenter` `boolean` — keep what is in the middle of the view


[← index.md](index.md)

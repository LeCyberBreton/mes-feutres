# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-run.js` (continued)

- **`paRunMain(L, items, tok)`** — Runs the stages on the main thread, one task at a time (the fallback when no Worker can be used).
  - `L` `Layer` — the sheet
  - `items` `Array` — the markers
  - `tok` `number` — the token of the run
- **`paRun(L)`** — Runs the calculation: in a Worker when the browser allows it (the screen stays smooth and it can be stopped at once), otherwise on the main thread.
  - `L` `Layer` — the sheet

### `page-a4-cart.js`

« Page A4 à colorier » : the épuisé markers of the page and the shopping list.

- **`paMissing(p)`** → `Marker[]` — The markers of the page that are épuisé and not yet on the shopping list.
  - `p` `Object` — the props of the sheet
- **`paCartHTML(p)`** → `string` — The button that puts the missing markers on the shopping list; nothing when none is missing.
  - `p` `Object` — the props of the sheet
- **`paCart(L)`** — Puts the épuisé markers of the page on the shopping list, in one change that can be undone.
  - `L` `Layer` — the sheet

### `page-a4-keep.js`

« Page A4 à colorier » : the blank page of a project (SVG and PDF), kept on this device. The notebook (S) stays small and is shared by backups and devices; the page is too large for it, so it lives in IndexedDB, under the id of its project. Everything resolves (never rejects): without IndexedDB the project simply has no page to show.

- **`PA_KEEP`** — Where the pages are kept.
- **`paKeepDb`** — The database once opened (a promise of it, or of null when IndexedDB is not available).
- **`paKeepOpen()`** → `Promise<?IDBDatabase>` — Opens the database of the pages, once.
- **`paKeepRun(mode, fn)`** → `Promise<*>` — Runs one request on the store of the pages.
  - `mode` `string` — "readonly" or "readwrite"
  - `fn` `function(IDBObjectStore): IDBRequest` — the request
- **`paKeepPut(id, page)`** → `Promise<boolean>` — Keeps the page of a project.
  - `id` `string` — project id
  - `page` `{svg: string, pdf: Uint8Array}` — the blank page
- **`paKeepGet(id)`** → `Promise<?{svg: string, pdf: Uint8Array}>` — The page kept for a project.
  - `id` `string` — project id
- **`paKeepPrune()`** → `Promise<void>` — Forgets the pages of projects that are gone (deleted, or never saved), so the device does not fill up.

### `page-a4-proj.js`

« Page A4 à colorier » : the project made from a page (its thumbnail is the blank page, its colours are the numbered palette of the page) and what the project sheet shows of it.

- **`paPageThumb(L)`** → `string` — The thumbnail of the project: the blank page as shown in the sheet, on white; the thumbnail of the photo when the page cannot be drawn on a canvas.
  - `L` `Layer` — the sheet « pa »
- **`paProject(L)`** — Creates a project from the page: the markers it uses with their numbers, in the kind of the page; the blank page (SVG and PDF) is kept on this device.
  - `L` `Layer` — the sheet « pa »
- **`paProjView(L, p)`** — Shows the blank page of a page project at the top of its sheet; reads it from the device the first time. L.props.pg: undefined (not read yet), 0 (being read), null (not on this device) or the page with its url.
  - `L` `Layer` — the sheet « proj »
  - `p` `Object` — the project
- **`paProjHTML(p, pg)`** → `string` — The markup of the blank page in the project sheet, with the buttons that save it again.
  - `p` `Object` — the project
  - `pg` `?(Object|number)` — the page kept on the device (see paProjView)
- **`paReadHTML(p, L)`** → `string` — The card « Lecture des couleurs » of a page project: the colours are the numbered palette of the page, not a reading of the photo.
  - `p` `Object` — the project
  - `L` `Layer` — the sheet « proj » (L.props.rdOpen: the palette is shown)
- **`ACT.pjpdf(t, L)`** — Saves again the PDF of the page of the open project.
- **`ACT.pjsvg(t, L)`** — Saves again the SVG of the page of the open project.

### `page-a4-actions.js`

« Page A4 à colorier » : the handlers of the sheet and of the entry buttons.

- **`ACT.pa()`** — Opens the sheet « Page A4 à colorier » (needs markers of a known colour).
- **`ACT.pakind(t, L)`** — Chooses the kind of markers.
- **`ACT.paori(t, L)`** — Chooses the orientation of the page.
- **`ACT.papre(t, L)`** — Chooses the fineness of the drawing.
- **`ACT.pawarp(t, L)`** — Opens the straightening of the photo (four corners to drag).
- **`ACT.pawauto(t, L)`** — Proposes the corners of the picture found on its background.
- **`ACT.pawfull(t, L)`** — Takes the whole photo (corners at the corners).
- **`ACT.pawok(t, L)`** — Straightens the photo with the chosen corners.
- **`ACT.pawback(t, L)`** — Back to the settings without straightening.
- **`ACT.pacol(t, L)`** — Chooses the number of colours.
- **`ACT.pacell(t, L)`** — Chooses the cell size of the mystery cut (0 = no cut).
- **`ACT.pastock(t, L)`** — Switches « only the markers I have in stock ».
- **`ACT.pastart(t, L)`** — Starts the calculation.
- **`ACT.pacancel(t, L)`** — Cancels the calculation.
- **`ACT.paagain(t, L)`** — Back to the settings, keeping the photo.
- **`ACT.papdf(t, L)`** — Saves the page as a PDF.
- **`ACT.pacart(t, L)`** — Puts the markers of the page that are épuisé on the shopping list.
- **`ACT.pasvg(t, L)`** — Saves the page as an SVG.
- **`ACT.paproj(t, L)`** — Creates a project from the page.
- **`IN.pafile(el)`** — A photo chosen for the page.


[← detail-4.md](detail-4.md)

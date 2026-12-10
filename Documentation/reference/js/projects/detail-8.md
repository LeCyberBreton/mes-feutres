# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-run.js` (continued)

- **`paLoad(file, L)`** — Loads a photo for the page: decodes it, keeps a small thumbnail and warns when it is small.
  - `L` `Layer` — the sheet
  - `file` `File` — the image
- **`paResN`** — Counter of the results computed (see paDone).
- **`paDone(L, tok, res)`** — Shows the result of a calculation (from the Worker or from the main thread), unless it was cancelled.
  - `L` `Layer` — the sheet
  - `tok` `number` — the token of the run
  - `res` `Object` — svg, stats, palette, sol (from the Worker) and either pdf (bytes) or draw
- **`paRunMain(L, items, tok)`** — Runs the stages on the main thread, one task at a time (the fallback when no Worker can be used).
  - `L` `Layer` — the sheet
  - `items` `Array` — the markers
  - `tok` `number` — the token of the run
- **`paRun(L)`** — Runs the calculation: in a Worker when the browser allows it (the screen stays smooth and it can be stopped at once), otherwise on the main thread.
  - `L` `Layer` — the sheet

### `page-a4-awake.js`

« Ma photo mystère » : the screen stays on during the calculation, and a calculation that a phone stopped while asleep starts again when the screen comes back.

- **`PA_STALL`** — How long (ms, at least) a calculation may stay silent after the screen comes back before it starts again.
- **`paAwake(L, on)`** — Keeps the screen on while the page is calculated, or lets it sleep again; nothing when the browser cannot.
  - `L` `Layer` — the sheet
  - `on` `boolean` — true while the calculation runs
- **`paBeat(L)`** — Notes that the calculation is alive (a message of the Worker or a stage on the main thread) and the longest silence seen, which sets how long to wait after a sleep.
  - `L` `Layer` — the sheet
- **`paWake(L)`** — The screen came back during a calculation: the screen is kept on again, and when the calculation says nothing for a while (the phone stopped it in its sleep), it starts again from the beginning.
  - `L` `Layer` — the sheet

### `page-a4-keep.js`

« Ma photo mystère » : the blank page of a project (SVG and PDF), kept on this device. The notebook (S) stays small and is shared by backups and devices; the page is too large for it, so it lives in IndexedDB, under the id of its project. Everything resolves (never rejects): without IndexedDB the project simply has no page to show.

- **`PA_KEEP`** — Where the pages are kept.
- **`paKeepDb`** — The database once opened (a promise of it, or of null when IndexedDB is not available).
- **`paKeepOpen()`** → `Promise<?IDBDatabase>` — Opens the database of the pages, once.
- **`paKeepRun(mode, fn)`** → `Promise<*>` — Runs one request on the store of the pages.
  - `mode` `string` — "readonly" or "readwrite"
  - `fn` `function(IDBObjectStore): IDBRequest` — the request
- **`paKeepPut(id, page)`** → `Promise<boolean>` — Keeps the page of a project.
  - `id` `string` — project id
  - `page` `{svg: string, pdf: Uint8Array, sol?: string, leg?: string}` — the blank page, its solution and its legend page (SVG)
- **`paKeepGet(id)`** → `Promise<?{svg: string, pdf: Uint8Array, sol: string}>` — The page kept for a project.
  - `id` `string` — project id
- **`paKeepPrune()`** → `Promise<void>` — Forgets the pages of projects that are gone (deleted, or never saved), so the device does not fill up.

### `page-a4-proj.js`

« Ma photo mystère » : the project made from a page (its thumbnail is the blank page, its colours are the numbered palette of the page) and what the project sheet shows of it.

- **`paPageThumb(L)`** → `string` — The thumbnail of the project: the blank page as shown in the sheet, on white; the thumbnail of the photo when the page cannot be drawn on a canvas.
  - `L` `Layer` — the sheet « pa »
- **`paProject(L)`** → `string` — Creates a project from the page: the markers it uses with their numbers, in the kind of the page; the blank page (SVG and PDF) is kept on this device.
  - `L` `Layer` — the sheet « pa » (its props get kept: the promise of the page kept on the device)
- **`paProjView(L, p)`** — Shows the blank page of a page project at the top of its sheet; reads it from the device the first time. L.props.pg: undefined (not read yet), 0 (being read), null (not on this device) or the page with its url.
  - `L` `Layer` — the sheet « proj »
  - `p` `Object` — the project
- **`paReadHTML(p, L)`** → `string` — The card « Lecture des couleurs » of a page project: the colours are the numbered palette of the page, not a reading of the photo.
  - `p` `Object` — the project
  - `L` `Layer` — the sheet « proj » (L.props.rdOpen: the palette is shown)

### `page-a4-proj-html.js`

The page of a page project: the page to colour (touched, it opens up close), in the tone chosen, and one row of short buttons: PDF, SVG, legend (second page) and solution.

- **`paPjBtn(act, icon, label, name)`** → `string` — One short button with its icon; the full name is read aloud.
  - `act` `string` — action
  - `icon` `string` — icon name
  - `label` `string` — text shown
  - `name` `string` — full name, read aloud
- **`paProjHTML(p, pg)`** → `string` — The markup of the blank page in the project sheet, with the buttons that save it again.
  - `p` `Object` — the project
  - `pg` `?(Object|number)` — the page kept on the device (see paProjView)
- **`ACT.pjpdf(t, L)`** — Saves again the PDF of the page of the open project.
- **`ACT.pjsvg(t, L)`** — Saves again the SVG of the page of the open project.
- **`ACT.pjleg(t, L)`** — Saves the legend page (pages of more than 30 colours) of the open project as an SVG.
- **`ACT.pjsol(t, L)`** — Opens the solution of the page of the open project, behind its two checks.

### `page-a4-proj-tone.js`

The tone of the lines of a page project, changed after it was saved: the project keeps the tone (`ik`), and the page kept on the device (SVG, PDF, solution) and the thumbnail follow it, also after « Annuler ». Pages made before 2.35 keep their black lines.

- **`paProjToneHTML(p, pg)`** → `string` — The tone swatches above the page of a project ("" while the page is read or when it is elsewhere), or the line that says why the tone cannot change.
  - `p` `Object` — the project
  - `pg` `?(Object|number)` — the page kept on the device
- **`paProjToneSync(L, p)`** — Brings the page kept on the device to the look of its project (tone, numbers of the white zones): SVG, PDF and solution rewritten (same PDF length), kept again; the thumbnail is made again once the page is shown (pg.thumb).
  - `L` `Layer` — the sheet « proj »
  - `p` `Object` — the project
- **`paProjThumb(L, p)`** — Makes the thumbnail of the project again from the page shown, once it is drawn (after a change of tone).
  - `L` `Layer` — the sheet « proj »
  - `p` `Object` — the project

[← detail-7.md](detail-7.md) · [detail-9.md →](detail-9.md)

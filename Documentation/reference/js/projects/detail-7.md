# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-awake.js` (continued)

- **`paAwake(L, on)`** — Keeps the screen on while the page is calculated, or lets it sleep again; nothing when the browser cannot.
  - `L` `Layer` — the sheet
  - `on` `boolean` — true while the calculation runs
- **`paBeat(L)`** — Notes that the calculation is alive (a message of the Worker or a stage on the main thread) and the longest silence seen, which sets how long to wait after a sleep.
  - `L` `Layer` — the sheet
- **`paWake(L)`** — The screen came back during a calculation: the screen is kept on again, and when the calculation says nothing for a while (the phone stopped it in its sleep), it starts again from the beginning.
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
  - `page` `{svg: string, pdf: Uint8Array, sol?: string}` — the blank page and its solution (SVG)
- **`paKeepGet(id)`** → `Promise<?{svg: string, pdf: Uint8Array, sol: string}>` — The page kept for a project.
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
- **`ACT.pjsol(t, L)`** — Opens the solution of the page of the open project, behind its two checks.

### `page-a4-sol.js`

« Page A4 à colorier » : the solution (the page as it looks once coloured) and the two playful checks before it is shown: « are you sure? », then a small sum.

- **`paSolSvg(svg, sol)`** → `string` — The solution page as SVG: the page, the coloured picture under its outlines, and no numbers.
  - `svg` `string` — the blank page
  - `sol` `{w: number, h: number, x: number, y: number, mmw: number, mmh: number, rgba: Uint8ClampedArray}` — from mysSolution
- **`paSolMark(svg, img)`** → `string` — Puts the picture just after the white background of the page and takes the numbers away (they are the only <use> elements of the page).
  - `svg` `string` — the blank page
  - `img` `string` — the <image> element
- **`paSolBare(svg)`** → `string` — The solution without what serves the colouring: the frame, the outlines and the zone numbers (the group of black lines), and the numbers and notes of the legend (its bold texts). The picture, the swatches and the marker names stay.
  - `svg` `string` — the solution page (from paSolSvg)
- **`paSolQuiz(rnd)`** → `{a: number, b: number}` — A new small sum: two numbers from 2 to 9.
  - `rnd` `function(): number` — random numbers in [0, 1)
- **`paSolRight(q, text)`** → `boolean` — Whether the answer typed is the sum (spaces allowed).
  - `q` `{a: number, b: number}` — the sum
  - `text` `string` — what was typed
- **`paSolOpen(svg, name)`** — Opens the gate of the solution: nothing is shown before the two checks.
  - `svg` `string` — the solution page
  - `name` `string` — its name, for the file
- **`paSolOf(p)`** → `string` — The solution of the page of the sheet « pa », made the first time it is asked for.
  - `p` `Object` — the props of the sheet (res, solSvg)

### `page-a4-sol-kind.js`

Layer kind « pasol »: the solution of a page, behind two checks (« sure? », then a sum).

- **`paSolHTML(p)`** → `string` — What the sheet shows at each step: ask, sum, show.
  - `p` `Object` — props: step, q (the sum), miss (wrong answers), url (the solution, once shown)
- **`paSolShown(p)`** → `string` — The solution as shown: whole, or bare when the outlines and the numbers are hidden.
  - `p` `Object` — props: svg, bare
- **`paSolUrl(p)`** — Points the sheet at the solution as shown (a new address, the old one freed).
  - `p` `Object` — props: svg, bare, url

[← detail-6.md](detail-6.md) · [detail-8.md →](detail-8.md)

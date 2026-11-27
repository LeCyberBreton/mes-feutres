# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-keep.js` (continued)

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
- **`ACT.pasolyes(t, L)`** — First check passed: on to the sum.
- **`ACT.pasolok(t, L)`** — Second check: the right sum shows the solution, a wrong one asks another sum.
- **`ACT.pasolbare(t, L)`** — Hides or shows the outlines and the numbers of the solution.
- **`ACT.pasolsave(t, L)`** — Saves the solution as shown (with or without its outlines and numbers) as an SVG file.
- **`ACT.pasolbig(t, L)`** — Opens the solution as large as the screen allows.

### `page-a4-actions.js`

« Page A4 à colorier » : the handlers of the sheet and of the entry buttons.

- **`ACT.pa()`** — Opens the sheet « Page A4 à colorier » (needs markers of a known colour).
- **`ACT.paori(t, L)`** — Chooses the orientation of the page.
- **`ACT.papre(t, L)`** — Chooses the fineness of the drawing.
- **`ACT.pawarp(t, L)`** — Opens the straightening of the photo (four corners to drag).
- **`ACT.pawauto(t, L)`** — Proposes the corners of the picture found on its background.
- **`ACT.pawfull(t, L)`** — Takes the whole photo (corners at the corners; in an A4 mode, the largest zone of the photo).
- **`ACT.pawmode(t, L)`** — Chooses the zone of the straightening: free corners, A4 portrait or A4 landscape (proportions locked).
- **`ACT.pawok(t, L)`** — Straightens the photo with the chosen corners.
- **`ACT.pawback(t, L)`** — Back to the settings without straightening.
- **`ACT.pacol(t, L)`** — Chooses the number of colours.
- **`ACT.pacell(t, L)`** — Chooses the cell size of the mystery cut (0 = no cut).
- **`ACT.pastock(t, L)`** — Switches « only the markers I have in stock ».
- **`ACT.pastart(t, L)`** — Starts the calculation.
- **`ACT.pacancel(t, L)`** — Cancels the calculation.

[← detail-6.md](detail-6.md) · [detail-8.md →](detail-8.md)

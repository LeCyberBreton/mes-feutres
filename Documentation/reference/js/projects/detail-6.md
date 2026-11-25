# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-sol.js` (continued)

- **`paSolSvg(svg, sol)`** → `string` — The solution page as SVG: the page, the coloured picture under its outlines, and no numbers.
  - `svg` `string` — the blank page
  - `sol` `{w: number, h: number, x: number, y: number, mmw: number, mmh: number, rgba: Uint8ClampedArray}` — from mysSolution
- **`paSolMark(svg, img)`** → `string` — Puts the picture just after the white background of the page and takes the numbers away (they are the only <use> elements of the page).
  - `svg` `string` — the blank page
  - `img` `string` — the <image> element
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
- **`ACT.pasolyes(t, L)`** — First check passed: on to the sum.
- **`ACT.pasolok(t, L)`** — Second check: the right sum shows the solution, a wrong one asks another sum.
- **`ACT.pasolsave(t, L)`** — Saves the solution as an SVG file.
- **`ACT.pasolbig(t, L)`** — Opens the solution as large as the screen allows.

### `page-a4-actions.js`

« Page A4 à colorier » : the handlers of the sheet and of the entry buttons.

- **`ACT.pa()`** — Opens the sheet « Page A4 à colorier » (needs markers of a known colour).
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
- **`ACT.pasol(t, L)`** — Opens the solution of the page, behind its two checks.
- **`ACT.paproj(t, L)`** — Creates a project from the page.
- **`IN.pafile(el)`** — A photo chosen for the page.


[← detail-5.md](detail-5.md)

# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-run.js` (continued)

- **`paRunMain(L, items, tok)`** — Runs the stages on the main thread, one task at a time (the fallback when no Worker can be used).
  - `L` `Layer` — the sheet
  - `items` `Array` — the markers
  - `tok` `number` — the token of the run
- **`paRun(L)`** — Runs the calculation: in a Worker when the browser allows it (the screen stays smooth and it can be stopped at once), otherwise on the main thread.
  - `L` `Layer` — the sheet
- **`paProject(L)`** — Creates a project from the page: the markers it uses, in the kind of the page.
  - `L` `Layer` — the sheet

### `page-a4-cart.js`

« Page A4 à colorier » : the épuisé markers of the page and the shopping list.

- **`paMissing(p)`** → `Marker[]` — The markers of the page that are épuisé and not yet on the shopping list.
  - `p` `Object` — the props of the sheet
- **`paCartHTML(p)`** → `string` — The button that puts the missing markers on the shopping list; nothing when none is missing.
  - `p` `Object` — the props of the sheet
- **`paCart(L)`** — Puts the épuisé markers of the page on the shopping list, in one change that can be undone.
  - `L` `Layer` — the sheet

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

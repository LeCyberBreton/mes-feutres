# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-actions.js` (continued)

- **`ACT.paagain(t, L)`** — Back to the settings, keeping the photo.
- **`ACT.papdf(t, L)`** — Saves the page as a PDF.
- **`ACT.pacart(t, L)`** — Puts the markers of the page that are épuisé on the shopping list.
- **`ACT.pasvg(t, L)`** — Saves the page as an SVG.
- **`ACT.pasvgleg(t, L)`** — Saves the legend page as an SVG (pages of more than 30 colours).
- **`ACT.pasol(t, L)`** — Opens the solution of the page, behind its two checks.
- **`ACT.paproj(t, L)`** — Creates a project from the page.
- **`IN.pafile(el)`** — A photo chosen for the page.

### `new.js`

The button of the Projets page: a picture is chosen first, then what to make of it (find the markers of a printed colour chart, or a numbered A4 page to colour).

- **`pjnChoice(act, icon, title, text)`** → `string` — One choice of the sheet: icon, title, what it does.
  - `act` `string` — the action
  - `icon` `string` — name of the icon
  - `title` `string` — the choice
  - `text` `string` — what it does
- **`ACT.pjnfind(t, L)`** — The picture is a printed colour chart: its markers are looked for (a new project).
- **`ACT.pjnpa(t, L)`** — The picture becomes an A4 page to colour: the sheet opens with the picture already given.


[← detail-7.md](detail-7.md)

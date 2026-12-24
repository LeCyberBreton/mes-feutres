# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-actions.js` (continued)

- **`ACT.pa()`** — Opens the sheet « Ma photo mystère » (needs markers of a known colour).
- **`ACT.paori(t, L)`** — Chooses the orientation of the page.
- **`ACT.papre(t, L)`** — Chooses the fineness of the drawing; « Visages » starts from 99 colours, the others get back the number they had.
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
- **`ACT.paagain(t, L)`** — Back to the settings, keeping the photo, and the result aside (see page-a4-prev.js).
- **`ACT.pasol(t, L)`** — Opens the solution of the page, behind its two checks.
- **`IN.pafile(el)`** — A photo chosen for the page.

### `page-a4-leave.js`

« Ma photo mystère » : the question put before a page that is not yet a project is closed.

- **`paAskLeave(L)`** → `boolean` — Asks what to do when the sheet is closed on a page that is not yet a project (shown, or kept aside while the settings are changed: « Enregistrer » then saves that one).
  - `L` `Layer` — the sheet « pa »
- **`ACT.pakeep(t, L)`** — Creates the project, then closes the question and the page.
- **`ACT.padrop(t, L)`** — Closes the question and the page, which is lost.

### `new.js`

The button of the Projets page: a picture is chosen first, then what to make of it (find the markers of a printed colour chart, or a numbered A4 page to colour).

- **`pjnChoice(act, icon, title, text)`** → `string` — One choice of the sheet: icon, title, what it does.
  - `act` `string` — the action
  - `icon` `string` — name of the icon
  - `title` `string` — the choice
  - `text` `string` — what it does
- **`ACT.pjnfind(t, L)`** — The picture is a printed colour chart: its markers are looked for (a new project).
- **`ACT.pjnpa(t, L)`** — The picture becomes an A4 page to colour: the sheet opens with the picture already given.


[← detail-10.md](detail-10.md)

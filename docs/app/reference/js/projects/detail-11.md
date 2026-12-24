# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-sol-kind.js` (continued)

- **`paSolUrl(p)`** — Points the sheet at the solution as shown (a new address, the old one freed).
  - `p` `Object` — props: svg, page, leg, nums, bare, url
- **`ACT.pasolyes(t, L)`** — « Yes »: shows the solution.
- **`ACT.pasolbare(t, L)`** — Hides or shows the outlines and the numbers of the solution.
- **`ACT.pasolnum(t, L)`** — Shows or hides the numbers of the zones over the colours (the outlines come back with them).
- **`ACT.pasolsave(t, L)`** — Saves the solution as shown (with its numbers, or without its outlines) as an SVG file.
- **`ACT.pasolbig(t, L)`** — Opens the solution up close (×2, ×4), to read the smallest numbers.

### `page-a4-actions.js`

« Ma photo mystère » : the handlers of the sheet and of the entry buttons.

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

### `page-a4-halt.js`

« Ma photo mystère » : the question put before a calculation is stopped by closing its sheet or the app.

- **`paAskHalt(L)`** → `boolean` — Asks before the sheet is closed during a calculation, which goes on behind the question.
  - `L` `Layer` — the sheet « pa »
- **`paHaltOver(L)`** — Takes the question away once the calculation it is about has ended.
  - `L` `Layer` — the sheet « pa »
- **`ACT.pahalt(t, L)`** — Stops the calculation and closes the sheet (which may then ask about an earlier page not saved).


[← detail-10.md](detail-10.md)

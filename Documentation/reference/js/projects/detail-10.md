# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-prev.js` (continued)

- **`paSnap(p)`** → `Object` — A result with the settings that made it.
  - `p` `Object` — the props of the sheet
- **`paPutSnap(p, s)`** — Shows a result kept aside (in the tone chosen now) and its settings.
  - `p` `Object` — the props of the sheet
  - `s` `Object` — a result from paSnap
- **`paSnapText(s)`** → `string` — « Normal · 20 couleurs · 152 zones »: what a result kept aside is.
  - `s` `Object` — a result from paSnap
- **`paPrevHTML(p)`** → `string` — On the result: the way to the other result, when there is one.
  - `p` `Object` — the props of the sheet
- **`paPrevBackHTML(p)`** → `string` — In the settings: the way back to the result left with « ← », when there is one.
  - `p` `Object` — the props of the sheet
- **`paRestorePrev(L)`** — Puts the result kept aside back on screen (from the settings), with its settings.
  - `L` `Object` — the layer of the sheet
- **`ACT.paswap(t, L)`** — Shows the other result: the one on screen is kept aside in its place.
- **`ACT.paret(t, L)`** — Back from the settings to the result kept aside.

### `page-a4-zoom.js`

The page to colour seen up close: the whole page, twice or four times as large, moved with a finger, to judge the tone of the lines and read the smallest numbers before printing.

- **`PA_ZOOMS`** — Zoom levels offered: 1 = the whole page in the sheet.
- **`paZoomHTML(p)`** → `string` — Markup of the zoom sheet.
  - `p` `Object` — props: src (picture), name, z (zoom level)
- **`paZoomTo(L, z, fx, fy)`** — Changes the zoom level and keeps the same point of the page in the middle of the box.
  - `L` `Object` — the zoom layer
  - `z` `number` — new level
  - `fx` `number` — point to keep, as a fraction of the width (default: the middle of the view)
  - `fy` `number` — same, of the height
- **`ACT.pazoom(t, L)`** — Opens the page just computed, enlarged.
- **`ACT.pazoomz(t, L)`** — Chooses the zoom level.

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
- **`ACT.paagain(t, L)`** — Back to the settings, keeping the photo, and the result aside (see page-a4-prev.js).
- **`ACT.pasol(t, L)`** — Opens the solution of the page, behind its two checks.
- **`IN.pafile(el)`** — A photo chosen for the page.

### `page-a4-leave.js`

« Page A4 à colorier » : the question put before a page that is not yet a project is closed.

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


[← detail-9.md](detail-9.md)

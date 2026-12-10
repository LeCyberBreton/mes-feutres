# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-prefs.js`

The last settings of the A4 page, kept on this device (outside the data and the backup) and given back at the next page; anything unknown or out of range is left out.

- **`PA_PREF_KEY`** — localStorage key of the last settings of the A4 page.
- **`paPrefGet(raw)`** → `Object` — The settings kept, checked one by one (only the valid ones come back).
  - `raw` `Object` — settings to check (default: the ones kept on this device)
- **`paPrefPut(p)`** — Keeps the settings of the sheet on this device.
  - `p` `Object` — the props of the sheet « pa »
- **`paPrefClear()`** — Forgets the settings kept on this device.

### `page-a4-prev.js`

The previous result of the A4 page, kept in memory while the sheet is open (never saved, the photo neither): « ← » keeps it, the settings can bring it back, and after a new calculation the two can be compared, each with the settings that made it.

- **`PA_SNAP_KEYS`** — What makes a result: the settings it was computed with, and whether its markers were shared out.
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

« Ma photo mystère » : the handlers of the sheet and of the entry buttons.

- **`ACT.pa()`** — Opens the sheet « Ma photo mystère » (needs markers of a known colour).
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

« Ma photo mystère » : the question put before a page that is not yet a project is closed.

- **`paAskLeave(L)`** → `boolean` — Asks what to do when the sheet is closed on a page that is not yet a project (shown, or kept aside while the settings are changed: « Enregistrer » then saves that one).
  - `L` `Layer` — the sheet « pa »
- **`ACT.pakeep(t, L)`** — Creates the project, then closes the question and the page.

[← detail-9.md](detail-9.md) · [detail-11.md →](detail-11.md)

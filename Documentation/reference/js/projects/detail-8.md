# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-tone.js` (continued)

- **`PA_TONES`** — The tones: [key, colour]; « b2 » (medium beige) is the default.
- **`PA_TONE_KEY`** — localStorage key of the last tone chosen (a setting of this device, outside the data and the backup).
- **`PA_TONE_DEF`** — The default tone.
- **`paToneName(k)`** → `string` — The name of a tone, as read aloud and shown in the guide.
  - `k` `string` — tone key
- **`paToneKey(k)`** → `string` — A known tone key, or the default.
  - `k` `string` — tone key (maybe unknown)
- **`paToneHex(k)`** → `string` — The colour of a tone.
  - `k` `string` — tone key
- **`paToneOfHex(hex)`** → `string` — The tone of a colour, "" when the colour is none of the tones (black pages of before 2.35).
  - `hex` `string` — "#rrggbb"
- **`paToneGet()`** → `string` — The tone last chosen on this device.
- **`paToneSet(k)`** — Keeps the tone chosen on this device.
  - `k` `string` — tone key
- **`paToneHTML(cur, act)`** → `string` — The row of tone swatches above a page: beiges, then greys; the chosen one is ringed.
  - `cur` `string` — tone key shown
  - `act` `string` — action of a swatch (« patone » before the project, « pjtone » in the project)
- **`paToneApply(p, k)`** — Puts the result of a calculation in a tone: page SVG, PDF and the solution already made.
  - `p` `Object` — props of the sheet « pa » (res, url, solSvg)
  - `k` `string` — tone key
- **`ACT.patone(t, L)`** — Chooses the tone of the lines of the page just computed (kept for the next pages).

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
- **`ACT.paagain(t, L)`** — Back to the settings, keeping the photo.
- **`ACT.papdf(t, L)`** — Saves the page as a PDF.
- **`ACT.pacart(t, L)`** — Puts the markers of the page that are épuisé on the shopping list.
- **`ACT.pasvg(t, L)`** — Saves the page as an SVG.
- **`ACT.pasvgleg(t, L)`** — Saves the legend page as an SVG (pages of more than 30 colours).
- **`ACT.pasol(t, L)`** — Opens the solution of the page, behind its two checks.
- **`ACT.paproj(t, L)`** — Creates a project from the page.
- **`IN.pafile(el)`** — A photo chosen for the page.

### `page-a4-leave.js`

« Page A4 à colorier » : the question put before a page that is not yet a project is closed.

- **`paAskLeave(L)`** → `boolean` — Asks what to do when the sheet is closed on a page that is not yet a project.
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


[← detail-7.md](detail-7.md)

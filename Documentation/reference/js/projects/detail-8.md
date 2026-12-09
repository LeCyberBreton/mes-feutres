# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-proj-tone.js` (continued)

- **`paProjToneHTML(p, pg)`** → `string` — The tone swatches above the page of a project ("" while the page is read or when it is elsewhere), or the line that says why the tone cannot change.
  - `p` `Object` — the project
  - `pg` `?(Object|number)` — the page kept on the device
- **`paProjToneSync(L, p)`** — Brings the page kept on the device to the tone of its project: SVG, PDF and solution rewritten (same PDF length), kept again; the thumbnail is made again once the page is shown (pg.thumb).
  - `L` `Layer` — the sheet « proj »
  - `p` `Object` — the project
- **`paProjThumb(L, p)`** — Makes the thumbnail of the project again from the page shown, once it is drawn (after a change of tone).
  - `L` `Layer` — the sheet « proj »
  - `p` `Object` — the project
- **`ACT.pjtone(t, L)`** — Chooses the tone of the lines of the page of the open project (can be undone; kept for the next pages).

### `page-a4-sol.js`

« Page A4 à colorier » : the solution (the page as it looks once coloured) and the two playful checks before it is shown: « are you sure? », then a small sum.

- **`paSolSvg(svg, sol)`** → `string` — The solution page as SVG: the page, the coloured picture under its outlines, and no numbers.
  - `svg` `string` — the blank page
  - `sol` `{w: number, h: number, x: number, y: number, mmw: number, mmh: number, rgba: Uint8ClampedArray}` — from mysSolution
- **`paSolMark(svg, img)`** → `string` — Puts the picture just after the white background of the page and takes the numbers away (they are the only <use> elements of the page).
  - `svg` `string` — the blank page
  - `img` `string` — the <image> element
- **`paSolBare(svg)`** → `string` — The solution without what serves the colouring: the frame, the outlines and the zone numbers (the group of lines, whatever their tone), and the numbers and notes of the legend (its bold texts). The picture, the swatches and the marker names stay.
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

### `page-a4-tone.js`

Tone of the lines of an A4 page (frame, outlines and digits): six beiges and greys that show less through the colouring than black, the choice of this device, and the row of swatches.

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

### `page-a4-fab.js`

The floating button of the page just computed (✓ to check the sharing out of the markers, then the floppy disk that saves the project and opens it) and the arrow back to the settings.

- **`paFabHTML(p)`** → `string` — The floating button of the sheet, for its current step ("" when there is none).
  - `p` `Object` — the props of the sheet
- **`paBackHTML(p)`** → `string` — The arrow at the top left of the result: back to the settings, the photo kept.
  - `p` `Object` — the props of the sheet
- **`paSave(L)`** — Saves the page as a project, then closes the sheet and opens the project (once the page is kept on the device, so the project shows it at once). Refused while the page is made again or while the markers wait to be shared out.
  - `L` `Object` — the layer of the sheet
- **`ACT.paproj(t, L)`** — Saves the page as a project and opens it.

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


[← detail-7.md](detail-7.md) · [detail-9.md →](detail-9.md)

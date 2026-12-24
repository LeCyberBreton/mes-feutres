# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-proj-tone.js` (continued)

- **`paProjThumb(L, p)`** — Makes the thumbnail of the project again from the page shown, once it is drawn (after a change of tone).
  - `L` `Layer` — the sheet « proj »
  - `p` `Object` — the project
- **`ACT.pjtone(t, L)`** — Chooses the tone of the lines of the page of the open project (can be undone; kept for the next pages).
- **`ACT.pjwn(t, L)`** — Hides or shows the numbers of the white zones of the page of the open project (can be undone).

### `page-a4-sol.js`

« Ma photo mystère » : the solution (the page as it looks once coloured) and the question asked before it is shown: « are you sure? ».

- **`paSolSvg(svg, sol)`** → `string` — The solution page as SVG: the page, the coloured picture under its outlines, and no numbers.
  - `svg` `string` — the blank page
  - `sol` `{w: number, h: number, x: number, y: number, mmw: number, mmh: number, rgba: Uint8ClampedArray}` — from mysSolution
- **`paSolMark(svg, img)`** → `string` — Puts the picture just after the white background of the page and takes the numbers away (they are the only <use> elements of the page).
  - `svg` `string` — the blank page
  - `img` `string` — the <image> element
- **`paSolBare(svg)`** → `string` — The solution without what serves the colouring: the frame, the outlines and the zone numbers (the group of lines, whatever their tone), and the numbers and notes of the legend (its bold texts). The picture, the swatches and the marker names stay.
  - `svg` `string` — the solution page (from paSolSvg)
- **`paSolOpen(svg, name, page, leg)`** — Opens the gate of the solution: nothing is shown before the person says yes.
  - `svg` `string` — the solution page
  - `name` `string` — its name, for the file
  - `page` `string` — the blank page, where the zone numbers are read
  - `leg` `string` — its legend page, when it has one
- **`paSolOf(p)`** → `string` — The solution of the page of the sheet « pa », made the first time it is asked for.
  - `p` `Object` — the props of the sheet (res, solSvg)

### `page-a4-sol-nums.js`

The zone numbers over the coloured solution: read again from the blank page, so that the pages already kept have them too, each one in black or white, whichever reads better on its colour.

- **`paSolHexes(svg)`** → `Object<string, string>` — The colour of each number of a page, read in its legend.
  - `svg` `string` — the SVG texts that may hold the legend (page, legend page)
- **`paSolDigits(svg)`** → `Array<{n: string, use: string}>` — The numbers drawn on a page: its digits, put together when they follow each other on one line.
  - `svg` `string` — the blank page (from mysSvg); the numbers of the white zones are left out when hidden
- **`paSolNums(sol, svg, leg)`** → `string` — The solution with the number of each zone, black or white according to the colour under it: above a luminance of 0.179 black reads better, below it white does, and the contrast is never under 4.5.
  - `sol` `string` — the solution page (from paSolSvg)
  - `svg` `string` — the blank page it comes from
  - `leg` `string` — its legend page, when the legend is not on the page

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

### `page-a4-white.js`

The switch « hide the numbers of the white zones » above a page, and the choice of this device.

- **`PA_WHITE_KEY`** — localStorage key of the choice (a setting of this device, outside the data and the backup).
- **`paWhiteGet()`** → `boolean` — Whether the numbers of the white zones were hidden the last time.
- **`paWhiteSet(hide)`** — Keeps the choice.
  - `hide` `boolean` — true to hide the numbers
- **`paWhiteHTML(svg, hide, act)`** → `string` — The switch, "" for a page without numbers in white zones. With a black lead noted « zones without number » in the legend, hidden white zones have no number either: a line says so.
  - `svg` `string` — the page shown
  - `hide` `boolean` — true when they are hidden
  - `act` `string` — action of the switch (« pawn » before the project, « pjwn » in the project)
- **`ACT.pawn(t, L)`** — Hides or shows the numbers of the white zones of the page just computed.

### `page-a4-fab.js`

The floating button of the A4 page: in the settings, « Choisir une photo » then « Calculer la page »; on the result, ✓ to check the sharing out of the markers, then the floppy disk that saves the project and opens it; and the arrow back to the settings.

- **`paFabHTML(p)`** → `string` — The floating button of the sheet, for its current step ("" when there is none).
  - `p` `Object` — the props of the sheet
- **`paBackHTML(p)`** → `string` — The arrow at the top left of the result: back to the settings, the photo kept.
  - `p` `Object` — the props of the sheet
- **`paSave(L)`** — Saves the page as a project, then closes the sheet and opens the project (once the page is kept on the device, so the project shows it at once). Refused while the page is made again or while the markers wait to be shared out.
  - `L` `Object` — the layer of the sheet
- **`ACT.paproj(t, L)`** — Saves the page as a project and opens it.

[← detail-8.md](detail-8.md) · [detail-10.md →](detail-10.md)

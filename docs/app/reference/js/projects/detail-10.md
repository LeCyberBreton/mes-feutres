# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `page-a4-fab.js`

The floating button of the A4 page: in the settings, « Choisir une photo » then « Calculer la page »; on the result, ✓ to check the sharing out of the markers, then the floppy disk that saves the project and opens it; and the arrow back to the settings.

- **`paFabHTML(p)`** → `string` — The floating button of the sheet, for its current step ("" when there is none).
  - `p` `Object` — the props of the sheet
- **`paBackHTML(p)`** → `string` — The arrow at the top left of the result: back to the settings, the photo kept.
  - `p` `Object` — the props of the sheet
- **`paSave(L)`** — Saves the page as a project, then closes the sheet and opens the project (once the page is kept on the device, so the project shows it at once). Refused while the page is made again or while the markers wait to be shared out.
  - `L` `Object` — the layer of the sheet
- **`ACT.paproj(t, L)`** — Saves the page as a project and opens it.

### `page-a4-more.js`

« Plus d'options » of the A4 page: ranges and the mode « Par taille », orientation, mystery cut, markers in stock only, and back to the default settings; folded, one line says what they are.

- **`paMoreSum(p)`** → `string` — What the folded options are set to, in a few words.
  - `p` `Object` — the props of the sheet
- **`paMoreHTML(p)`** → `string` — The folded options: a button with the summary, and when it is open, every other setting.
  - `p` `Object` — the props of the sheet (more: open)
- **`ACT.pamore(t, L)`** — Opens or folds « Plus d'options ».
- **`ACT.padefault(t, L)`** — Back to the settings of a first page (and forgets the ones kept on this device).

### `page-a4-prefs.js`

The last settings of the A4 page, kept on this device (outside the data and the backup) and given back at the next page; anything unknown or out of range is left out.

- **`PA_PREF_KEY`** — localStorage key of the last settings of the A4 page.
- **`paPrefGet(raw)`** → `Object` — The settings kept, checked one by one (only the valid ones come back). Those kept before 2.46 (no field duo) with gel or acrylic alone come back with both, once: from then on your choice is kept.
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

Layer kind « pasol »: the solution of a page, behind one question (« sure? »).

- **`paSolSw(act, on, label, small)`** → `string` — One switch of the solution.
  - `act` `string` — its action
  - `on` `boolean` — its state
  - `label` `string` — what it does
  - `small` `string` — the line under it
- **`paSolHTML(p)`** → `string` — What the sheet shows at each step: ask, show.
  - `p` `Object` — props: step, url (the solution, once shown)
- **`paSolShown(p)`** → `string` — The solution as shown: whole, with the numbers of the zones, or bare when the outlines and the numbers are hidden.
  - `p` `Object` — props: svg, page, leg, nums, bare
- **`paSolUrl(p)`** — Points the sheet at the solution as shown (a new address, the old one freed).
  - `p` `Object` — props: svg, page, leg, nums, bare, url
- **`ACT.pasolyes(t, L)`** — « Yes »: shows the solution.
- **`ACT.pasolbare(t, L)`** — Hides or shows the outlines and the numbers of the solution.
- **`ACT.pasolnum(t, L)`** — Shows or hides the numbers of the zones over the colours (the outlines come back with them).
- **`ACT.pasolsave(t, L)`** — Saves the solution as shown (with its numbers, or without its outlines) as an SVG file.
- **`ACT.pasolbig(t, L)`** — Opens the solution up close (×2, ×4), to read the smallest numbers.


[← detail-9.md](detail-9.md) · [detail-11.md →](detail-11.md)

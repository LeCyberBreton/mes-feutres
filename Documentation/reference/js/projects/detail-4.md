# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `inputs.js` (continued)

- **`IN.pjfile(el)`** — A photo chosen to start a project.
- **`IN.pjname(el)`** — Project name field.
- **`IN.pjnotes(el)`** — Project notes field.

### `page-a4-items.js`

« Page A4 à colorier » : the default settings and the markers given to the mystery module.

- **`PA_OPT`** — The settings a new « Page A4 » sheet starts with (the mystery module's own names).
- **`PA_MIN_SIDE`** — A photo whose shortest side is below this many pixels gives a rough page: the person is warned.
- **`PA_MIN_ITEMS`** — The fewest markers the module needs to build a page.
- **`paItems(kind, stock)`** → `Array<{id: string, name: string, hex: string}>` — The markers the page may use: those of one kind that have a known colour, optionally only the ones you still have.
  - `kind` `string` — a value of MKINDS
  - `stock` `boolean` — leave out the markers that are épuisé
- **`paOptions(p)`** → `{preset: string, orient: string, colors: number}` — The options given to the module from the settings of the sheet.
  - `p` `Object` — the props of the sheet
- **`paFileName(ext)`** → `string` — A file name for the page: the language and today's date.
  - `ext` `string` — "pdf" or "svg"

### `page-a4-html.js`

« Page A4 à colorier » : what the sheet shows at each step (settings, calculation, result).

- **`paRow(label, seg)`** → `string` — One line of settings: a label and a switch between choices.
  - `label` `string` — the setting
  - `seg` `string` — the switch (HTML)
- **`paSetHTML(p)`** → `string` — The settings step: kind, orientation, fineness, number of colours, stock, photo, start.
  - `p` `Object` — the props of the sheet
- **`paBusyHTML(p)`** → `string` — The calculation step: a progress bar and a cancel button.
  - `p` `Object` — the props of the sheet
- **`paDoneHTML(p)`** → `string` — The result step: the page, what it contains and the actions.
  - `p` `Object` — the props of the sheet

### `page-a4-kind.js`

Layer kind « pa »: the sheet « Page A4 à colorier » (photo to a numbered colouring page).

- **`paFree(L)`** — Frees what a result holds (the address of the page picture).
  - `L` `Layer` — the sheet

### `page-a4-run.js`

« Page A4 à colorier » : loading the photo and running the calculation.

- **`paLoad(file, L)`** — Loads a photo for the page: decodes it, keeps a small thumbnail and warns when it is small.
  - `L` `Layer` — the sheet
  - `file` `File` — the image
- **`paRun(L)`** — Runs the nine stages of the module on the chosen photo, one task at a time; a new token or a cancel stops it at the next stage.
  - `L` `Layer` — the sheet
- **`paProject(L)`** — Creates a project from the page: the markers it uses, in the kind of the page.
  - `L` `Layer` — the sheet

### `page-a4-actions.js`

« Page A4 à colorier » : the handlers of the sheet and of the entry buttons.

- **`ACT.pa()`** — Opens the sheet « Page A4 à colorier » (needs markers of a known colour).
- **`ACT.pakind(t, L)`** — Chooses the kind of markers.
- **`ACT.paori(t, L)`** — Chooses the orientation of the page.
- **`ACT.papre(t, L)`** — Chooses the fineness of the drawing.
- **`ACT.pacol(t, L)`** — Chooses the number of colours.
- **`ACT.pastock(t, L)`** — Switches « only the markers I have in stock ».
- **`ACT.pastart(t, L)`** — Starts the calculation.
- **`ACT.pacancel(t, L)`** — Cancels the calculation.
- **`ACT.paagain(t, L)`** — Back to the settings, keeping the photo.
- **`ACT.papdf(t, L)`** — Saves the page as a PDF.
- **`ACT.pasvg(t, L)`** — Saves the page as an SVG.
- **`ACT.paproj(t, L)`** — Creates a project from the page.
- **`IN.pafile(el)`** — A photo chosen for the page.


[← detail-3.md](detail-3.md)

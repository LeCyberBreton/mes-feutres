# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `home.js`

The call to action and the strip of projects on the home screen.

- **`projHomeHTML()`** → `string` — The call to action, then the strip of projects, on the home screen.

### `load.js`

Reading a photo file: canvas, colour detection and thumbnail.

- **`PJ_THUMB`** — The longest sides tried for the thumbnail kept with a project (the largest that fits first), and the most characters its data URL may have.
- **`pjThumb(cv)`** → `string` — The thumbnail kept with a project: a JPEG as large as the budget allows, so that it can be enlarged later.
  - `cv` `HTMLCanvasElement` — the picture
- **`pjLoad(file)`** → `Promise<?{cv: HTMLCanvasElement, det: Detection, exact: boolean, thumb: string}>` — Reads a photo file: canvas, colour detection (as a photograph, or exactly when the picture is a screenshot or a PDF page) and a JPEG thumbnail.
  - `file` `File` — the image

### `start.js`

Starting a project from a photo: analysis, first save, photo chooser.

- **`pjStart(file)`** — Starts a project from a photo: analysis screen, first save and the sheet of the new project.
  - `file` `File` — the image
- **`pjPick()`** — Opens the photo chooser from a menu (a file input must be clicked during the touch that asked for it).

### `html.js`

Markup of a project: one colour row and the « à racheter » card.

- **`pjRowHTML(r, hl)`** → `string` — One colour of a project: the colour read, the marker proposed and the buttons.
  - `r` `Object` — a row of pjRows()
  - `hl` `boolean` — highlighted
- **`pjCartHTML(rows)`** → `string` — The « à racheter pour ce projet » card (or « tout est en stock »).
  - `rows` `Array` — rows from pjRows()

### `read-html.js`

The card « Lecture des couleurs » of a project: source of the picture, white balance and what each choice means.

- **`pjModeNames()`** → `string[]` — The name of each reading mode, in the order of PJ_MODE.
- **`pjSeg(act, cur, items)`** → `string` — A group of buttons (a segmented control) that sends data-v to a handler.
  - `act` `string` — data-act of the buttons
  - `cur` `number` — value of the button that is on
  - `items` `Array<Array>` — [value, label] of each button
- **`pjReadNote(p, L)`** → `string` — The sentence that explains the current reading mode, with the colour it relies on when there is one.
  - `p` `Object` — the project
  - `L` `Layer` — the sheet of the project (L.props.wbPick: waiting for a tap on something white)
- **`pjReadHTML(p, L)`** → `string` — The card « Lecture des couleurs »: a line that says how the colours were read and, when the photo is still in memory, the controls to change it.
  - `p` `Object` — the project
  - `L` `Layer` — the sheet of the project (L.props.rdOpen: the controls are shown)

### `photo.js`

The photo kept above the list, with a ring on every colour read.

- **`pjPhoto(L, rows)`** — The photo kept above the list while you scroll; a ring marks each colour that was read.
  - `L` `Layer` — the sheet (layer) the function works on
  - `rows` `Array` — rows from pjRows()

### `compare.js`

The sheet « Comparer »: the colour read and the two nearest markers side by side, large.

- **`pjCmpCol(c, chosen, exact)`** → `string` — One column of the comparison: a large patch, the marker, its set, the distance and the button to take it.
  - `c` `{m: Marker, d: number}` — the marker and its distance to the colour read
  - `chosen` `boolean` — this is the marker the project uses now
  - `exact` `boolean` — the colour was read exactly
- **`pjCmpHTML(r)`** → `string` — The content of the sheet: the colour read, then the two markers.
  - `r` `Object` — a row of pjRows() that has a second choice

### `kind.js`

Layer kind « proj » and the writers of the project.

- **`pjPatch(id, patch, msg)`** — Changes a project, with an undo message when one is given.
  - `id` `string` — project id
  - `patch` `Object` — fields of the project
  - `msg` `string` — message (none: no undo)
- **`pjSet(L, patch, msg)`** — Changes the open project.
  - `L` `Layer` — the sheet of the project
  - `patch` `Object` — fields of the project
  - `msg` `string` — message (none: no undo)
- **`pjText(p, rows, only)`** → `string` — The project as text to copy.
  - `p` `Object` — the project
  - `rows` `Array` — rows from pjRows()
  - `only` `boolean` — only what has to be bought

### `actions.js`

Handlers of the project sheet.

- **`ACT.pj(t)`** — Opens a project (data-id).
- **`ACT.pjst(t, L)`** — Sets the status of the project: in progress or done (data-v).

[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)

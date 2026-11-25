# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `size-html.js`

The mode « Par taille » in the project sheet: the card under the ranges, and the size of each colour in its row.

- **`pjSizeHTML(p)`** → `string` — The card of the mode « Par taille »: the choice between « Par couleur » and « Par taille », for the second one the two ranges, the photo of the whole coloring and the threshold; nothing for a page made by the app, or with one range.
  - `p` `Object` — the project
- **`pjSizeChip(r)`** → `string` — The size of a colour in its row: « petite » or « grande », a button that changes it; nothing outside the mode.
  - `r` `Object` — a row of pjRows()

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
- **`ACT.pjz(t, L)`** — Zooms the project photo in or out (data-d).
- **`ACT.pjrm(t, L)`** — Removes a colour from the project (with undo).
- **`ACT.pjalt(t, L)`** — Lets the person choose another marker for a colour of the project.
- **`ACT.pjtap(t, L, e)`** — Touch on the project photo: points at a white (when asked to), selects the nearest colour, or reads and adds a new one.
- **`ACT.pjmenu(t, L)`** — Opens the ⋯ menu of the project.
- **`ACT.pjcopy(t, L)`** — Copies what is to buy for the project.
- **`ACT.pjlist()`** — Opens the shopping list.
- **`ACT.pjph(t, L)`** — Shows or hides the project photo.
- **`ACT.pjdel(t, L)`** — Deletes the project (with undo).

### `actions-read.js`

Handlers of the card « Lecture des couleurs »: source, white balance, white pointed by hand, new detection.

- **`pjApplyMode(L, p, m, white)`** — Reads the colours of the open project again with another reading mode (undoable).
  - `L` `Layer` — the sheet of the project
  - `p` `Object` — the project
  - `m` `number` — the new reading mode
  - `white` `string` — the reference white of mode HAND ("" otherwise)
- **`pjPickWhite(L, p, xn, yn)`** — Takes what is under a tap as the white of the picture, unless it is too dark to be white.
  - `L` `Layer` — the sheet of the project
  - `p` `Object` — the project
  - `xn` `number` — x of the tap, 0–1
  - `yn` `number` — y of the tap, 0–1
- **`ACT.pjrd(t, L)`** — Opens or closes the controls of the card « Lecture des couleurs ».

[← detail-2.md](detail-2.md) · [detail-4.md →](detail-4.md)

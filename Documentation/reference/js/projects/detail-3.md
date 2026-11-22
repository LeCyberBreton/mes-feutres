# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `actions.js` (continued)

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
- **`ACT.pjsrc(t, L)`** — Chooses the source of the picture: a photograph (data-v 0) or a screenshot / PDF page, read exactly (1).
- **`ACT.pjwb(t, L)`** — Chooses the white balance of a photograph: automatic (data-v 0), none (1) or a white pointed on the photo (2).
- **`ACT.pjwhite(t, L)`** — Asks for another white: the next tap on the photo is taken as the white.
- **`ACT.pjredo(t, L)`** — Runs the photo reader again and replaces the colours of the project with what it finds (undoable).

### `actions-cmp.js`

Handlers of the comparison of two markers.

- **`ACT.pjcmp(t, L)`** — Opens the comparison of the first two markers of a colour of the project (data-i).
- **`ACT.pjuse(t, L)`** — Takes the marker of the comparison (data-key) for that colour, and closes the comparison.

### `viewer.js`

The picture of a project enlarged: the sheet that opens when its thumbnail is touched.

- **`ACT.pjimg(t, L)`** — Opens the thumbnail of the open project, enlarged.

### `inputs.js`

Input handlers of the project sheet.

- **`IN.pjfile(el)`** — A photo chosen to start a project.
- **`IN.pjname(el)`** — Project name field.
- **`IN.pjnotes(el)`** — Project notes field.


[← detail-2.md](detail-2.md)

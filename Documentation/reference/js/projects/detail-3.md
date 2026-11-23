# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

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

- **`ACT.pjimg(t, L)`** — Opens the thumbnail of the open project, enlarged (the blank page itself for a page project kept on this device).

### `buy-html.js`

Markup of « Quoi acheter » : the card of the project, the sets to buy and the colours nothing covers.

- **`pjGapHTML(rows)`** → `string` — The card of the project sheet that leads to « Quoi acheter » when some colours have no good marker.
  - `rows` `Array<Object>` — rows from pjRows()
- **`pjHitHTML(h)`** → `string` — One colour covered by a set to buy: the colour read, then the marker of that set and how close it is.
  - `h` `{r: Object, m: Marker, d: number}` — a hit of pjBuyPlan()
- **`pjPickHTML(pk, total)`** → `string` — A set to buy: what it is, how many open colours it covers with which markers, and the buttons (on the list, or already mine).
  - `pk` `{set: MarkerSet, hits: Array}` — a pick of pjBuyPlan()
  - `total` `number` — how many colours are open
- **`pjBuyHTML(plan, kind)`** → `string` — The whole sheet « Quoi acheter » : the sets to buy, one card each, then the colours that no set of the catalogue covers.
  - `plan` `Object` — from pjBuyPlan()
  - `kind` `string` — the kind of marker of the project

### `buy.js`

Layer kind « pjbuy » : the sets of the catalogue to buy to cover a project.

- **`ACT.pjbuy(t, L)`** — Opens « Quoi acheter » for the open project.
- **`ACT.bpwish(t)`** — Puts a set to buy on the shopping list, or takes it off (data-set), with undo.

### `inputs.js`

Input handlers of the project sheet.


[← detail-2.md](detail-2.md) · [detail-4.md →](detail-4.md)

# js / projects

[Reference](../../index.md) › [js](../index.md) › [projects](index.md)

### `store.js`

The open project in memory and the readers of the stored projects (S.j).

- **`PJ`** — The project open in memory: id, photo canvas, the two readings of the photo (det: as a photograph, dex: as a screenshot, each made when first needed), zoom and focus point.
- **`PJ_ZOOMS`** — Zoom levels of the project photo.
- **`pjAll()`** → `Array<Object>` — The stored projects, newest first.
- **`pjGet(id)`** → `?Object` — One stored project, or null (also for a deleted one).
  - `id` `string` — project id
- **`pjList(p)`** → `Array` — The colours of a project: [[hex, markerKey, x, y], …].
  - `p` `Object` — the project
- **`pjName(p)`** → `string` — The name of a project, with a default.
  - `p` `Object` — the project

### `group.js`

The first kind of markers a project proposes (its field g); the kinds it combines are in gammes.js.

- **`pjKinds()`** → `string[]` — The kinds a project can choose from: those of which you have markers with a known colour.
- **`pjMostOwned(ks)`** → `string` — The kind of which you have the most markers in stock (the first one in a tie).
  - `ks` `string[]` — the kinds to choose from, at least one
- **`pjGroup(p)`** → `string` — The kind of markers a project proposes: the one it was given (field g) while you have markers of that kind, otherwise the kind of the first marker picked by hand, otherwise the kind of which you have the most.
  - `p` `?Object` — the project, or null for none
- **`pjStartGroup()`** → `string` — The kind to give to a new project: the one of the latest project that has one (you tend to colour with the same markers), otherwise the kind of which you have the most.

### `gammes.js`

The ranges (« gammes ») a project combines: several kinds of markers on one coloring, and the option that lets you swap a marker for a glitter one by hand. Glitter sets are never proposed by themselves.

- **`pjGroups(p)`** → `string[]` — The kinds a project combines, in the order of MKINDS: its field gr when it has one (the kinds you still have markers of), otherwise its single kind.
  - `p` `?Object` — the project, or null for none
- **`pjTouches(p)`** → `boolean` — Whether the project lets you swap a marker for a glitter one (its field pa).
  - `p` `?Object` — the project
- **`pjGammeCount(kind)`** → `number` — How many markers a kind has that a coloring can propose on its own (glitter ones left out).
  - `kind` `string` — a value of MKINDS
- **`pjStartExtra()`** → `{gr?: string[], pa?: number}` — The ranges and the glitter option to start a new project with: those of the latest project that has them (you tend to colour with the same markers), nothing otherwise.
- **`pjGamRow(act, v, on, name, small)`** → `string` — One line of the card: a name, what it holds, and its switch.
  - `act` `string` — data-act of the switch
  - `v` `string` — data-v of the switch
  - `on` `boolean` — the switch is on
  - `name` `string` — what it is
  - `small` `string` — the line under the name
- **`pjGammesHTML(p)`** → `string` — The card « Gammes à combiner » of a project: a switch for each kind of marker you have, and the glitter option; nothing when there is one kind and no glitter set.
  - `p` `Object` — the project
- **`ACT.pjgam(t, L)`** — Adds a range to the project, or takes it out (one at least stays), with undo.
- **`ACT.pjtouch(t, L)`** — Switches the option « Pailleté en touches » of the project, with undo.

### `size.js`

The mode « Par taille » of a project made from a photo: a range for the small areas of the coloring, another for the large ones, from the size of each colour measured on a photo of the whole page.

- **`PJ_SIZE_TH`** — The threshold between a small and a large area, in mm² (a felt tip of about 5 mm covers it in a few strokes).
- **`pjRp(p)`** → `{mode: string, th: number, sm: string, bg: string}` — The size settings of a project: its mode, its threshold, and the ranges of the small and of the large areas (its choice when it is one of the ranges it combines, else gel for the small areas and the first other one for the large ones).
  - `p` `Object` — the project (rp: {mode, th, sm, bg})
- **`pjSizeOn(p)`** → `boolean` — Whether the project chooses its markers by size of area: that mode is chosen, two ranges are combined, and it is a project made from a photo (a page made by the app already has one marker for each zone).
  - `p` `Object` — the project
- **`pjSizeClass(p, e)`** → `string` — The size class of a colour of the project: what the person set ("s" small, "b" large), else what its measured area says at the threshold, else "" (not measured).
  - `p` `Object` — the project
  - `e` `Array` — the colour: [hex, key, x, y, number, , class, area]
- **`pjEntryKinds(p, e)`** → `string[]` — The kinds of markers proposed for one colour: only the range of its size class in the mode « Par taille », all the ranges of the project otherwise (and for a colour that was not measured).
  - `p` `Object` — the project
  - `e` `Array` — the colour
- **`pjSizeRead(p, cv)`** → `Array` — Measures the size of the areas of each colour of a project on a photo of the whole coloring.
  - `p` `Object` — the project
  - `cv` `HTMLCanvasElement` — the photo

### `mode.js`

How the colours of a project were read: automatic white balance, none, a white chosen by hand, or exactly.

- **`PJ_MODE`** — The reading modes, stored in the field m of a project (a project without that field was read with AUTO).
- **`pjMode(p)`** → `number` — The reading mode of a project.
  - `p` `Object` — the project
- **`pjHexFor(sm, m, white)`** → `string` — The colour to keep for a point read on the picture, according to the reading mode: the corrected one (AUTO), the colour as photographed (NONE, EXACT) or the colour corrected with the white pointed by hand.
  - `sm` `{hex: string, raw: string}` — the point, as the photo reader returns it
  - `m` `number` — reading mode
  - `white` `string` — the reference white of mode HAND, "RRGGBB"
- **`pjCanRead(p)`** → `boolean` — True when the picture of the open project is still in memory, so that its colours can be read again.
  - `p` `Object` — the project

### `detect.js`

Running the photo reader on the picture kept in memory: the reading as a photograph and the exact reading.

- **`pjDetect(cv, exact)`** → `Detection` — Runs the photo reader on a canvas.
  - `cv` `HTMLCanvasElement` — the picture
  - `exact` `boolean` — read it as a screenshot or a PDF page
- **`pjFirstRead(cv)`** → `{det: Detection, exact: boolean}` — The first reading of a new picture: a flat picture (screenshot, PDF page) is read exactly, anything else as a photograph. A flat picture in which nothing is found is read as a photograph too.
  - `cv` `HTMLCanvasElement` — the picture
- **`pjDetFor(m)`** → `?Detection` — The reading of the open project's picture that goes with a reading mode, made the first time it is needed.
  - `m` `number` — reading mode


[← index.md](index.md) · [detail-2.md →](detail-2.md)

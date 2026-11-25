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

### `reread.js`

Reading the colours of a project again at the same places, and telling the paper from a colour.

- **`pjReread(p, m, white)`** → `Array<Array>` — The colours of a project read again where they were first read, for another reading mode. A colour that has no place on the photo and the markers chosen by hand are kept as they are.
  - `p` `Object` — the project
  - `m` `number` — the new reading mode
  - `white` `string` — the reference white of mode HAND ("" otherwise)
- **`pjIsPaper(sm, det)`** → `boolean` — True when what was read under a tap is the paper (or the background of a screenshot), not a colour.
  - `sm` `{hex: string, raw: string}` — the point, as the photo reader returns it
  - `det` `Detection` — the reading it comes from

### `confidence.js`

How sure the proposal for a colour is: the second choice, and whether it comes as close as the first.

- **`PJ_CLOSE`** — Two markers that are not told apart by the colour read when the second is less than this farther away (CIEDE2000).
- **`PJ_TWIN`** — Two markers closer to each other than this (CIEDE2000) are interchangeable: no need to choose.

[← index.md](index.md) · [detail-2.md →](detail-2.md)

# js / ui / editor

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [editor](index.md)

### `palette.js`

The palette buttons of the editor.

- **`palHTML(sel, act)`** → `string` — The preset colour buttons.
  - `sel` `string` — the selected colour
  - `act` `string` — data-act of the buttons

### `html.js`

Markup of the editor: preview, hex field, tabs, sliders.

- **`edNum(L)`** → `string` — The number shown on the big preview dot of the editor.
  - `L` `Layer` — the sheet (layer) the function works on
- **`HK`** — Index of each slider (h, s, l) in an [h, s, l] array.
- **`edHTML(L, mid)`** → `string` — Markup of the editor: preview, hex field, tabs, palette, sliders and photo panel.
  - `L` `Layer` — the sheet (layer) the function works on
  - `mid` `string` — markup placed under the preview

### `foot.js`

The footer buttons of the editor (save, reset, next).

- **`edFoot(L)`** — The footer buttons of the editor, which depend on the kind of sheet.
  - `L` `Layer` — the sheet (layer) the function works on

### `paint.js`

edPaint(): repaints everything that depends on the working colour.

- **`edPaint(L, o)`** — Repaints everything that depends on the working colour; never re-creates the sliders, so a drag in progress survives.
  - `L` `Layer` — the sheet (layer) the function works on
  - `o` `{skip?: Element, fromHex?: boolean}` — skip: the slider being dragged; fromHex: the hex field is the source

### `controls.js`

Changing the working colour: hex field, sliders, − / + steps and tabs.

- **`edSet(L, hex, o)`** — Sets the working colour from a hex code.
  - `L` `Layer` — the sheet (layer) the function works on
  - `hex` `string` — colour as "RRGGBB" (no #)
  - `o` `Object` — options of edPaint()
- **`edSlide(L, k, v, fromEl)`** — Moves one slider (hue, saturation or lightness) and recomputes the colour.
  - `L` `Layer` — the sheet (layer) the function works on
  - `k` `string` — h | s | l
  - `v` `number` — the value
  - `fromEl` `Element` — the slider being dragged
- **`edStep(L, k, d)`** — Moves one slider by a step (− / + buttons).
  - `L` `Layer` — the sheet (layer) the function works on
  - `k` `string` — h | s | l
  - `d` `number` — the step: +1 or −1
- **`edTab(L, k)`** — Switches the tab of the editor.
  - `L` `Layer` — the sheet (layer) the function works on
  - `k` `string` — pal | fine | photo


[← index.md](index.md)

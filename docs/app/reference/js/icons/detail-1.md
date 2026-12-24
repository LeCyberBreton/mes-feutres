# js / icons

[Reference](../../index.md) › [js](../index.md) › [icons](index.md)

### `paths.js`

SVG path data of every icon, keyed by name.

- **`ICON`** — Inner SVG markup of each 24×24 line icon, keyed by name (stroke and size are set by ic()).

### `render.js`

ic(name) returns the <svg> markup of an icon.

- **`ic(n, cls)`** → `string` — Markup of an inline SVG icon drawn in the current text colour.
  - `n` `string` — icon name (a key of ICON)
  - `cls` `string` — extra CSS class


[← index.md](index.md)

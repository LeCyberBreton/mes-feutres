# js / color

[Reference](../../index.md) › [js](../index.md) › [color](index.md)

### `sort.js`

Sort keys that order colours by hue, then lightness, with greys and unknown colours last.

- **`sortKey(hex)`** → `number[]` — Sort key of a colour: hues by hue then lightness, greys by lightness, unknown colours last.
  - `hex` `string` — colour, or "" when unknown
- **`cmpKey(a, b)`** → `number` — Compares two sort keys (for Array.sort).
  - `a` `number[]` — first key
  - `b` `number[]` — second key

### `preset.js`

The 45 colours of the palette tab of the colour editor.

- **`PALETTE`** — The 45 preset colours of the palette tab: greys, browns, then three rows of hues.


[← detail-1.md](detail-1.md)

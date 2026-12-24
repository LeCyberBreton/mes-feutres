# js / ui / quick

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [quick](index.md)

### `next.js`

Finds the next marker that has no colour yet.

- **`nextUncolored(set, from)`** → `number` — Index of the next marker without a colour, searching from a position and wrapping around.
  - `set` `MarkerSet` — the set
  - `from` `number` — index to start after

### `kind.js`

Layer kind « qc » and the function that saves a pick and moves on.

- **`qcApply(L, hex)`** — Quick mode: saves a colour for the current number and moves to the next marker without colour.
  - `L` `Layer` — the sheet (layer) the function works on
  - `hex` `string` — colour as "RRGGBB" (no #)


[← index.md](index.md)

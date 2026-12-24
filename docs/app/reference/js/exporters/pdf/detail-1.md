# js / exporters / pdf

[Reference](../../../index.md) › [js](../../index.md) › [exporters](../index.md) › [pdf](index.md)

### `encode.js`

PDF text encoding: Helvetica widths, Windows-1252 code points and string escaping.

- **`PDF_W`** — Helvetica character widths (1/1000 em) from the space character on.
- **`PDF_CP`** — Windows-1252 code points of the characters outside Latin-1.
- **`pdfCode(ch)`** → `number` — Windows-1252 code of a character; anything without one becomes "?".
  - `ch` `string` — one character
- **`pdfChars(s)`** → `string[]` — Splits a text into characters (Unicode NFC).
  - `s` `*` — the text
- **`pdfStr(s)`** → `string` — A text escaped for a PDF string literal.
  - `s` `*` — the text
- **`pdfWidth(s, size)`** → `number` — Width of a text in points, in Helvetica.
  - `s` `*` — the text
  - `size` `number` — font size in points
- **`pdfFit(s, size, maxW)`** → `string` — Shortens a text with "..." until it fits a width.
  - `s` `*` — the text
  - `size` `number` — font size in points
  - `maxW` `number` — width in points

### `build.js`

pdfBuild(): turns pages of drawing commands into the bytes of a PDF file.

- **`pdfBuild(pages, title)`** → `Uint8Array` — Turns pages of drawing commands into the bytes of a PDF file.
  - `pages` `string[][]` — the drawing commands of each page
  - `title` `string` — document title

### `chart.js`

pdfChart(): the printable colour chart (numbered dots, épuisés crossed out).

- **`pdfChart(sets, o)`** → `Uint8Array` — The colour chart: every set as numbered dots in the marker's colour (épuisés crossed out when o.mark).
  - `sets` `MarkerSet[]` — the sets
  - `o` `{mark: boolean}` — options: mark crosses out the épuisé markers


[← index.md](index.md)

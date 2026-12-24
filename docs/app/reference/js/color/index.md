# js / color

[Reference](../../index.md) › [js](../index.md) › [color](index.md)

Colour maths and vocabulary: conversions, CIELAB distance, names, families, sorting and the preset palette. Pure functions.

## Files

- [`convert.js`](detail-1.md) — Hex, RGB and HSL conversions and the parsing of a typed colour code.
- [`linear.js`](detail-1.md) — sRGB <-> linear light conversions used by the photo reader.
- [`balance.js`](detail-1.md) — White balance with a reference white: what the person does by pointing at something white on the photo.
- [`lab.js`](detail-1.md) — CIELAB conversion and the CIEDE2000 colour difference (how far apart two colours look).
- [`contrast.js`](detail-1.md) — Luminance, readable text colour on a background and lightness shifts.
- [`name.js`](detail-1.md) — colorName(): the plain-language name of a colour (« Bleu clair », « Gris chaud »…), in French or English.
- [`family.js`](detail-1.md) — Colour families (red, blue, beige…): classifier, swatch colours and labels.
- [`sort.js`](detail-2.md) — Sort keys that order colours by hue, then lightness, with greys and unknown colours last.
- [`preset.js`](detail-2.md) — The 45 colours of the palette tab of the colour editor.

[detail-1.md →](detail-1.md)

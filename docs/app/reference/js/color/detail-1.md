# js / color

[Reference](../../index.md) › [js](../index.md) › [color](index.md)

### `convert.js`

Hex, RGB and HSL conversions and the parsing of a typed colour code.

- **`isHex(h)`** → `boolean` — True for exactly six hexadecimal digits.
  - `h` `*` — the value
- **`hex2rgb(h)`** → `number[]` — Splits "RRGGBB" into [r, g, b] (0–255).
  - `h` `string` — colour as "RRGGBB"
- **`rgb2hsl(r, g, b)`** → `number[]` — RGB (0–255) to HSL: hue 0–360, saturation and lightness 0–1.
  - `r` `number` — red 0–255
  - `g` `number` — green 0–255
  - `b` `number` — blue 0–255
- **`hsl2hex(h, s, l)`** → `string` — HSL to "RRGGBB" in upper case.
  - `h` `number` — hue 0–360
  - `s` `number` — saturation 0–100
  - `l` `number` — lightness 0–100
- **`parseHexInput(v)`** → `string` — Cleans a typed colour code: accepts "d4857a", "#D4857A" and the short form "f80".
  - `v` `*` — the typed text
- **`hexHsl(hex, prev)`** → `number[]` — Hex colour to [hue 0–360, saturation 0–100, lightness 0–100]; a grey keeps the previous hue so sliders do not jump.
  - `hex` `string` — colour as "RRGGBB" (no #)
  - `prev` `number[]` — previous [h, s, l]

### `linear.js`

sRGB <-> linear light conversions used by the photo reader.

- **`SRGB_LIN`** — Lookup table: sRGB byte (0–255) to linear light (0–1).
- **`lin2srgb(v)`** → `number` — Linear light (0–1) to sRGB (0–1), clamped.
  - `v` `number` — linear value
- **`HX`** — The sixteen hexadecimal digits.
- **`byteHex(v)`** → `string` — A byte as two upper-case hex digits.
  - `v` `number` — byte 0–255
- **`linHex(R, G, B)`** → `string` — Linear RGB (0–1 each) to "RRGGBB".
  - `R` `number` — linear red
  - `G` `number` — linear green
  - `B` `number` — linear blue

### `balance.js`

White balance with a reference white: what the person does by pointing at something white on the photo.

- **`whiteBalance(hex, white)`** → `string` — Corrects a colour so that a reference white becomes white: every channel is divided by the white's, in linear light (what the eye does under a coloured lamp). The result is limited to the displayable colours.
  - `hex` `string` — the colour as photographed, "RRGGBB"
  - `white` `string` — what the camera saw of something that is white, "RRGGBB"

### `lab.js`

CIELAB conversion and the CIEDE2000 colour difference (how far apart two colours look).

- **`lin2lab(R, G, B)`** → `number[]` — Linear sRGB (0–1) to CIELAB, D65 white point.
  - `R` `number` — linear red
  - `G` `number` — linear green
  - `B` `number` — linear blue
- **`HLAB`** — Cache of hex2lab() results.
- **`hex2lab(hex)`** → `number[]` — Hex colour to CIELAB (cached).
  - `hex` `string` — colour as "RRGGBB" (no #)
- **`dE00(p, q)`** → `number` — CIEDE2000 colour difference between two Lab colours: about 1 = barely visible, 2–3 = clearly close, 10+ = clearly different.
  - `p` `number[]` — first colour [L, a, b]
  - `q` `number[]` — second colour [L, a, b]

### `contrast.js`

Luminance, readable text colour on a background and lightness shifts.

- **`lum(hex)`** → `number` — Relative luminance (0–1) of a colour, WCAG formula.
  - `hex` `string` — colour as "RRGGBB" (no #)
- **`textOn(hex)`** → `string` — Readable text colour (white or dark brown) on a background colour.
  - `hex` `string` — background colour
- **`shiftL(hex, d)`** → `string` — The colour made lighter (d > 0) or darker (d < 0), lightness kept between 3 and 97.
  - `hex` `string` — colour as "RRGGBB" (no #)
  - `d` `number` — change in lightness points

### `name.js`

colorName(): the plain-language name of a colour (« Bleu clair », « Gris chaud »…), in French or English.

- **`colorName(hex)`** → `string` — Plain-language name of a colour (« Bleu clair », « Gris chaud »…) in the current language.
  - `hex` `string` — colour as "RRGGBB" (no #)

### `family.js`

Colour families (red, blue, beige…): classifier, swatch colours and labels.

- **`famOf(hex)`** → `string` — Colour family id (red, blue, beige…); the thresholds follow colorName() so a search for « bleu » and the family « Bleu » agree.
  - `hex` `string` — colour as "RRGGBB" (no #)
- **`FAM`** — Swatch colour of each colour family, keyed by family id.
- **`famLabel(id)`** → `string` — Display name of a family in the current language.
  - `id` `string` — family id


[← index.md](index.md) · [detail-2.md →](detail-2.md)

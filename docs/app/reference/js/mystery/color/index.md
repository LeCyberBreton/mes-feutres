# js / mystery / color

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [color](index.md)

Colour science: Lab conversion, CIEDE2000, catalogue, histogram, palette choice and assignment.

## Files

- [`lab.js`](detail-1.md) — sRGB → CIE Lab (D65) conversion and hex colour parsing.
- [`vivid.js`](detail-1.md) — Undo a dull photo: white balance and levels from the brightest and darkest 1 %, then a saturation boost, so the palette sees the colours of the picture rather than of the lamp.
- [`de00.js`](detail-1.md) — CIEDE2000 colour difference (Sharma, Wu, Dalal 2005), kL = kC = kH = 1.
- [`catalog.js`](detail-1.md) — Normalise the user's marker collection into the form the colour stages need.
- [`hist.js`](detail-1.md) — 5- or 6-bit-per-channel colour histogram with the mean Lab value of each occupied bin.
- [`pick.js`](detail-1.md) — Palette selection: real CIEDE2000 cost matrix between the owned markers and the dominant colours of the picture, then a greedy choice (see choose.js).
- [`choose.js`](detail-1.md) — Greedy facility-location choice of markers (largest error reduction first).
- [`assign.js`](detail-1.md) — Label every pixel with its nearest palette colour (CIEDE2000, via histogram cells).

[detail-1.md →](detail-1.md)

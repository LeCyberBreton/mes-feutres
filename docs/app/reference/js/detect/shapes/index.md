# js / detect / shapes

[Reference](../../../index.md) › [js](../../index.md) › [detect](../index.md) › [shapes](index.md)

Steps 3 to 6 of the photo reader: ink mask, filling of holes, erosion, connected shapes and the choice of the shapes that are swatches (or strokes of felt-tip, for the calibration).

## Files

- [`ink.js`](detail-1.md) — Step 3 of the photo reader: which pixels are « ink » (clearly not white paper).
- [`holes.js`](detail-1.md) — Step 3b of the photo reader: filling the small holes of solid ink shapes (the number printed inside a swatch).
- [`erode.js`](detail-1.md) — Step 4 of the photo reader: erosion, so that thin printed lines disappear.
- [`components.js`](detail-1.md) — Step 5 of the photo reader: connected components of the eroded ink mask.
- [`filter.js`](detail-1.md) — Step 6 of the photo reader: keeping only the shapes that look like printed swatches.
- [`strokes.js`](detail-1.md) — Step 6 of the stroke reader: keeping the shapes that look like a stroke or a small patch of felt-tip.

[detail-1.md →](detail-1.md)

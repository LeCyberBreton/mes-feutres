# js / detect

[Reference](../../index.md) › [js](../index.md) › [detect](index.md)

Photo reader: finds the printed colour swatches of a photographed page (or of a screenshot, read exactly) and reads their colours; a second entry reads strokes of felt-tip on white paper. Pure functions on pixel arrays; nothing leaves the phone.

## Sub-folders

- [`image/`](image/index.md) — Steps 1 and 2 of the photo reader: working copy in linear light, paper colour, removal of the lighting (automatic white balance), the noise of the picture, and the two checks for digital pictures: flatness and background colour. *(9 files, 12 items)*
- [`shapes/`](shapes/index.md) — Steps 3 to 6 of the photo reader: ink mask, filling of holes, erosion, connected shapes and the choice of the shapes that are swatches (or strokes of felt-tip, for the calibration). *(6 files, 9 items)*
- [`result/`](result/index.md) — Steps 7 and 8 of the photo reader and the manual reading: colour of each swatch, reading order, colour under a tap, and the assembly of the answer. *(4 files, 7 items)*

## Files

- [`scan.js`](detail-1.md) — detectPalette(): the photo reader, from pixels to the list of swatches and their colours.
- [`exact.js`](detail-1.md) — The reader for digital sources (screenshot, PDF page): same steps, but nothing to correct.
- [`strokes.js`](detail-1.md) — detectStrokes(): the reader for strokes of felt-tip on white paper, used to measure the real ink of your own markers.
- [`size.js`](detail-1.md) — Zone sizes: how big the areas of each palette colour are on a photo of the whole coloring page.

[detail-1.md →](detail-1.md)

# js / detect

[Reference](../../index.md) › [js](../index.md) › [detect](index.md)

Photo reader: finds the printed colour swatches of a photographed page (or of a screenshot, read exactly) and reads their colours. Pure functions on pixel arrays; nothing leaves the phone.

## Sub-folders

- [`image/`](image/index.md) — Steps 1 and 2 of the photo reader: working copy in linear light, paper colour, removal of the lighting (automatic white balance), and the two checks for digital pictures: flatness and background colour. *(8 files, 11 items)*
- [`shapes/`](shapes/index.md) — Steps 3 to 6 of the photo reader: ink mask, filling of holes, erosion, connected shapes and the choice of the shapes that are swatches. *(5 files, 7 items)*
- [`result/`](result/index.md) — Steps 7 and 8 of the photo reader and the manual reading: colour of each swatch, reading order, colour under a tap, and the assembly of the answer. *(4 files, 7 items)*

## Files

- [`scan.js`](detail-1.md) — detectPalette(): the photo reader, from pixels to the list of swatches and their colours.
- [`exact.js`](detail-1.md) — The reader for digital sources (screenshot, PDF page): same steps, but nothing to correct.

[detail-1.md →](detail-1.md)

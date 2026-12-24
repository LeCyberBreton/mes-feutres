# js / detect / image

[Reference](../../../index.md) › [js](../../index.md) › [detect](../index.md) › [image](index.md)

Steps 1 and 2 of the photo reader: working copy in linear light, paper colour, removal of the lighting (automatic white balance), the noise of the picture, and the two checks for digital pictures: flatness and background colour.

## Files

- [`downsample.js`](detail-1.md) — Step 1 of the photo reader: a small working copy of the photo, in linear light.
- [`paper.js`](detail-1.md) — Step 2 of the photo reader: the colour of the paper, as the camera saw it.
- [`grid.js`](detail-1.md) — The coarse grid on which the local paper colour is estimated.
- [`local-paper.js`](detail-1.md) — The paper colour around each cell of the grid (lighting that changes across the page).
- [`normalise.js`](detail-1.md) — The photo with the lighting taken out: every pixel divided by the local paper colour.
- [`lighting.js`](detail-1.md) — Removing the lighting: three rounds of « estimate the paper, divide by it ».
- [`noise.js`](detail-1.md) — How noisy a photo is, read on the paper itself, so that the ink test can be as strict as the picture allows.
- [`flatness.js`](detail-1.md) — Is the picture flat? A screenshot or the render of a PDF page is made of a few exact colours, one of them (the background) covering a large share of it; a photograph never is.
- [`background.js`](detail-1.md) — The background of a digital page: its most common colour, whatever the shade (white, cream, black…).

[detail-1.md →](detail-1.md)

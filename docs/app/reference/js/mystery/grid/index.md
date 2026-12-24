# js / mystery / grid

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [grid](index.md)

Pixel-grid stages: bilateral smoothing, majority filter, connected zones, distance transform.

## Files

- [`blocks.js`](detail-1.md) — Helpers of the blur: the blocks it works on, which of them hold a needed pixel, its kernel.
- [`blur.js`](detail-1.md) — Light Gaussian blur before the edge-preserving filter: a fine texture (a woven grille, a fabric, wood grain) would otherwise be kept as edges and split into blotches. Worked by blocks (mysBlockSide) so that only the blocks that need it are blurred; every pixel is summed in the same order as a plain blur, so the values are the same to the last bit.
- [`texture.js`](detail-1.md) — Fine textures (a woven grille, a fabric): where they are, and a blur only there, so thin lines between plain areas (frets, seams) stay sharp.
- [`smooth.js`](detail-1.md) — Edge-preserving smoothing (small bilateral filter) of the RGB grid.
- [`bands.js`](detail-1.md) — The smoothing by horizontal bands: each pixel of the smoothing only looks at pixels less than mysSmoothReach away, so a band computed with that many extra rows above and below gives its rows exactly as the whole photo would. The bands can then be smoothed side by side (Workers).
- [`mode.js`](detail-2.md) — 3 x 3 majority filter on a label map (removes isolated pixels and 1 px lines).
- [`vote.js`](detail-2.md) — Smooth the colour borders by a vote over a disc about r pixels wide: each colour is blurred as a mask and every pixel takes the colour that covers most of its neighbourhood. The 3 x 3 mode filter only removes single pixels; this removes the 1 mm ripples that photo grain and JPEG blocks leave along a straight edge.
- [`flood.js`](detail-2.md) — Connected zones (4-connectivity) of equal labels, by union-find labelling.
- [`edt.js`](detail-2.md) — Exact Euclidean distance transform (Felzenszwalb-Huttenlocher) and zone border distance.
- [`peaks.js`](detail-2.md) — Free radius and best number position of every zone (pole of inaccessibility).

[detail-1.md →](detail-1.md)

# js / detect / shapes

[Reference](../../../index.md) › [js](../../index.md) › [detect](../index.md) › [shapes](index.md)

### `ink.js`

Step 3 of the photo reader: which pixels are « ink » (clearly not white paper).

- **`detBlur(a, d)`** → `Float32Array` — Box blur 3 × 3 (horizontal, then vertical) of one plane.
  - `a` `Float32Array` — the plane
  - `d` `Scan` — the scan (for W, H, N)
- **`detInkMask(d, n, opt)`** → `Uint8Array` — The normalised photo in Lab, lightly blurred: ink = at least opt.ti (7) away from white, and not on an edge between two different colours (opt.te, 3, is the largest step allowed between neighbours). For a digital page, opt.ref names the colour of the background instead of white.
  - `d` `Scan` — the scan
  - `n` `{R: Float32Array, G: Float32Array, B: Float32Array}` — normalised planes
  - `opt` `{te?: number, ti?: number, ref?: number[]}` — [te, ti] sensitivity; [ref] Lab colour that is not ink (white)

### `holes.js`

Step 3b of the photo reader: filling the small holes of solid ink shapes (the number printed inside a swatch).

- **`detHoleOwners(gl, il, ic, n, d)`** → `Int32Array` — For every hole (a shape of non-ink pixels that does not touch the border of the picture), the ink shape that surrounds it: the largest ink shape among its neighbours.
  - `gl` `Int32Array` — labels of the non-ink shapes
  - `il` `Int32Array` — labels of the ink shapes
  - `ic` `Component[]` — the ink shapes
  - `n` `number` — how many non-ink shapes there are
  - `d` `Scan` — the scan (W, N)
- **`detFillHoles(ink, d)`** → `Uint8Array` — Fills the holes of a mask, but only the small ones: a hole is filled when it is no bigger than the solid ink shape around it. A swatch with a digit in it becomes a whole shape again; the inside of a table cell, of a frame or of a printed letter (a thin line around a large hole) stays empty.
  - `ink` `Uint8Array` — the ink mask (not modified)
  - `d` `Scan` — the scan (W, H, N)

### `erode.js`

Step 4 of the photo reader: erosion, so that thin printed lines disappear.

- **`detErode(src, d)`** → `Uint8Array` — Erodes a mask with a square element of half-size re (two passes: rows, then columns): only filled shapes wider than 2 × re survive.
  - `src` `Uint8Array` — the mask
  - `d` `Scan` — the scan (W, H, N, and re, the half-size)

### `components.js`

Step 5 of the photo reader: connected components of the eroded ink mask.

- **`detComponents(er, d)`** → `{lab: Int32Array, comps: Component[]}` — Labels the connected shapes (4-neighbourhood, iterative flood fill) and measures each one.
  - `er` `Uint8Array` — the eroded ink mask
  - `d` `Scan` — the scan (W, H, N)

### `filter.js`

Step 6 of the photo reader: keeping only the shapes that look like printed swatches.

- **`detKeepSwatches(comps, d)`** → `Component[]` — Keeps compact filled shapes of a similar size: the densest group of sizes (all within × 1.6), then sizes between 0.6 and 1.7 × the median of the group, then drops shapes that sit on another kept shape. Fewer than three shapes means « no palette on this photo ».
  - `comps` `Component[]` — shapes from detComponents()
  - `d` `Scan` — the scan (W and the scale s)


[← index.md](index.md)

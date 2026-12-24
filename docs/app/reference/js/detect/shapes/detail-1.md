# js / detect / shapes

[Reference](../../../index.md) › [js](../../index.md) › [detect](../index.md) › [shapes](index.md)

### `ink.js`

Step 3 of the photo reader: which pixels are « ink » (clearly not white paper).

- **`detBlur(a, d)`** → `Float32Array` — Box blur 3 × 3 (horizontal, then vertical) of one plane.
  - `a` `Float32Array` — the plane
  - `d` `Scan` — the scan (for W, H, N)
- **`detInkMask(d, n, opt)`** → `Uint8Array` — The normalised photo in Lab, lightly blurred: ink = at least opt.ti (7) away from white, and not on an edge between two different colours (opt.te, 3, is the largest step allowed between neighbours). For a digital page, opt.ref names the colour of the background instead of white. With opt.mask (the paper-like pixels) the two thresholds rise with the noise measured on the paper (2.2 times its median step, 3 times its median distance from white), so that a grainy photo is not read as covered with ink; a clean one is unchanged. On a grainy photo (median step over 0.8) the step allowed also grows with the distance from white, because dark colours are the noisiest: a dark swatch would otherwise be taken for a series of edges.
  - `d` `Scan` — the scan
  - `n` `{R: Float32Array, G: Float32Array, B: Float32Array}` — normalised planes
  - `opt` `{te?: number, ti?: number, ref?: number[], mask?: Uint8Array}` — [te, ti] sensitivity; [ref] Lab colour that is not ink (white); [mask] paper-like pixels

### `holes.js`

Step 3b of the photo reader: filling the small holes of solid ink shapes (the number printed inside a swatch).

- **`detHoleOwners(gl, il, ic, n, d)`** → `Int32Array` — For every hole (a shape of non-ink pixels that does not touch the border of the picture), the ink shape that surrounds it: the largest ink shape among its neighbours.
  - `gl` `Int32Array` — labels of the non-ink shapes
  - `il` `Int32Array` — labels of the ink shapes
  - `ic` `Component[]` — the ink shapes
  - `n` `number` — how many non-ink shapes there are
  - `d` `Scan` — the scan (W, N)
- **`detFillHoles(ink, d)`** → `Uint8Array` — Fills the holes of a mask, but only the small ones: a hole is filled when it is no bigger than the solid ink shape around it, and covers at most 2 % of the picture. A swatch with a digit in it becomes a whole shape again; the inside of a table cell, of a frame or of a printed letter (a thin line around a large hole) stays empty, and so does the page itself when it lies on a table that is bigger than the page.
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

### `strokes.js`

Step 6 of the stroke reader: keeping the shapes that look like a stroke or a small patch of felt-tip.

- **`detKeepStrokes(comps, d, expect)`** → `Component[]` — Keeps the shapes that are thick enough and not tiny, that do not touch the edge of the picture (the table around the sheet does) and that are not much smaller than the strokes: a shape under a quarter of the median of the largest ones is dust or paper grain. Unlike the swatches, strokes can be long and thin, and at any angle.
  - `comps` `Component[]` — shapes from detComponents()
  - `d` `Scan` — the scan (W, H, N and the scale s)
  - `expect` `number` — how many strokes are expected, when known
- **`detStrokeInterior(er, lab, kept, d)`** → `Int32Array` — The inner part of the strokes, where the colour of the ink is read: the strokes eroded again by a quarter of their thickness, so that the pixels where the ink fades into the paper at the edges are left out. A stroke that would vanish keeps all its pixels.
  - `er` `Uint8Array` — the eroded ink mask
  - `lab` `Int32Array` — labels of its shapes (from detComponents())
  - `kept` `Component[]` — the strokes, with their thickness th
  - `d` `Scan` — the scan


[← index.md](index.md)

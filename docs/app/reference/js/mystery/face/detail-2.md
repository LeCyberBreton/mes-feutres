# js / mystery / face

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [face](index.md)

### `map.js` (continued)

- **`mysFaceIn(a, dx, dy, rx, ry)`** → `boolean` — True when a point lies in an ellipse turned like the face.
  - `a` `Object` — axes from mysFaceAxes
  - `dx` `number` — offset from the centre of the ellipse
  - `dy` `number` — offset from the centre of the ellipse
  - `rx` `number` — half width along the eyes
  - `ry` `number` — half height towards the chin
- **`mysFaceTone(g, a, v, rx, ry)`** → `number[]` — Median colour (Lab) of a patch of the face: the skin or the hair of this person, whatever its tone.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `a` `Object` — axes of the face
  - `v` `number` — where, from the eyes (in half faces, down to the chin when positive)
  - `rx` `number` — half width of the patch (in half faces)
  - `ry` `number` — half height of the patch (in half faces)
- **`mysFaceFar(p, q)`** → `number` — Distance between two colours for skin and hair: the lightness counts for a third (shadows).
  - `p` `number[]` — [L, a, b]
  - `q` `number[]` — [L, a, b]
- **`mysFacePart(a, p, x, y, ds, dh)`** → `number` — The part a point belongs to, for one face, once it is known to be on the person. Below the chin only what has the colour of the hair is hair: a collar is not.
  - `a` `Object` — axes of the face
  - `p` `number[]` — its six points
  - `x` `number` — column
  - `y` `number` — row
  - `ds` `number` — distance to the colour of the skin
  - `dh` `number` — distance to the colour of the hair

### `paint.js`

Paints the map of the parts (map.js) over the grid, with the silhouette of each person.

- **`mysFaceBody(net, g, f)`** → `{x: number, y: number, n: number, k: number, a: Float32Array}` — The silhouette around one face, sharpened on the photo (guided filter: where the photo has an edge, the silhouette follows it), as a square of the grid.
  - `net` `Object` — silhouette network
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `f` `Object` — face, in grid pixels
- **`mysFaceOn(b, x, y)`** → `number` — Read the silhouette at a point of the grid (between its points).
  - `b` `Object` — from mysFaceBody
  - `x` `number` — column
  - `y` `number` — row
- **`mysFaceMap(net, g, faces)`** → `Uint8Array` — The map of the parts for every face; where two faces meet, the nearest one wins.
  - `net` `Object` — silhouette network
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `faces` `Array` — faces in grid pixels

### `box.js`

Squares around the faces.

- **`mysFaceBox(st, x, y, r)`** → `number[]` — A square of the grid around a point, cut at the edges.
  - `st` `Object` — state (w, h)
  - `x` `number` — centre column
  - `y` `number` — centre row
  - `r` `number` — half side
- **`mysFaceJoin(list)`** → `number[][]` — Join the squares that overlap, so that no part of the photo is worked on twice.
  - `list` `number[][]` — squares [x0, y0, x1, y1)

### `pick.js`

The markers of the « Visages » mode, chosen in two rounds: first the shades of the faces, close to each other, then the scene with the places left.

- **`mysFaceShares()`** → `{share: number, sep: number, scene: number}` — Share of the colours the faces may take, smallest distance (CIEDE2000) between two of their markers, and between two markers of the scene.
- **`mysFaceColours(st, weight)`** → `{h: Object, w: Float64Array, lab: Float32Array, m: number}` — The colours of a part of the photo, with a weight for each.
  - `st` `Object` — state (rgb, w, h, o)
  - `weight` `function(number): number` — weight of a pixel (0 = not in this part)
- **`mysFaceGreedy(q, cat, o)`** → `number[]` — Choose markers one by one, each time the one that lowers the error most.
  - `q` `Object` — colours from mysFaceColours
  - `cat` `Array` — catalogue
  - `o` `{max: number, sep: number, gain: number, free: Set, first: number[]}` — most markers, smallest distance between two, smallest share of the error a marker must remove; free: markers already on the page (they do not count in max); first: markers taken at once

### `eye.js`

Finds the irises of a face.

- **`mysFaceLight(st, x, y, pts)`** → `number` — Mean lightness of the photo over points around a centre.
  - `st` `Object` — state (flab, w, h)
  - `x` `number` — centre column
  - `y` `number` — centre row
  - `pts` `number[][]` — offsets [dx, dy]
- **`mysFaceRing(r0, r1, sides)`** → `number[][]` — Points of a ring, or of its two sides only (where the white of the eye is).
  - `r0` `number` — inner radius
  - `r1` `number` — outer radius
  - `sides` `boolean` — keep the left and right sides only
- **`mysFaceIris(st, f, e)`** → `{x: number, y: number, r: number, gain: number}` — Find an iris: the dark disc with the lightest sides, close to the point of the eye. Its size hardly changes from one person to another: about a tenth of the distance between the eyes.
  - `st` `Object` — state
  - `f` `Object` — face
  - `e` `number` — 0 for the left eye, 2 for the right one

### `spark.js`

The reflection of the light in an eye: where the photo shows it, and where to draw it.

- **`mysFaceSpark(st, o)`** → `?{x: number, y: number}` — The brightest small spot of the iris, when it stands out from the pupil and from the iris too: the reflection of the light.
  - `st` `Object` — state
  - `o` `{x: number, y: number, r: number}` — iris

[← detail-1.md](detail-1.md) · [detail-3.md →](detail-3.md)

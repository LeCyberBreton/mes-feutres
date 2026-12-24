# js / mystery / face

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [face](index.md)

### `spark.js` (continued)

- **`mysFaceEdge(p, o, r)`** → `?{x: number, y: number}` — Move a reflection that falls in the middle of the pupil to its edge, as portrait painters do: both then have room.
  - `p` `?{x: number, y: number}` — reflection
  - `o` `{x: number, y: number}` — iris
  - `r` `number` — radius of the pupil

### `look.js`

What makes a look alive: in each eye the iris apart from the pupil, and the reflection of the light left as white paper, where the photo shows it.

- **`mysFaceIrisTone(st, o)`** → `number` — Lightness of the iris itself: the middle one in its ring, away from the pupil and from the edge.
  - `st` `Object` — state
  - `o` `{x: number, y: number, r: number}` — iris
- **`mysFaceIrisMean(st, at)`** → `number[]` — Mean colour of the photo over some pixels.
  - `st` `Object` — state (flab)
  - `at` `number[]` — pixels (at least one)
- **`mysFaceLook(st, f, skin)`** — Mark both eyes of a face: 7 pupil, 8 reflection (white paper), 9 iris. A small iris is not cut: the pupil needs room for its number. The colour of the iris is read where no lash, lid or white of the eye tints it, and is the same in both eyes unless they clearly differ.
  - `st` `Object` — state (cls, flab, plan); st.cls changes
  - `f` `Object` — face
  - `skin` `number` — lightness of the skin of this face

### `soft.js`

Softens the skin: there are few flesh-coloured markers, and flat colours side by side look harder than the photo, so its tones are brought a little closer to the middle one.

- **`mysFaceRelief(st, b)`** → `number` — How much of the relief of a skin to keep: all of it when the light is flat, 80 % when it is hard.
  - `st` `Object` — state (cls, flab, w)
  - `b` `number[]` — box of the face [x0, y0, x1, y1)
- **`mysFaceSoft(st, f, mid)`** — Bring the skin of a face closer to its middle colour. Eyes, lips, brows, teeth and hair do not change.
  - `st` `Object` — state (cls, soft: pixels already done, for close faces); st.flab changes
  - `f` `Object` — face
  - `mid` `number[]` — middle colour of the skin [L, a, b]

### `class.js`

What each pixel of a face is worth: an error on an iris or on the teeth is seen far more than on a cheek, so those pixels weigh more in the choice of the markers and of the zones.

- **`mysFaceSettings()`** → `{weight: number[], pal: number[], pair: number[], hue: number, stop: number, least: number}` — How the faces are treated, by class (0 scene, 2 hair, 3 skin, 4 brows, nose and lips, 5 eyes, 6 teeth and white of the eyes, 7 pupil, 8 reflection, 9 iris).
- **`mysFaceClass(st)`** — Lab colours of the photo (before any smoothing) on the faces, and the class of each pixel: st.flab and st.cls. The teeth and the white of the eyes are the light and nearly colourless points there, compared with the skin of the same person.
  - `st` `Object` — state (grid, rgb, part, faces)

### `first.js`

The markers kept for the irises and the teeth: few pixels, but they make a person recognisable, so their colours are on the page whatever the rest of the photo asks for.

- **`mysFaceSpots(st, f)`** → `number[][]` — The pixels of the irises, of the pupils, and of the teeth and white of the eyes, of one face.
  - `st` `Object` — state (cls)
  - `f` `Object` — face
- **`mysFaceFirst(st)`** → `number[]` — The closest markers to the dark, middle and light tones of the irises and of the teeth.
  - `st` `Object` — state (cls, flab, cat, faces, plan)

### `label.js`

The palette of a page with faces, and the label of each pixel.

- **`mysFacePalette(st)`** — The palette: the markers of the faces, then those of the scene. A marker used by both is listed twice until the zones are made, so a face never melts into a wall of the same colour.
  - `st` `Object` — state
- **`mysFaceAssign(st)`** — Label each pixel: the faces with their markers, the scene with its own.
  - `st` `Object` — state
- **`mysFaceNear(h, pal, own)`** → `function(Uint8ClampedArray, number): number` — The nearest marker of a list, by colour cell.
  - `h` `Object` — histogram
  - `pal` `Array` — palette
  - `own` `number[]` — palette numbers of the markers of the list

### `heap.js`

A queue that always gives the smallest entry first.

- **`mysHeapPut(h, e)`** — Add an entry.
  - `h` `number[][]` — queue, changed
  - `e` `number[]` — entry; its first number is its rank
- **`mysHeapTake(h)`** → `number[]` — Take the smallest entry out.
  - `h` `number[][]` — queue, changed (not empty)

### `region.js`

The zones of a face, drawn from the photo itself and not from the steps between two markers: a dimple stays, a cheek is not cut into patches.

- **`mysFaceCells(st)`** → `{id: Int32Array, Z: number}` — First cut: neighbouring pixels whose smoothed colours fall in the same small cell of Lab. The teeth are kept apart from the lips, and each pupil, iris and reflection is one zone.
  - `st` `Object` — state (rgb, part, cls, w, h)
- **`mysFaceZones(st, id, Z)`** → `{area: Float64Array, wt: Float64Array, sum: Float64Array, nb: Map<number, number>[]}` — What is known of each zone: size, weight, colour of the photo, borders with its neighbours.
  - `st` `Object` — state (flab, cls, w, h)
  - `id` `Int32Array` — zone per pixel (-1: none)
  - `Z` `number` — number of zones

### `join.js`

Joins the small zones of a face, the least visible loss first.


[← detail-2.md](detail-2.md) · [detail-4.md →](detail-4.md)

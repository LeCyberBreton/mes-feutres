# js / mystery / face

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [face](index.md)

### `join.js` (continued)

- **`mysFaceJoinZones(st, q, kind)`** → `Int32Array` — Join neighbouring zones as long as it hardly shows: the cost is the error added (squared colour difference x area x weight) for each millimetre of line saved, as in the segmentation of Koepfler, Lopez and Morel. Zones too small to be coloured always join their closest neighbour.
  - `st` `Object` — state (plan)
  - `q` `Object` — zones from mysFaceZones, changed
  - `kind` `Uint8Array` — class of each zone: a pupil, an iris or a reflection never joins

### `marker.js`

The marker of each zone of a face, all chosen together: close to the colour of the zone, and as different from the markers around as the photo is. Chosen one by one, two neighbouring shades of skin can get an orange and a green-grey marker, both « close »: that is what made the skin look stained.

- **`mysFaceKind(st, id, Z)`** → `Uint8Array` — Class most of the pixels of each zone belong to.
  - `st` `Object` — state (cls)
  - `id` `Int32Array` — zone per pixel
  - `Z` `number` — number of zones
- **`mysFaceMeans(st, id, q, kind)`** → `Float64Array` — Colour of each zone in the photo. Eyes and teeth: only from their own pixels, not from the shadow of the lips or lashes that joined them.
  - `st` `Object` — state (cls, flab)
  - `id` `Int32Array` — zone per pixel
  - `q` `Object` — zones from mysFaceZones
  - `kind` `Uint8Array` — class per zone
- **`mysFaceMark(st, id, Z)`** — Choose the markers and write them in st.lab.
  - `st` `Object` — state (lab, pal, own, flab, cls)
  - `id` `Int32Array` — zone per pixel (-1: not a face)
  - `Z` `number` — number of zones

### `grow.js`

Room for the numbers of the eyes and teeth: a zone a little too small there grows by a few tenths of a millimetre, as a painter would do, instead of melting into the skin.

- **`mysFaceTight(st, z, spots)`** → `Uint8Array` — Zones of the eyes and teeth that cannot hold their number but are worth keeping.
  - `st` `Object` — state (lab, cls, plan)
  - `z` `Object` — zones from mysFlood
  - `spots` `Int32Array` — number spots (-1: none)
- **`mysFaceGrow(st, mm)`** — Grow those zones pixel by pixel, at most `mm` on each side; two of them never eat each other, but a pupil may take from its iris.
  - `st` `Object` — state (lab, cls, part, plan, w, h); st.lab changes
  - `mm` `number` — largest growth

### `smooth.js`

The smoothing of a photo with faces: strong on the scene, light on the skin and hair, nearly none on the eyes and mouth.

- **`mysFaceScene(g, o, s)`** → `Uint8ClampedArray` — Smooth the scene at half size (four times fewer pixels: it only gives large zones), then back to size.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
  - `o` `Object` — options of the smoothing
  - `s` `number` — millimetres per pixel
- **`mysFaceSmooth(st)`** — Smooth the scene more than the faces (st.part: the map of mysFaceMap).
  - `st` `Object` — state

### `mode.js`

The merge stage of the « Visages » mode: zones of the faces drawn from the photo, small zones kept there, larger ones in the scene, and the outline of each face always drawn.

- **`mysFaceRules(st)`** → `function(Object): {min: Float32Array, k: Float32Array, gap: Function}` — What the merge needs to know about each zone: its smallest area, its smallest digits, and what it loses by joining a neighbour (on a face, the difference between the colours of the photo; from a face to the scene, much more).
  - `st` `Object` — state (part, plan, flab)
- **`mysFaceMerge(st)`** — Draw the zones of the faces, choose their markers, merge what cannot hold a number, then choose the markers of the faces again for the zones as they are now.
  - `st` `Object` — state
- **`mysFaceRename(st, to)`** — Give new palette numbers to the zones and the pixels: a marker listed twice becomes one again, and the borders stay.
  - `st` `Object` — state
  - `to` `ArrayLike<number>` — new number of each old one

### `nets.js`

The two networks (weights written by the build, from src/data/faces/) and the first stage of the « Visages » mode: find the faces, then map their parts.

- **`mysFaceData()`** → `Object<string, {ops: Array, w: string}>` — BlazeFace (faces) and Selfie Segmentation (silhouettes), Google, Apache-2.0.
- **`mysFaceNet(k)`** → `Object` — One of the networks, read the first time and kept.
  - `k` `string` — "face" or "body"
- **`mysFaceFind(g)`** → `Array<{s: number, x: number, y: number, r: number, p: number[]}>` — The faces of a grid, best first.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — grid
- **`mysFaceStage(st)`** — First stage: sets st.faces and, when there are some, st.part (the map); without a face the other stages are those of any page.
  - `st` `Object` — state
- **`mysFaceKit()`** → `Object<string, function(Object)>` — The stages this mode replaces, by name (see mysRun).


[← detail-3.md](detail-3.md)

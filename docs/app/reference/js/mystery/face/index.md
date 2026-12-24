# js / mystery / face

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [face](index.md)

The « Visages » mode: two small neural networks (faces, silhouettes) in plain JavaScript, the map of the parts of each face, and the stages it replaces. Outside the public page: in visages.js, loaded when the mode is used.

## Files

- [`mix.js`](detail-1.md) — The 1 x 1 convolution, where the networks spend most of their time.
- [`ops.js`](detail-1.md) — The few operations of the two small neural networks of the « Visages » mode (convolutions, pooling, resizing), on plain typed arrays {h, w, c, d} stored row by row, channels last.
- [`ops2.js`](detail-1.md) — The other operations of the two networks: pooling, enlarging, and the values taken one by one.
- [`net.js`](detail-1.md) — Reads and runs one of the two networks: a list of operations and their weights, on 8 bits.
- [`find.js`](detail-1.md) — Finds the faces of a photo: the network looks at the whole photo, then at overlapping squares of it, so that small faces are seen too. Nothing here says who somebody is: only where a face is.
- [`map.js`](detail-1.md) — Where each part of a face lies on the grid: 0 the scene (clothes too), 2 the hair, 3 the skin, 4 the eyes, eyebrows and mouth. Built from the points of each face and its silhouette.
- [`paint.js`](detail-2.md) — Paints the map of the parts (map.js) over the grid, with the silhouette of each person.
- [`box.js`](detail-2.md) — Squares around the faces.
- [`pick.js`](detail-2.md) — The markers of the « Visages » mode, chosen in two rounds: first the shades of the faces, close to each other, then the scene with the places left.
- [`eye.js`](detail-2.md) — Finds the irises of a face.
- [`spark.js`](detail-2.md) — The reflection of the light in an eye: where the photo shows it, and where to draw it.
- [`look.js`](detail-3.md) — What makes a look alive: in each eye the iris apart from the pupil, and the reflection of the light left as white paper, where the photo shows it.
- [`soft.js`](detail-3.md) — Softens the skin: there are few flesh-coloured markers, and flat colours side by side look harder than the photo, so its tones are brought a little closer to the middle one.
- [`class.js`](detail-3.md) — What each pixel of a face is worth: an error on an iris or on the teeth is seen far more than on a cheek, so those pixels weigh more in the choice of the markers and of the zones.
- [`first.js`](detail-3.md) — The markers kept for the irises and the teeth: few pixels, but they make a person recognisable, so their colours are on the page whatever the rest of the photo asks for.
- [`label.js`](detail-3.md) — The palette of a page with faces, and the label of each pixel.
- [`heap.js`](detail-3.md) — A queue that always gives the smallest entry first.
- [`region.js`](detail-3.md) — The zones of a face, drawn from the photo itself and not from the steps between two markers: a dimple stays, a cheek is not cut into patches.
- [`join.js`](detail-3.md) — Joins the small zones of a face, the least visible loss first.
- [`marker.js`](detail-4.md) — The marker of each zone of a face, all chosen together: close to the colour of the zone, and as different from the markers around as the photo is. Chosen one by one, two neighbouring shades of skin can get an orange and a green-grey marker, both « close »: that is what made the skin look stained.
- [`grow.js`](detail-4.md) — Room for the numbers of the eyes and teeth: a zone a little too small there grows by a few tenths of a millimetre, as a painter would do, instead of melting into the skin.
- [`smooth.js`](detail-4.md) — The smoothing of a photo with faces: strong on the scene, light on the skin and hair, nearly none on the eyes and mouth.
- [`mode.js`](detail-4.md) — The merge stage of the « Visages » mode: zones of the faces drawn from the photo, small zones kept there, larger ones in the scene, and the outline of each face always drawn.
- [`nets.js`](detail-4.md) — The two networks (weights written by the build, from src/data/faces/) and the first stage of the « Visages » mode: find the faces, then map their parts.

[detail-1.md →](detail-1.md)

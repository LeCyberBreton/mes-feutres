# js / film

[Reference](../../index.md) › [js](../index.md) › [film](index.md)

### `time.js`

Video of a page: its format, when each part happens, and where the page lies in the picture.

- **`FILM`** — The video: width, height, pictures per second and length in seconds.
- **`FILM_AT`** — The moments (s): scan of the photo from a to b, colouring from c to d, name of the app at e, photo in the corner at f.
- **`filmPart(t, a, b)`** → `number` — How far a part has gone, with a soft start and end.
  - `t` `number` — the time (s)
  - `a` `number` — when it starts
  - `b` `number` — when it ends
- **`filmBox(sol)`** → `{x: number, y: number, w: number, h: number}` — Where the page lies: as large as it can be, whatever its shape, between the sentence above it and the row of markers under it.
  - `sol` `{mmw: number, mmh: number}` — the size of the drawing

### `layers.js`

Video of a page: the lines and the numbers of the page as two pictures, and the spot to show up close.

- **`FILM_PX`** — Width (px) of the pictures of the lines and of the numbers: sharp when the page is seen up close.
- **`filmLayer(svg, sol, nums)`** → `Promise<HTMLCanvasElement>` — Draws one layer of the page, cut to its drawing (without the margins and the legend).
  - `svg` `string` — the blank page
  - `sol` `Object` — its solution (where the drawing lies, in mm)
  - `nums` `boolean` — true for the numbers, false for the outlines
- **`filmCopy(src, w, h)`** → `HTMLCanvasElement` — A picture copied at a given size, so that it is not decoded or reduced again for each frame.
  - `src` `CanvasImageSource` — the picture
  - `w` `number` — width
  - `h` `number` — height
- **`filmFocus(svg, sol)`** → `Array<number>` — The spot of the page with the most numbers, away from the edges: what the video shows up close.
  - `svg` `string` — the blank page (a number is placed by x and y, or by a matrix when it is reduced)
  - `sol` `Object` — its solution (where the drawing lies, in mm)

### `track.js`

Video of a page: the path of the marker, which follows what is being coloured without jumping.

- **`filmTrack(F, w, h, from)`** → `{add: function(number, number, number), path: function(): Array<Array<number>>}` — Gathers the pixels coloured at each frame, then gives the path of the tip.
  - `F` `number` — frames of the colouring
  - `w` `number` — width of the drawing (px)
  - `h` `number` — height of the drawing (px)
  - `from` `Array<number>` — where the tip starts, x and y from 0 to 1

### `plan.js`

Video of a page: which pixels are coloured at each frame. The markers come one after the other, light to dark (the order of the legend), and each one sweeps its zones in slanted strokes.

- **`filmOwners(sol, pal)`** → `{of: Uint8Array, n: Uint32Array}` — The marker of each pixel, and how many pixels each marker colours.
  - `sol` `{w: number, h: number, rgba: Uint8ClampedArray}` — the solution
  - `pal` `Array<{hex: string}>` — the palette of the page
- **`filmStarts(pal, n, N, F)`** → `Array<number>` — The frame at which each marker starts: a large zone or a dark colour lasts longer, the paper takes no time.
  - `pal` `Array<{hex: string, id: string}>` — the palette of the page
  - `n` `Uint32Array` — pixels of each marker
  - `N` `number` — pixels of the drawing
  - `F` `number` — frames of the colouring
- **`filmSweep(w)`** → `function(number, number, number): number` — How far along its sweep a pixel is: slanted strokes with uneven, rounded ends, back and forth from one marker to the next.
  - `w` `number` — width of the drawing (px)
- **`filmPlan(sol, pal, F, spot)`** → `{order: Uint32Array, upto: Uint32Array, at: Array<number>, used: Array<number>, pen: Array, near: Array}` — The colouring, frame by frame.
  - `sol` `Object` — the solution
  - `pal` `Array` — the palette of the page
  - `F` `number` — frames of the colouring
  - `spot` `Array<number>` — the spot shown up close (see filmFocus)

### `mp4.js`

Video of a page: the MP4 file around the encoded frames (one H.264 track, no sound).

- **`filmNum(v, n)`** → `Array<number>` — A number on some bytes, the highest first.
  - `v` `number` — the number
  - `n` `number` — how many bytes (4 by default)
- **`filmTxt(s)`** → `Array<number>` — The bytes of a short ASCII text.
  - `s` `string` — the text
- **`filmAtom(type, parts)`** → `Array<number>` — A box of the file: its size, its type, its content.
  - `type` `string` — four letters
  - `parts` `...Array<number>` — the content
- **`filmTable(list, avcC, v, at)`** → `Array<number>` — The table of the frames (box « stbl »).
  - `list` `Array<{size: number, key: boolean}>` — the frames
  - `avcC` `Uint8Array` — the description of the encoder
  - `v` `{w: number, h: number}` — the size of the picture
  - `at` `number` — where the first frame lies in the file
- **`filmHead(list, avcC, v)`** → `Uint8Array` — The head of the file: everything before the frames.
  - `list` `Array<{size: number, key: boolean}>` — the frames
  - `avcC` `Uint8Array` — the description of the encoder
  - `v` `{w: number, h: number, fps: number}` — the video

### `encode.js`

Video of a page: the frames drawn and encoded on the device (WebCodecs), then put in an MP4 file.

- **`filmConfig()`** → `Promise<?Object>` — The H.264 settings this browser accepts, from the best profile to the simplest.
- **`filmEncode(scene, go)`** → `Promise<?Blob>` — Makes the video.
  - `scene` `{cv: HTMLCanvasElement, draw: function(number), frames: number}` — see filmScene
  - `go` `function(number): boolean` — called often with the part done (0 to 1); false stops the work


[← index.md](index.md) · [detail-2.md →](detail-2.md)

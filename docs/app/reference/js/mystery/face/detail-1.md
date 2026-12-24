# js / mystery / face

[Reference](../../../index.md) › [js](../../index.md) › [mystery](../index.md) › [face](index.md)

### `mix.js`

The 1 x 1 convolution, where the networks spend most of their time.

- **`mysNetMix(t, K, B, c)`** → `Object` — Full convolution by a 1 x 1 kernel (most of the work): four outputs at a time.
  - `t` `Object` — input tensor
  - `K` `Float32Array` — weights, [out][in]
  - `B` `Float32Array` — bias per output channel
  - `c` `number` — number of output channels

### `ops.js`

The few operations of the two small neural networks of the « Visages » mode (convolutions, pooling, resizing), on plain typed arrays {h, w, c, d} stored row by row, channels last.

- **`mysNetPad(n, m, k, s, valid)`** → `number` — Padding before the first row (or column), as TensorFlow counts it.
  - `n` `number` — size of the input
  - `m` `number` — size of the output
  - `k` `number` — size of the kernel
  - `s` `number` — stride
  - `valid` `number` — 1 when the network asks for no padding
- **`mysNetConv(t, K, B, q, sh)`** → `Object` — Full convolution.
  - `t` `Object` — input tensor
  - `K` `Float32Array` — weights, [out][ky][kx][in]
  - `B` `Float32Array` — bias per output channel
  - `q` `number[]` — [kernel height, kernel width, stride, valid]
  - `sh` `number[]` — output shape [1, h, w, c]
- **`mysNetDepth(t, K, B, q, sh)`** → `Object` — Convolution of each channel by its own kernel (same arguments as mysNetConv; weights [ky][kx][c]).
  - `t` `Object` — input tensor
  - `K` `Float32Array` — weights
  - `B` `Float32Array` — bias per channel
  - `q` `number[]` — [kernel height, kernel width, stride, valid]
  - `sh` `number[]` — output shape

### `ops2.js`

The other operations of the two networks: pooling, enlarging, and the values taken one by one.

- **`mysNetPool(t, max)`** → `Object` — Pooling over k x k windows: the largest value, or the mean of the whole picture (the only two the networks use).
  - `t` `Object` — input tensor
  - `max` `boolean` — true for the largest value of 2 x 2 windows, false for the mean of everything
- **`mysNetUp(t)`** → `Object` — Enlarge twice, bilinear, pixel centres aligned.
  - `t` `Object` — input tensor
- **`mysNetSpread(t, K, B)`** → `Object` — Last layer of the silhouette network: each point gives a 2 x 2 block of one channel.
  - `t` `Object` — input tensor
  - `K` `Float32Array` — weights [2][2][in]
  - `B` `Float32Array` — bias
- **`mysNetOne(op)`** → `function(number): number` — One of the operations applied to each value alone.
  - `op` `string` — its name
- **`mysNetTwo(a, b, mul)`** → `Object` — Add or multiply two tensors; the second may hold one value per channel only.
  - `a` `Object` — first tensor
  - `b` `Object` — second tensor
  - `mul` `boolean` — multiply instead of add

### `net.js`

Reads and runs one of the two networks: a list of operations and their weights, on 8 bits.

- **`mysNetBytes(s)`** → `Uint8Array` — Decode base64 text into bytes (page and Worker).
  - `s` `string` — text
- **`mysNetLoad(f)`** → `{ops: Array, W: Object<number, Float32Array[]>}` — Prepare a network: the weights go from 8 bits to numbers once. Each kernel is stored as one scale (float32) per output channel, then its values; the bias as float32.
  - `f` `{ops: Array, w: string}` — operations, weights as base64
- **`mysNetRun(net, input)`** → `Object<number, Object>` — Run a network.
  - `net` `Object` — from mysNetLoad
  - `input` `Object` — tensor of the picture

### `find.js`

Finds the faces of a photo: the network looks at the whole photo, then at overlapping squares of it, so that small faces are seen too. Nothing here says who somebody is: only where a face is.

- **`mysFaceCrop(g, sq, n, lo)`** → `{h: number, w: number, c: number, d: Float32Array}` — A square of the photo, scaled to n x n (mean of the pixels when reduced); outside the photo: black.
  - `g` `{w: number, h: number, rgb: Uint8ClampedArray}` — photo
  - `sq` `number[]` — [x, y, side] in photo pixels
  - `n` `number` — size wanted
  - `lo` `number` — value given to black (-1 for the face network, 0 for the silhouette)
- **`mysFaceSquares(w, h)`** → `number[][]` — The squares looked at: the whole photo, then squares of its short side, then of half of it.
  - `w` `number` — photo width
  - `h` `number` — photo height
- **`mysFaceRead(T, sq, min)`** → `Array<{s: number, x: number, y: number, r: number, p: number[]}>` — Faces seen in one square: score, box and six points (eyes, nose, mouth, ears), in photo pixels.
  - `T` `Object<number, Object>` — tensors of the network
  - `sq` `number[]` — the square
  - `min` `number` — lowest score kept
- **`mysFaceKeep(all)`** → `Array` — One face per place: the best score first, the others that overlap it are left out.
  - `all` `Array` — faces of every square

### `map.js`

Where each part of a face lies on the grid: 0 the scene (clothes too), 2 the hair, 3 the skin, 4 the eyes, eyebrows and mouth. Built from the points of each face and its silhouette.

- **`mysFaceAxes(f)`** → `Object` — The axes of a face: unit vectors to its left eye side and to its chin, and useful lengths.
  - `f` `{x: number, y: number, r: number, p: number[]}` — face, in grid pixels

[← index.md](index.md) · [detail-2.md →](detail-2.md)

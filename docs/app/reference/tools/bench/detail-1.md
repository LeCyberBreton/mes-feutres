# tools / bench

[Reference](../../index.md) › [tools](../index.md) › [bench](index.md)

### `geometry.js`

Bench: where a flat page lands in the picture (margin, tilt, perspective) and the way back from a pixel to the page.

- **`pageQuad(w, h, g)`** → `number[][]` — The four corners of the page in the picture: the page fills the picture less and less with a margin, is turned by an angle, and gets narrower at the top with perspective (the camera looks at the page from below).
  - `w` `number` — picture width
  - `h` `number` — picture height
  - `g` `{margin?: number, angle?: number, persp?: number}` — margin (fraction of the width), angle (radians), persp (0..0.3, how much narrower the top is)
- **`homography(q)`** → `{fwd: function(number, number): number[], back: function(number, number): number[]}` — The way between the page and the picture (Heckbert's square-to-quadrilateral matrix, and its inverse).
  - `q` `number[][]` — the corners from pageQuad()

### `glyphs.js`

Bench: the numbers printed inside the swatches of a colour chart (a 3 × 5 pixel font, two digits).

- **`FONT`**
- **`onDigit(dx, dy, n)`** → `boolean` — Whether a point of a swatch is on the ink of its printed number.
  - `dx` `number` — horizontal offset from the centre of the swatch, in cells
  - `dy` `number` — vertical offset from the centre, in cells
  - `n` `number` — the number, 0 to 99

### `render.js`

Bench: draws a colour chart as a camera would see it, in linear light: swatches on paper, printing, table, light and shadow.

- **`TABLE`**
- **`smooth(a, b, x)`**
- **`lightAt(L, x, y, w, h)`** → `{k: number[], add: number}` — The light that reaches a pixel, per colour channel: the colour of the lamp, a fall-off across the picture, a vignette, a soft shadow, and the glare added on top.
  - `L` `Object` — cast: [r, g, b]; shade (0..1, darker to the right); vignette (0..1); shadow {k, ang, at, soft}; glare {k, x, y, s}
  - `x` `number` — pixel column
  - `y` `number` — pixel row
  - `w` `number` — picture width
  - `h` `number` — picture height
- **`renderPage(o)`** → `{R: Float32Array, G: Float32Array, B: Float32Array}` — Draws the page into three planes of linear light. The swatch reflects its colour times the paper's; printed lines, a frame, digits and a dark gutter are optional.
  - `o` `Object` — w, h; pw, ph (page size, in page units); paper [r, g, b] sRGB; sw [{x, y, r, hex, n}] in page units; geo (see pageQuad); light (see lightAt); print {lines, frame, digits, spine}; table: 'dark' | 'light'

### `camera.js`

Bench: what the camera does to the light: blur, sensor noise, the colour compression of a JPEG and a lower resolution.

- **`box(a, w, h, r)`** → `Float32Array` — Box blur of one plane (running sums, edges repeated), horizontal then vertical.
  - `a` `Float32Array` — the plane
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — half-size of the box, in pixels
- **`blur(a, w, h, r)`** → `Float32Array` — The lens: three box blurs make a soft, round blur of about the given radius.
  - `a` `Float32Array` — the plane (linear light)
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number` — blur radius in pixels (0 = sharp)
- **`gauss(rand)`** → `number` — Gaussian number (Box–Muller) from a generator.
  - `rand` `function(): number` — uniform generator
- **`chroma420(c, w, h)`** — The 4:2:0 compression of a JPEG: the colour (not the brightness) is kept for blocks of 2 × 2 pixels only.
  - `c` `Float32Array[]` — the three planes in sRGB levels (changed)
  - `w` `number` — width
  - `h` `number` — height
- **`expose(p, w, h, cam)`** → `{data: Uint8ClampedArray, width: number, height: number}` — From the light that reached the sensor to the pixels of the picture.
  - `p` `{R: Float32Array, G: Float32Array, B: Float32Array}` — linear light from renderPage()
  - `w` `number` — width
  - `h` `number` — height
  - `cam` `{blur?: number, noise?: number, chroma?: boolean, lowres?: number, seed?: number}` — blur radius, noise (levels, sigma), JPEG colour compression, lower resolution (block size), seed

### `scenes.js`

Bench: the conditions a chart is photographed in, from a perfect scan to a hurried photo with everything wrong at once.

- **`DEG`**
- **`SCENES`** — The scenes of the bench. Each one says how the page is lit (light), how it lies (geo), what is printed on it (print), the camera (cam), and, when it differs from the others, the paper, the table, the number of swatches (n) and how they are read (exact).

### `palette.js`

Bench: the colours of a chart (real markers of the catalogue, so that the right answer is known) and how the swatches are laid out.

- **`SETS`**
- **`pickMarkers(A, setId, n, rand)`** → `Object[]` — Picks markers of a set whose colours differ from each other by at least 6 (ΔE 2000), at random.
  - `A` `Object` — the application, loaded in Node (tests/unit/loader.js) with its model built
  - `setId` `string` — the set
  - `n` `number` — how many
  - `rand` `function(): number` — uniform generator
- **`chartOf(A, scene, seed)`** → `{sw: Object[], markers: Object[], pw: number, ph: number}` — One page of a scene: the swatches in rows on a 1000 × 700 page, each with the marker it was made from.
  - `A` `Object` — the application, loaded in Node
  - `scene` `Object` — from SCENES
  - `seed` `number` — which page of the scene

### `page.js`

Bench: one photographed chart with its right answer, and the reading of it by the application.

- **`W`**

[← index.md](index.md) · [detail-2.md →](detail-2.md)

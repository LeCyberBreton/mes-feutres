# js / film

[Reference](../../index.md) › [js](../index.md) › [film](index.md)

### `marker.js`

Video of a page: the marker that colours, and the row of markers under the page.

- **`FILM_LOOK`** — The colours and the letters of the video (always light, whatever the theme).
- **`filmRound(g, x, y, w, h, r)`** — Draws a rounded rectangle, filled.
  - `g` `CanvasRenderingContext2D` — where
  - `x` `number` — left
  - `y` `number` — top
  - `w` `number` — width
  - `h` `number` — height
  - `r` `number|Array<number>` — radius
- **`filmPen(g, x, y, hex, a)`** — Draws the marker, its tip on a point.
  - `g` `CanvasRenderingContext2D` — where
  - `x` `number` — the tip
  - `y` `number` — the tip
  - `hex` `string` — its colour
  - `a` `number` — its opacity
- **`filmRow(g, y, list, rank, up, a)`** — Draws the row of markers: those already used in full colour, the current one raised, and « Feutre 12 sur 30 ».
  - `g` `CanvasRenderingContext2D` — where
  - `y` `number` — its top
  - `list` `Array<string>` — the colours, in the order of the video
  - `rank` `number` — the current marker (-1 before the colouring)
  - `up` `boolean` — whether the current one is raised
  - `a` `number` — opacity of the row

### `parts.js`

Video of a page: the sentence above the page, the photo that a line turns into a page, and the last picture.

- **`filmCaps(n)`** → `Array<Array>` — The sentences above the page: text, start and end (s).
  - `n` `number` — how many markers
- **`filmCaption(g, t, y, caps)`** — Draws the sentence of the moment, which slides in and fades out.
  - `g` `CanvasRenderingContext2D` — where
  - `t` `number` — the time (s)
  - `y` `number` — its line
  - `caps` `Array<Array>` — see filmCaps
- **`filmScan(g, t, b, photo)`** — Draws what is left of the photo under the line that comes down, and the line.
  - `g` `CanvasRenderingContext2D` — where
  - `t` `number` — the time (s)
  - `b` `{x: number, y: number, w: number, h: number}` — where the page lies
  - `photo` `HTMLCanvasElement` — the photo
- **`filmEnd(g, t, b, photo, icon)`** — Draws the end: the name of the app under the page, then the photo in the corner of the page.
  - `g` `CanvasRenderingContext2D` — where
  - `t` `number` — the time (s)
  - `b` `{x: number, y: number, w: number, h: number}` — where the page lies
  - `photo` `HTMLCanvasElement` — the photo
  - `icon` `?HTMLImageElement` — the icon of the app, when it could be read

### `scene.js`

Video of a page: one frame of it, from its number.

- **`filmPaint(sol, plan)`** → `{cv: HTMLCanvasElement, upto: function(number)}` — The sheet that is coloured: the pixels are added frame after frame, and taken away when the video starts again.
  - `sol` `Object` — the solution
  - `plan` `Object` — see filmPlan
- **`filmScene(res, img)`** → `Promise<{cv: HTMLCanvasElement, draw: function(number), frames: number}>` — Prepares the video of a page.
  - `res` `{svg: string, sol: Object, palette: Array}` — the result of the calculation
  - `img` `CanvasImageSource` — the photo

### `sheet.js`

Layer kind « film »: the video of a page (a question first, since it shows the solution, then the making of it, then the file to share or to save).

- **`filmHTML(p)`** → `string` — What the sheet shows under the picture, at each step: ask, busy, done, fail.
  - `p` `Object` — props: step, can (the file can be shared), play
- **`filmGo(L)`** → `Promise<void>` — Makes the video, its frames shown as they come; closing the sheet stops the work.
  - `L` `Layer` — the sheet
- **`filmCan()`** → `boolean` — Whether this browser can hand a video to the apps of the phone.
- **`filmPlay(L)`** — Plays the video again in the sheet, from the frames themselves, until its end or the next touch.
  - `L` `Layer` — the sheet

### `kind.js`

The sheet « film » and its buttons put in place: when the page starts, or when video.js arrives.

- **`ACT.filmgo(t, L)`** — Makes the video.
- **`ACT.filmplay(t, L)`** — Plays the video again, or stops it on its last picture.
- **`ACT.filmsave(t, L)`** — Saves the video as an MP4 file.
- **`ACT.filmshare(t, L)`** — Hands the video to the apps of the phone (or saves it where they cannot take it).


[← detail-1.md](detail-1.md)

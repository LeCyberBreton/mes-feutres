# Mystery page: straightening the photo

[Documentation](../index.md) › [Architecture](index.md) › [Mystery page](mystery.md)

Before the page is made, a photo taken at an angle can be straightened, or framed with the
proportions of an A4 sheet.

## The four corners (`mystery/warp/`)

`mysHomog` solves the 8 x 8 system of the homography from the rectangle to four corners (top
left, top right, bottom right, bottom left); `mysWarpSize` takes the longer of each pair of
opposite sides; `mysWarp` reads every pixel with bilinear interpolation. `mysAutoQuad` proposes
the corners of a picture on a plain background: background = the most frequent 16-level colour
of the outer ring (a median fails when the picture touches two edges), mask of pixels more than
40 away, closing and opening, largest blob over 20 % of the photo, corners = extremes of x + y
and x - y. It returns null when nothing stands out.

## The screen (`projects/page-a4-warp*.js`)

`page-a4-warp.js` shows the photo with four handles, the outline and a shade outside it,
proposes the automatic corners, and replaces the photo of the page by the straightened picture
(read at 2400 px, written at 2000 px at most). `page-a4-warp-wire.js` wires the pointer events,
so mouse, finger and pen all work.

## Free corners or A4 proportions (`page-a4-warp-lock.js`)

The step has three modes (`wmode`, chosen by the action `pawmode`): `free` (the four corners
move one by one), `a4p` and `a4l` (`PA_WMODE`, width over height 210/297 and 297/210). In an A4
mode the corners form a rectangle of the photo with locked proportions:

- `paRectFit` turns any corners (found, whole photo, the previous mode) into the largest such
  rectangle centred in their box;
- `paRectDiag` projects the pointer on the diagonal from the opposite corner, which stays fixed,
  and clamps it so the zone stays inside the photo and keeps at least 8 % of its smaller side;
- `paRectMove` moves the zone from where the drag started, without leaving the photo.

The geometry is done in photo pixels, so the diagonal is the one seen on screen. In an A4 mode
the outline takes pointer events (a drag from inside moves the zone); the handles always come
first. The picture straightened in an A4 mode has the exact ratio, and the page takes the
matching orientation (`orient`).

Tests: `tests/unit/mystery-warp.test.js`, `tests/unit/projects-warp-lock.test.js`,
`tests/e2e/test_page_a4_warp.py`, `test_page_a4_warp_fit.py`, `test_page_a4_warp_lock.py`.

## Next

[Precise and stained glass](mystery-ink.md) · [Mystery page](mystery.md)

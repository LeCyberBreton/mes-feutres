# Video of a page

[Documentation](../index.md) › [Architecture](index.md) › [Page projects and sharing](projects-a4.md)

A page of « Ma photo mystère » becomes a vertical MP4 of twelve seconds: the photo turns into the numbered page, which colours itself marker by marker. Code: `src/js/film/` (`film…`) and the button, `src/js/projects/page-a4-film.js`.

## What it must do

- WHEN the page is ready and the browser has `VideoEncoder`, the result shows « Vidéo »; otherwise, no button. It also waits for the sharing out of the markers (« Par taille »).
- WHEN the sheet opens, it says that the video shows the solution, before anything is drawn.
- WHEN the sheet is closed during the work, the work stops; the page to colour is untouched.
- IF the browser refuses or stops the encoder (app sent to the background), THEN a message and « Réessayer » show.
- IF `video.js` cannot be fetched the first time, THEN the app says that it needs a connection.
- **Personal data**: the photo is read in memory, on the device; nothing is sent or kept. The video leaves the device only when the person shares it.
- **Abuse**: no entry other than the page just computed, so no new entry to check.
- **Out of scope**: sound, choice of the length, video from a saved project (the project does not keep the photo).

## How it is made

| File | Role |
|---|---|
| `time.js` | size (1080 × 1920, 30 frames/s, 12 s), moments, place of the page whatever its shape |
| `layers.js` | the outlines and the numbers of the SVG as two pictures; the spot with the most numbers, shown up close |
| `plan.js`, `track.js` | the frame at which each pixel is coloured (order of the legend, light to dark; paper takes no time) and the path of the marker |
| `marker.js`, `parts.js`, `scene.js` | one frame, from its number: the same function draws the video and « Revoir » |
| `encode.js` | WebCodecs, H.264 at 12 Mbit/s; the first profile the browser accepts among four |
| `mp4.js` | the MP4 file around the frames |
| `sheet.js`, `kind.js` | the sheet « film » and its buttons |

- The security policy forbids `<video>` on a `blob:` address, so the sheet plays the frames again on its canvas instead of the file. The policy did not change.
- The screen lock is the one of the page under the sheet (`KINDS.pa.awake`), held until everything is closed.
- During the work only the bar moves: a sheet drawn again at each step would lose the touch on « Interrompre ».
- Sharing needs a fresh touch: it is a button, never automatic.

## Loading

On the public site, the folder is the file `video.js` (`window.__FILM`), a function that receives the names of the page it uses (list in `tools/buildlib/sources/parts.py` and in `page-a4-film.js`: keep both the same). The service worker keeps it (`KEEP`) once used.

## Next

[Page projects and sharing](projects-a4.md) · [Build and offline use](build-and-pwa.md)

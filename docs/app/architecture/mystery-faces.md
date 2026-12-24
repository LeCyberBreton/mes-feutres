# Faces mode

[Documentation](../index.md) › [Architecture](index.md) › [Mystery page](mystery.md)

`preset: 'face'` (« Visages » on the screen) gives the faces of a photo their colours and details first,
then what is left to the scene. Folder `src/js/mystery/face/`. It finds where a face is, never who it is;
nothing leaves the device.

## Stages it replaces

`mysKit` (config.js) returns the replacements when the folder is there; `mysRun` uses them. Without a
face in the photo only the first one runs, and the page is made as any other.

| Stage | What it does |
|---|---|
| `ink` | `mysFaceFind`: BlazeFace on the whole photo, then on overlapping squares (score 0.75 or more). `mysFaceMap`: silhouette of each person (Selfie Segmentation on a square around the head, then a guided filter), cut into skin, hair, and eyes, eyebrows and mouth, from the points of the face and the median colours of its own cheeks and hair. |
| `smooth` | Strong on the scene (at half size), light on skin and hair, nearly none on eyes and mouth. |
| `palette` | `mysFaceClass` finds the eyes, and the teeth and white of the eyes (light, nearly colourless points there, compared with the skin of the same person); `mysFaceLook` marks the iris, the pupil and the reflection of the light (white paper, no number); `mysFaceSoft` keeps 80 to 100 % of the relief of the skin, less when the light is hard; `mysFaceFirst` keeps markers for them. Then a greedy choice in two rounds: faces first (up to 60 % of the colours, 1.2 CIEDE2000 apart at least), then the scene (3 apart since 2.47, 5 before: on seven photos with gel and acrylic, error of the scene 3.9 → 3.75, steps in smooth areas 7.8 → 7.0, 4 % more zones, skin unchanged), which may reuse the markers of the faces. |
| `assign` | Faces and scene each use their own list. A marker in both is listed twice until the merge ends, so the outline of a face stays even on a wall of the same colour. |
| `merge` | Face: `mysFaceCells` cuts the smoothed photo in small cells of Lab, `mysFaceJoinZones` joins them, the least visible loss first (error added per millimetre of line saved, eyes and teeth weighing 8 to 10 times more than skin), then `mysFaceMark` chooses all the markers together: close to the colour of the zone and as different from its neighbours as the photo is. `mysFaceGrow` lets an eye or teeth zone too small for its number grow by up to 0.4 mm. Then the usual merge, so that every zone holds its number, and the markers once more. Scene zones are at least five times larger, with larger digits. |

## Why the zones do not come from the markers

The first version labelled each pixel with its closest marker, like the other modes. Two neighbouring
shades of skin could then get an orange and a green-grey marker, both « close »: the mean colour error was
as good as Ultra's while the skin looked stained. The mean error does not see this; what shows it is the
strength of the steps between patches compared with the photo (total variation after a 0.35 mm blur).

## Networks

`net.js`, `ops.js`, `ops2.js`, `mix.js`: eleven operations on typed arrays, no dependency. Layers and
weights: `src/data/faces/*.json`, made by `tools/faces/convert.py` from the TensorFlow Lite files
(terms: `THIRD-PARTY.md`). Weights are on 8 bits, one scale per output.

## Loading

On the public site the folder is not in the page: the build writes it in `visages.js` as a text
(`window.__FACES`). `paFaceLoad` loads it at the first calculation, `paWorkerSource` adds it to the
Worker, and the service worker keeps it (`KEEP`). The zip holds it in the page. If no
Worker can start on the public site, the page is made without the faces.

## Eyes and skin

- Iris: the dark disc with the lightest sides near each eye point, about a tenth of the distance
  between the eyes. 15 irises out of 16 found on eight portraits; the one missed looks sideways into
  the shadow of the hair.
- The pupil is always drawn darker than the iris, with room for its number; a reflection in the middle
  of the pupil moves to its edge. No reflection in the photo: none on the page.
- The catalogue has 31 flesh colours in gel and 48 in acrylic: two ranges together give softer skin
  (steps between neighbouring tones 8 instead of 10 CIEDE2000 on the test portrait).

## Limits

- A face smaller than about 7 % of the short side of the photo is not found; under 35 mm on the
  page it has no room for details, and the result says so.
- Full profiles, masks and faces seen from behind are often missed.
- Checked on nine photos (26 faces, light and dark skin, glasses, three-quarter views): all found, no false one.
- The « scene » bands of several Workers (see [speed](mystery-speed.md)) are not used by this mode.

# The bench

[Documentation](../index.md) › [Architecture](index.md)

How well does the [photo reader](photo-reader.md) read a chart that was photographed in bad conditions? The bench answers with numbers. It draws charts, « photographs » them in many conditions, runs the real reader on the pictures and compares what it found with what it knows is printed. Code: [`tools/bench/`](../reference/tools/bench/index.md), run with Node only.

> **Honest limit.** The pictures are **simulated**, not taken with a phone. The bench catches a reader that gets worse and shows which conditions break it; it does not say how the app behaves on your table with your lamp. Real photographs remain to be tried by hand.

## What is simulated

A chart (`palette.js`) of 12 or 24 real markers of the catalogue is drawn as a page (`render.js`), in **linear light**, then photographed (`camera.js`).

| Layer | Conditions (`scenes.js`) |
|---|---|
| light | a yellow or bluish lamp, a fall-off with vignette, the soft shadow of a hand, the glare of a window on glossy paper |
| geometry | a tilted page, a page seen from below (perspective), a small page on a dark or a pale table (`geometry.js`) |
| print | digits in the swatches, printed lines and a frame, the dark gutter of a book (`glyphs.js`) |
| camera | blur, sensor noise, the 4:2:0 colour compression of a JPEG, a small picture blown up |
| paper | white or yellowed |

22 scenes go from a perfect scan to « hurried »: everything wrong at once. The ground truth is exact: every swatch's place and the marker it was made from.

## What is measured (`score.js`)

| Measure | Meaning |
|---|---|
| `found` | share of the swatches found, within 0.6 of a radius of the right place |
| `false` | detections that are not a swatch, per page |
| `dE avg`, `dE p95` | CIEDE2000 between the colour read and the marker's real colour |
| `top1`, `top3` | the right marker is the nearest, or among the three nearest (an equivalent one, closer than 0.8, counts) |
| `order` | share of pages read in the order of the page |

## Running it

| Command | Does |
|---|---|
| `node tools/bench/run.js --pages 4` | the table of every scene (about 1½ minutes) |
| `node tools/bench/run.js --only hurried,glare --json` | some scenes, as JSON |
| `python3 tests/run.py bench` | one page per scene, compared with `thresholds.json` (about 30 s); exit code 1 if a limit is broken |

`thresholds.json` holds the limits: `default` and, for the harder scenes, their own (`glare`, `hand-shadow`, `phone`, `hurried`). They are **guards**, set a little under the measured results so that a regression shows and noise does not: lower one only with a reason.

## What it showed

- A **page on a table** (under about 45 % of the picture) was read as nothing: the page was taken for a hole of the table and filled. Holes are now filled only when under 2 % of the picture.
- A **grainy photo in a dim light** was read as covered with ink. The reader now measures the noise on the paper and raises its thresholds to match (`detNoise`); a clean photo is unchanged.
- **Glare and a hard shadow** across a swatch still give a wrong colour without any warning: in the simulation, one swatch in twenty is more than 4 ΔE off, and under a glare more than 10. Dark swatches in a very noisy photo are the ones missed first.

## Rules for changes

- A change of the reader is followed by `python3 tests/run.py bench`. A scene that gets worse is explained in the commit, not hidden by loosening its limit.
- A new condition is a new entry of `SCENES` (a name, a sentence, the parameters), with its limits when it is hard.
- Pictures are seeded: the same page on every run, so a result never flickers.

## Next

[Photo reader](photo-reader.md) · [Tests](../guidelines/tests.md)

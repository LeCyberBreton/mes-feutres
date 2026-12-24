# Tests

[Documentation](../index.md) › [Guidelines](index.md)

Four kinds of tests, from the fastest to the most complete. The tests are part of the repository and follow the same rules as the code (headers, `index.json`, at most 100 lines per file).

## Running them

| Command | Runs | Needs |
|---|---|---|
| `python3 tests/run.py` | unit and structure tests (seconds) | Python 3, Node 20 or later |
| `python3 tests/run.py unit` | the unit tests only | Node |
| `python3 tests/run.py structure` | the rules of the code base, the build, the icons | Python 3, Pillow for the icons |
| `python3 tests/run.py e2e` | end-to-end tests in Chromium | Playwright, and its Chromium or `CHROME_PATH` |
| `python3 tests/run.py bench` | the [bench](../architecture/bench.md): the photo reader on simulated photographed charts, within `tools/bench/thresholds.json` (half a minute) | Node |
| `python3 tests/run.py all` | everything | all of the above |

The exit code is 0 when everything that ran passed. The end-to-end tests are skipped, not failed, when Playwright or Chromium is missing (`pip install playwright`, then `playwright install chromium`). When the variable `CHROME_PATH` is set, they use the Chrome or Chromium it points to instead of the one Playwright downloads: `CHROME_PATH=/usr/bin/google-chrome python3 tests/run.py e2e`. One end-to-end file: `python3 -m unittest discover -s tests/e2e -t tests/e2e -p "test_update.py"`.

## Unit tests (`tests/unit/`, Node)

- One file per area and topic: `<area>-<topic>.test.js` (`detect-exact`, `projects-confidence`, `data-merge`…), written with `node:test` and `node:assert/strict`.
- `loader.js` loads the application the way the build assembles it, without the start-up and the global listeners (`boot/`, `ui/events/`), and returns a scope: `A.name` reads any top-level name, `A.set('name', value)` replaces one (to stub a function or to put a state in place). `dom-stub.js` gives the minimal DOM the code needs.
- `synth.js` builds pictures without any file: `photo` (paper, swatches, light cast, shade, noise), `flat`, `digital`, `grid`, plus `rgbOf` and `srgbToLin`; `synth-strokes.js` draws strokes of felt-tip on paper. Noise is seeded, so a test never flickers.

```js
const test = require('node:test');
const assert = require('node:assert/strict');
const { load } = require('./loader');
const A = load();

test('a project without a mode was read with the automatic white balance', () => {
  assert.equal(A.pjMode({}), A.PJ_MODE.AUTO);
});
```

## Structure tests (`tests/structure/`, Python)

They check the rules of the code base, not the behaviour: sizes, headers, indexes, JSDoc, no inline CSS, translations, repository hygiene, the build, the icons, the documentation. See the [rules at a glance](index.md). `helpers.py` gives `ROOT`, `walk()`, `read()` and `line_count()` to write a new one.

## End-to-end tests (`tests/e2e/`, Playwright)

`build_site.py` builds the public site into a temporary folder, `server.py` serves it on a local port, and `helpers.AppCase` opens Chromium on it with an empty storage. The tests drive the real page: start-up, a collection, backup and restore, a project from a photo, the update banner. Keep them to user journeys; leave details to unit tests.

## What to test, and when

| You did | Add |
|---|---|
| a new function with logic | a unit test of its result, including the edge cases (empty, hostile, old data) |
| a new file or folder | nothing, the structure tests apply; list it in its `index.json` |
| a new screen or flow | a journey in `tests/e2e/` |
| a new saved field | unit tests of the patch, the backup and the merge, and the default for old data |
| a fix | a test that fails without the fix |

## Habits

- Name a test as a sentence that says the behaviour (« a project without a mode was read with the automatic white balance »).
- A test never touches the network, the clock or the person's data: use synthetic pictures and invented collections, never `seed_stock.json`.
- Run `python3 tests/run.py all` before publishing, and look at the screens in both themes and both languages.

## Next

[Documentation](documentation.md) · [Reference of `tests/`](../reference/tests/index.md)

# New feature checklist

[Documentation](../index.md) › [Guidelines](index.md)

The steps to add something without breaking the rules. Tick them in order; the tests tell you what you forgot.

## 1. Decide where it lives

- Is it **logic** (colours, pixels, text, money)? Put it in a folder that does not touch the page (`color/`, `detect/`, `model/`) so it can be tested alone.
- Is it **a screen**? A new kind in `ui/<screen>/` (or its own folder if it is a feature, like `projects/` or `tour/`).
- Is it **data to save**? Read [data model](../architecture/data-model.md) first.
- Name a prefix for its functions (`xy…`) so that names stay unique in the shared scope.

## 2. Write the code

1. Create the files (at most 100 lines each) with the licence lines and `/** @file … */`.
2. List each file in its folder's `index.json`, in build order (a folder in its parent's, with a `/`). A new top-level folder of `src/js/` goes in `src/js/index.json` at the right layer.
3. Document every function, constant and handler (JSDoc, `@param`, `@returns`).
4. Change data only through `change(patch)` or `changeU(patch, message)`.
5. For a screen: register `KINDS.name = { draw, update, close? }`, write markup with `data-act`, `data-in` and `data-r`, redraw with `setR()`, and open it with `openLayer('name', props)`.
6. For a click or a field: add handlers to `ACT` or `IN` in `ui/actions/` (or next to the feature), with a name that no one else uses.
7. Escape what you insert (`esc()`), translate what you show (`T()`).

## 3. Style it

- Rules in `src/css/<part of the app>/`, with the tokens; both themes; no `style` attribute (see [CSS](css.md)).
- A colour of the collection is `cc(hex)`; a computed size or position is `dynPct()`.
- Check light and neon themes, narrow screens (about 340 px) and « reduce motion ».

## 4. Texts

- Every visible sentence is `T('…')` in French; add the English to `src/data/i18n/en/<theme>.json`; run `python3 tools/check_i18n.py`.
- Update the user guide in both languages (`ui/help/text-fr*.js`, `text-en*.js`) if people can see the feature.
- Add a step to the tour (`tour/steps.js`) only for a main control.

## 5. Saved data

If the feature saves something:

- Describe it in `types/state.js` and in [data model](../architecture/data-model.md).
- Give it a default for data saved before (old backups must still open).
- If it is a new section of `S`, add it to `norm()` and to `MG_KEYS` (what a backup can bring over), and make `backupSummary` and `mergePlan` cope with it.
- Add deletion as a flag, never by removing keys.

## 6. Tests

- A unit test for every function with logic, in `tests/unit/<area>-<topic>.test.js`, with the edge cases (empty, hostile, old data).
- An end-to-end journey in `tests/e2e/` when the feature is something a person does.
- Run `python3 tests/run.py all` (see [tests](tests.md)).

## 7. Documentation

- Run `python3 tools/make_docs.py` and commit the reference pages.
- Update the page of [architecture](../architecture/index.md) that describes the area, and the table of [guidelines](index.md) if you added a rule.
- Add the entry to `CHANGELOG.md` and `CHANGELOG.fr.md`; update `README.md` and `README.fr.md` if the feature is a headline.

## 8. Before you publish

Follow [privacy and release](privacy-and-release.md): no personal data, version raised, everything green, built and looked at.

## Common mistakes

| Symptom | Cause |
|---|---|
| `test_indexes`: « not listed » | a new file is missing from its `index.json` |
| `test_jsdoc`: a name twice | the same top-level name in two files: add the feature prefix |
| `test_no_inline_css` | a `style` or `.style` in JavaScript: use a helper of `ui/css/` |
| `check_i18n`: missing or unused | the French changed in the code but not in the JSON file |
| a `const` is « not defined » at start-up | it is used by a file that comes before it in the build order |
| `test_documentation`: out of date | run `python3 tools/make_docs.py` |

## Next

[Guidelines](index.md) · [Architecture](../architecture/index.md)

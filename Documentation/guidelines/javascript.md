# JavaScript

[Documentation](../index.md) › [Guidelines](index.md)

How JavaScript is written here. Checked by `test_jsdoc`, `test_headers` and `test_no_inline_css`; the reference pages are generated from the comments.

## Shape of a file

```js
/* SPDX-License-Identifier: AGPL-3.0-only */
/* Mes feutres — Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres */
/**
 * @file What the file is for, in one sentence.
 */

/**
 * What the function does, in a sentence that a newcomer understands.
 * @param {string} key - what the parameter is
 * @param {Object} [opt] - optional parameters are written in brackets
 * @returns {boolean} what comes back
 */
function pjCanDo(key, opt) { … }
```

## What must be documented

- **Every top-level function, `const`, `let` and handler** has a JSDoc block above it with a description of at least eight characters.
- **Every parameter** of a function has an `@param` line (properties such as `opt.max` are optional to list). Add `@returns` whenever there is a value.
- **Handlers** are written as `Object.assign(ACT, { name(t, L, e) { … } })` (or `IN`), with a one-line `/** … */` above each method. The comment says what the click does for the person.
- **Shapes of objects** are `@typedef` blocks in `src/js/types/` (no code there).
- Inline comments explain *why*, never what the next line does.

## One shared scope

All the files become one script, so:

- **Top-level names are unique** in the whole application, functions and constants alike. Prefix the names of a feature (`det…`, `pj…`, `dyn…`) to stay clear of the others.
- **Handler names are unique per registry**: two `ACT.open` would silently replace each other.
- A top-level statement that runs while loading (a `const`, `Object.assign(ACT, …)`, `document.addEventListener`) may only use what comes **earlier** in the `index.json` order. A function body may use anything.
- Start-up (`boot()`) is the last file; nothing after it runs.

## How the code is organised

- **Pure first.** Put logic in functions that take values and return values (`color/`, `detect/`, `model/`, `pjRows`, `pjConfidence`). They are easy to test in Node and never touch the page.
- **One way to change data**: `change(patch)` or `changeU(patch, message)`. Never assign to `S` or to a part of it outside `data/`.
- **One way to wire the screen**: `data-act` / `data-in` attributes and the `ACT` / `IN` registries. Do not attach a listener to each element; do not write `onclick=`.
- **One way to redraw**: `KINDS[kind].update(L)` with `setR()` on `data-r` regions; `renderAll()` is called by `change()`.
- **Escape what is inserted in markup**: `esc(text)` for every value that comes from the person, a backup or a project; `T('…')` for every visible sentence.
- **Guard the platform**: `localStorage`, `navigator.*`, the clipboard and the service worker can throw or be missing; wrap them in `try/catch` and degrade without a message when the feature is optional.
- **Distrust files**: a backup or a typed value goes through `parseBackup`, `isHex`, `parseSpec` and `unsafeKey` before it reaches the state.

## Style

- Two spaces, single quotes, semicolons, `const` unless the value changes, arrow functions for one-line helpers, `function` for the rest.
- Short functions; a long one is split into named steps (see `detect/`).
- No third-party library and no build tool: the page is self-contained, and even the PDF is written by hand (`exporters/pdf/`).
- No `eval`, no `document.write`, no `innerHTML` with unescaped text, no `window.` globals added by hand.
- Code that exists only in pages that run by themselves (service worker, history, update banner) is between `//#STANDALONE` and `//#END`, on lines of their own.

## Checking

```text
python3 tests/run.py structure   names, comments, sizes, no inline CSS
python3 tests/run.py unit        behaviour of the functions
python3 tools/make_docs.py       refresh the reference after a comment changed
```

## Next

[CSS](css.md) · [Tests](tests.md) · [Reference of `js/`](../reference/js/index.md)

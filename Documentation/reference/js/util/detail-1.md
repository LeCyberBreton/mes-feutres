# js / util

[Reference](../../index.md) › [js](../index.md) › [util](index.md)

### `html.js`

HTML escaping, used by every template string that inserts a text.

- **`esc(s)`** → `string` — Escapes a value for HTML text or attributes; null and undefined give an empty string.
  - `s` `*` — the value

### `object.js`

Plain-object helpers: deep clone, type test and the guard against hostile property names.

- **`clone(o)`** → `*` — Deep copy of a JSON-compatible value.
  - `o` `*` — the value
- **`isObj(v)`** → `boolean` — True for a plain object (not null, not an array).
  - `v` `*` — the value
- **`unsafeKey(k)`** → `boolean` — True for property names that would reach the object prototype if a hostile backup used them: never followed, never copied.
  - `k` `string` — property name

### `text.js`

Text helpers: accent-insensitive folding for searches and French / English plurals.

- **`fold(s)`** → `string` — Lower-cases a text and removes its accents, for accent-insensitive searches.
  - `s` `*` — the text
- **`plural(n, a, b)`** → `string` — A count with its noun: "1 feutre", "3 feutres" (English: only 1 is singular; French: 0 and 1).
  - `n` `number` — the count
  - `a` `string` — singular noun
  - `b` `string` — plural noun

### `id.js`

Random short identifiers for the things the user creates (sets, products, projects).

- **`RID_SEEN`** — Identifiers already given in this session: a new one is never one of them.
- **`rid()`** → `string` — A new short random identifier ("u" + time + random) for something the person creates; unique within the session (two calls in the same millisecond cannot give the same identifier).

### `time.js`

Time helpers: sleep() and the local date stamp used in file names.

- **`sleep(ms)`** → `Promise<void>` — A promise that resolves after a delay.
  - `ms` `number` — milliseconds
- **`stamp()`** → `string` — Today's date where the person is (not UTC) as YYYY-MM-DD, used in file names.

### `number.js`

Number helpers: rounding to cents and locale-aware formatting.

- **`r2(n)`** → `number` — Rounds to two decimals.
  - `n` `number` — the number
- **`fmtNum(n, group)`** → `string` — Formats a number with two decimals in the language's style (1 234,50 or 1,234.50).
  - `n` `number` — the number
  - `group` `boolean` — false removes the thousands separator
- **`fmt1(n)`** → `string` — Formats a number with one decimal in the language's style (2,1 or 2.1).
  - `n` `number` — the number

### `url.js`

Web address helper: the host name shown on a shop link.

- **`hostOf(u)`** → `string` — Host name of a web address without "www.", or the text itself when it is not an address.
  - `u` `string` — web address


[← index.md](index.md)

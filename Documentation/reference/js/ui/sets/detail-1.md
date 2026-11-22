# js / ui / sets

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [sets](index.md)

### `strip.js`

A short row of colour spots that stands for a set.

- **`stripHTML(set, n)`** → `string` — A row of small colour spots sampled along a set, so that a set can be recognised in a list.
  - `set` `MarkerSet` — the set
  - `n` `number` — how many spots

### `delete.js`

Layer kind « delset »: the sheet that asks twice before a set leaves the collection.

- **`delFactsHTML(set, t)`** → `string` — What the person is about to lose, as a short list: where the set disappears from, what is kept aside, which projects are touched and whether the product goes too.
  - `set` `MarkerSet` — the set
  - `t` `Object` — its counters (setStats)
- **`delBodyHTML(set, ok)`** → `string` — The body of the sheet: the set, what goes with it, the box to tick and the two buttons. The red button stays off until the box is ticked.
  - `set` `MarkerSet` — the set
  - `ok` `boolean` — the box is ticked

### `gone.js`

Layer kind « gone »: the sets taken out of the collection, each with a button to put it back.

- **`goneRowHTML(s)`** → `string` — One removed set: its colours, its name, its product and the button that puts it back.
  - `s` `MarkerSet` — a set from goneSets()

### `buy.js`

What to do with a set you do not have when one of its markers is suggested: put it on the shopping list, or say you have it.

- **`openBuyMenu(set)`** — Opens the menu of a set you do not have: add it to the shopping list (or take it off) or put it back in the collection.
  - `set` `MarkerSet` — a set from goneSets()

### `actions.js`

Handlers of the sheets that remove a set and put it back.

- **`IN.delok(el, e)`** — The box of the confirmation sheet: ticking it switches the red button on, unticking it off.
- **`ACT.delask(t)`** — Opens the confirmation sheet for a set (data-set).
- **`ACT.delgo(t, L)`** — Takes the set out of the collection, once the box is ticked; with undo.
- **`ACT.gone()`** — Opens the list of the removed sets.
- **`ACT.gbuy(t)`** — A marker of a set you do not have was touched (data-set): opens the purchase menu of that set.
- **`ACT.wbought(t)`** — A set to buy was bought (data-set): it goes back into the collection, with undo.
- **`ACT.wlink(t)`** — Opens the form of the shop link of a set to buy (data-set).
- **`ACT.gorest(t)`** — Puts a removed set back (data-set), with undo.


[← index.md](index.md)

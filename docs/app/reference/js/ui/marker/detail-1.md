# js / ui / marker

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [marker](index.md)

### `near.js`

The « Couleurs proches » / replacement block of a marker card.

- **`nearHTML(m)`** → `string` — Similar colours in all the sets; for an épuisé marker, the ones you still have.
  - `m` `Marker` — the marker (see mInfo)

### `note.js`

The note box of a marker card.

- **`noteHTML(m)`** → `string` — The note box of a marker card. It has a region of its own, built once per marker, so a refresh never interrupts typing.
  - `m` `Marker` — the marker (see mInfo)

### `prices.js`

The card « Où l'acheter » of the marker sheet: the price and the link of the marker at each supplier.

- **`supPriceText(pr)`** → `string` — A price as typed in the field: the decimal separator of the language, nothing when there is no price.
  - `pr` `number` — the price, 0 for none
- **`supGoHTML(q)`** → `string` — The button that opens the link of a supplier, or the same button off when there is no link.
  - `q` `Object` — a quote from supQuotes()
- **`supBestHTML(q)`** → `string` — The mark « Meilleur prix » of the cheapest supplier, nothing for the others.
  - `q` `Object` — a quote from supQuotes()
- **`supRowHTML(q, key)`** → `string` — One supplier of the card: its name, the cheapest mark, the switch « Vendu ici », the price field (with the currency), the link field and the button that opens it. A price that comes from the set, not from the marker, is shown muted; a supplier that does not sell the marker has a sentence instead of the fields.
  - `q` `Object` — a quote from supQuotes()
  - `key` `string` — the marker key
- **`supSectionPatch(L, m)`** — Brings the card up to date without replacing the fields: the values of the fields that have no focus, the cheapest mark, the buttons that open the links and the notes. What is being typed stays, and a field that is about to get the focus is never taken away.
  - `L` `Layer` — the marker sheet
  - `m` `Marker` — the marker
- **`supSectionHTML(m)`** → `string` — The card « Où l'acheter » of a marker: a line for each supplier, a button to make the same price for the whole set, a button to manage the suppliers.
  - `m` `Marker` — the marker
- **`supSectionDraw(L, m)`** — Draws the card « Où l'acheter » in the marker sheet: replaced when the marker, the list of suppliers or the suppliers that do not sell it change, otherwise brought up to date in place (see supSectionPatch).
  - `L` `Layer` — the marker sheet
  - `m` `Marker` — the marker


[← index.md](index.md)

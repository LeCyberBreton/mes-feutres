# js / ui / prices

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [prices](index.md)

### `kind.js`

Layer kind « sup »: the list of suppliers, which the person edits (a supplier is a shop or a site, not a brand).

- **`supLineHTML(s)`** → `string` — One line of the list: the name, the site and how many prices it holds, a tap edits it.
  - `s` `Object` — a supplier from supList()
- **`supOpen()`** — Opens the sheet of suppliers; the prices and links of the shopping list kept per set are first given to a supplier « Ma boutique » (once).

### `forms.js`

The forms of the suppliers: add or edit one, and give the same price to a whole set.

- **`openSupForm(id)`** — Opens the form that adds a supplier (no id) or edits one.
  - `id` `string` — the supplier to edit
- **`supEg()`** → `string` — An example of price in the language of the page, for the error messages.
- **`supSetRec(setId, sid)`** → `{pr: number, ln: string}` — The price and the link that one supplier gives to a whole set (S.k.h), checked.
  - `setId` `string` — the set
  - `sid` `string` — the supplier
- **`openSupSet(set)`** — Opens the form that gives one supplier's price and link to a whole set (the markers that have their own price at that supplier keep it). The fields show what the chosen supplier already gives the set; emptied, they take the price of the set away.
  - `set` `MarkerSet` — the set

### `actions.js`

Handlers of the suppliers: the list, the forms, and the price and link fields of the marker sheet.

- **`supSave(key, sid, part)`** — Saves the price or the link of a marker at a supplier, keeping the other half of the record.
  - `key` `string` — the marker key
  - `sid` `string` — the supplier id
  - `part` `{pr?: number, ln?: string}` — what changes
- **`supDone(el)`** — After a price or a link was saved: the cheapest mark and the buttons that open the links are brought up to date in place (the fields are not replaced).
  - `el` `Element` — the field that was saved
- **`ACT.supmanage()`** — Opens the list of suppliers.
- **`ACT.supadd()`** — Opens the form that adds a supplier.
- **`ACT.supedit(t)`** — Opens the form that edits a supplier.
- **`ACT.supno(t)`** — The switch « Vendu ici » on the marker card: off, the supplier never gets this marker (its own price and the price of the set no longer count); on again, the price of the set is back.
- **`ACT.supset(t, L)`** — Opens the form that gives the same price to the whole set of the open marker.
- **`ACT.supdel(t, L)`** — Deletes the supplier of the open form (its prices stay and come back with it; « Annuler » puts it back).
- **`IN.supprice(el)`** — The price field of a supplier on the marker sheet: saved when the field is left; a text that is not a price is kept, with a message.
- **`IN.supsetpick(el)`** — The supplier chosen in the form « Même prix pour tout le coffret »: the fields show what it already gives the set.
- **`IN.suplink(el)`** — The link field of a supplier on the marker sheet: saved when the field is left (« boutique.fr/x » gets https://), refused when it is not a web address.


[← index.md](index.md)

# js / ui / forms

[Reference](../../../index.md) › [js](../../index.md) › [ui](../index.md) › [forms](index.md)

### `field.js`

Markup of one form field.

- **`fieldHTML(f)`** → `string` — Markup of one form field.
  - `f` `Object` — the field { id, label, value, ph, hint, list, area, live, guess, im, chips, options, in }; options [[value, label], …] make it a choice, in names the handler of its changes (« kset » by default)

### `kind.js`

Layer kind « form » and openForm().

- **`openForm(cfg)`** → `Layer` — Opens a form sheet.
  - `cfg` `Object` — { title, sub, fields, submit, extra, onSubmit(values, L) } — onSubmit returns an error text or nothing

### `new-set.js`

The « new set » form.

- **`allBrands()`** → `string[]` — The brands of the collection, for the suggestion list of a form.
- **`numsHint()`** → `string` — The help text under a « numbers » field.
- **`openNewSet(P, after)`** — Opens the form that adds a set (and a product when none is given).
  - `P` `?Product` — the product to add to, or null for a new product
  - `after` `Function` — called with (productId, setId) once added

### `edit-set.js`

The « edit set » and « edit product » forms.

- **`openEditSet(set)`** — Opens the form that edits a set (name, numbers, hidden numbers, deletion).
  - `set` `MarkerSet` — the set
- **`openEditProduct(P)`** — Opens the form that edits a product: its brand, its name and its kind of marker.
  - `P` `Product` — the product

### `new-type.js`

The form that adds a type of set of your own (« Pinceau », « Craie »…), from the form of a set.

- **`openNewType(from)`** — Opens the form that adds a type of set; the new type is added to the choice of the form of the set that was open and chosen there.
  - `from` `Layer` — the form of the set (its choice of type is updated)


[← index.md](index.md)

# Data model

[Documentation](../index.md) › [Architecture](index.md)

What the saved state contains, and how the catalogue and the state are combined into the model the screens read. Types: [`js/types/`](../reference/js/types/index.md).

## The saved state `S`

Eight sections. The keys of the maps are `setId:number` (one marker) unless said otherwise.

| Key | Content | Value |
|---|---|---|
| `v` | format version | always `1` |
| `s` | stock of a marker | `[reserve, out, buyLater]` (`out` and `buyLater` are 0 or 1) |
| `c` | the person's own colour of a marker | `"RRGGBB"` |
| `e` | sets, new or changed | `{n name, u numbers, x hidden numbers, p product, t type, z deleted}` |
| `p` | products, new or changed | `{b brand, n name, k kind of marker, z deleted}` |
| `f` | flags of this device | `w` welcome seen, `t` tour seen |
| `j` | projects, by project id | see below |
| `k` | shopping list and prices | `cu` currency, `q` quantities, `g` per set: `pr` price, `ln` link, `w` sets to buy `{setId: 1}`, `f` per marker and `h` per set: `{supplierId: [price, link]}` (`[0, "", 1]` in `f`: that supplier does not sell the marker, and the price of its set no longer counts there), `sm` how the list is read (`set`, `best`, `opt`, `one`), `so` the supplier of `one`, `ov` the supplier chosen for a marker `{markerKey: supplierId}`, `x` the épuisé markers taken off the list `{markerKey: 1}` (forgotten when the marker comes back, is épuisé again or is set to « acheter plus tard ») |
| `m` | favourites and notes | `{f: 1 for a favourite, n: note}` |
| `t` | types of set the person added | `{n name, z deleted}` |
| `u` | suppliers (shops and sites, not brands) | `{n name, w web site, sp shipping cost, fr free-shipping amount, z deleted}` |

A backup can bring over `s c e p j k m t u`; `f` stays on the device.

### A project (`S.j[id]`)

`{ n name, no notes, st (0 in progress, 1 done), at creation time, t thumbnail (JPEG data URL, up to 480 px), g kind of marker, gr kinds combined, pa glitter option, rp size settings, p colours, m reading mode, w reference white, z deleted }`

`gr` is the list of kinds (ranges) the project combines (absent: only `g`); `pa` is 1 when a marker may be swapped for a glitter one by hand; `rp` is `{ mode: "color" | "size", th: threshold in mm², sm: kind of the small areas, bg: kind of the large ones }`. `p` is a list of `[hex, markerKey, x, y, n, , class, area]` (the last four optional: `n` the number printed on an A4 page, `class` `"s"` or `"b"` set by the person, `area` measured in mm² on a photo of the whole coloring); the first four are the colour read, the marker chosen (or `""`) and the place on the photo. In short, `[hex, markerKey, x, y]`: the colour read, the marker chosen (or `""`) and the place on the photo, in thousandths of its width and height. A project made from an A4 page has `a: 1` and a fifth value `n`, the number printed on the page; its page (SVG, PDF, solution and legend page) is kept apart, on the device, in IndexedDB (see [projects](projects.md)), and `ik` is the tone of its lines and digits (`b1`, `b2`, `b3` light, medium and dark beige, `g1`, `g2`, `g3` the greys; absent on pages made before 2.35, whose lines are black). `dn` (2.37) holds the colours already coloured: key `n12` for number 12 of an A4 page, `x,y` for a place on the photo, so it survives a removed or re-read colour; `1` marked, `0` unmarked. `m` is 0 for the automatic white balance (also when absent), 1 none, 2 white chosen by hand, 3 exact (screenshot or PDF page). See [projects](projects.md).

### Kinds of marker

A product has a **kind**: `acrylic`, `alcohol`, `gel` or `other` (`MKINDS`, `model/kinds.js`). The catalogue gives it (`kind` in `product.json`); the person can change it (`S.p[id].k`), and a product the person adds takes the kind its name says (`kindGuess`: « alcool », « acrylique », « gel »), otherwise `other`, until they choose one. `buildModel()` resolves it into `Product.kind` (`kindOf`). A project combines the kinds the person ticks (glitter sets never by themselves): see [projects](projects.md). A set has a **type** (`std`, `glit`, `metal`, `fluo`, `pastel` or one of `S.t`), from the catalogue (`type` in the set file) or the person (`S.e[set].t`); `setTypeOf()`, `model/types.js`.

## The catalogue

`src/data/catalog/` holds one folder per product with `product.json` (id, brand, name, kind) and one file per set: id, name, `nums` (the numbers, such as `"600-959"`) and `colors` (the colour of each number, `"RRGGBB"`). The `index.json` files give the order. The build embeds the catalogue in the page as JSON; it is never written into `S`.

The catalogue colours are approximate (read from a screen or a photo; `est` lists the numbers that are only estimates, `src` says where a set's colours come from). The person's own colour (`S.c`) always wins.

## From catalogue and state to the model

`buildModel()` (`model/build.js`) combines the two into `M`; `renderAll()` calls it before every redraw.

```text
M = { prods: [product…], pmap: {id → product}, smap: {id → set} }
product = { id, brand, name, custom, sets: [set…] }
set     = { id, pid, name, nums, list, errors, hidden, colors, custom, product, … }
```

- A product or a set exists when it is in the catalogue and not deleted (`z`) in `S`, or when the person created it (`custom: true`). A deleted set keeps its stock, favourites, notes and colours in `S`: putting it back (`goneSets()`, the sheet « gone ») restores them. `pool: 'gone'` of `nearest()` looks only at the deleted sets, the catalogue sets the person does not have.
- `parseSpec("1-120, 130")` turns the numbers of a set into `list`; numbers in `S.e[id].x` are hidden.
- A **marker** is not stored in the model: `mInfo(set, num)` builds it on demand as `{ key, set, num, r (reserve), o (out), b (buy later), fav, note, color }`, with the person's colour first, then the catalogue's. `markerByKey(key)` and `markerOf(layer)` find one.
- Helpers over the model: `filtered()` (filter, search text, colour family, sort order), `nearest()` (closest markers to a colour across every set, CIEDE2000), counters in `stats.js`, stock patches in `stock.js`, favourites and notes in `notes.js`.
- The shopping list (`model/cart/`) groups what is out or marked « à racheter » by set, with the quantities and prices typed by the person. Read by supplier (`plan.js`), `cartPlan('best')` sends each marker to the supplier that sells it cheapest (or the one chosen for it, `S.k.ov`), `cartPlan('opt')` tries every group of at most eight suppliers and keeps the lowest total, shipping included, and `cartPlan('one', id)` buys everything at one supplier; each supplier adds its shipping (`supShipping`, free from `fr`), `cartCompare()` totals the list at each supplier, and a marker without a price at the chosen supplier is listed apart.

## Rules

- A new saved field goes in the type (`types/state.js`), in `norm()` when it is a new section, in the backup and merge code and in the tests. See the [checklist](../guidelines/new-feature.md).
- Store only what the person decided, never what can be computed (a colour name, a distance).
- Keep values small and JSON-only: strings, numbers, arrays and plain objects.

## Next

[Screens](screens.md) · [Reference of `js/model/`](../reference/js/model/index.md)

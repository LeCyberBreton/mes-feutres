# Ranges and size of a project

[Documentation](../index.md) › [Architecture](index.md) › [Projects](projects.md)

How a project combines ranges of markers, keeps glitter apart, and chooses markers by size of area. Code: [`js/projects/`](../reference/js/projects/index.md).

## Ranges to combine

A project proposes markers of the **ranges** (kinds: `acrylic`, `alcohol`, `gel`, `other`, see the [data model](data-model.md)) the person ticks on the card « Gammes à combiner » (`gammes.js`): `gr`, undoable (`pjgam`), at least one stays on. Glitter sets (type `glit`) are never proposed by themselves.

- `pjKinds()`: the kinds you have markers of with a known colour. `pjGroups(project)`: the kinds combined, from `gr`, else the single kind `pjGroup(project)` (`g` while you still have markers of that kind; otherwise the kind of the first marker picked by hand; otherwise the kind of which you have the most).
- `pjStartExtra()` gives a new project the ranges and the glitter option of the latest one that has them.
- `pjRows()` calls `nearest(hex, { n: 14, kinds, notType: 'glit' })`: the proposals, the second choice, « Comparer » and the « à racheter » card come from every ticked range. A marker picked by hand in an unticked range is ignored, not deleted, and comes back with its range. Glitter picked by hand is always kept.
- **Glitter as accents** (`pa`, `pjtouch`): glitter markers are never chosen automatically; with the option, the menu « Choisir un autre feutre » also lists the nearest glitter ones (`row.glits`), and the choice is a marker picked by hand.
- « Quoi acheter » (`pjCoverage`) looks in the ticked ranges, glitter left out.
- Searching by colour and « Couleurs proches » are not projects: they still look across every set.

## By size of area

On the card « Choisir les feutres » a project chooses **Par couleur** (the closest marker among the ticked ranges) or **Par taille** (`rp`: `sm` the range of the small areas, gel by default; `bg` the large ones; `th` the threshold in mm², 200 by default; `size.js`). It needs two ranges and a project made from a photo.

- The size of each colour comes from a **photo of the whole coloring** (`size-actions.js`, `pjfull`): `detZoneSizes()` (`detect/size.js`) gives every pixel of a small copy to the palette colour it looks like (CIELAB), takes the areas of each colour (4-connected) and keeps the one that holds the middle of its surface, in mm² of an A4 page. It is an estimate, which the person corrects row by row (`pjszt`, the class `s` or `b` in the colour wins over the area).
- `pjSizeClass()` (the class, else the area at the threshold), `pjEntryKinds()` (the range of the class, or all the ranges for a colour that was not measured), `pjSizeOn()`.

## Next

[Projects](projects.md) · [Data model](data-model.md) · [Mystery page](mystery.md)

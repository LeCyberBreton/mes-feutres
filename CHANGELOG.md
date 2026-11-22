# Changelog

All notable changes to **Mes feutres · My markers**. [Français](CHANGELOG.fr.md)

## 2.6 — 2026-11-22

### New
- **Neon theme**, now the default: black background and one glowing color per function (pink to buy, cyan in stock, orange out of stock, yellow favorite, violet find by color). The light theme stays, and *Automatic* follows the phone. Whoever had picked the old dark theme gets the neon one. New app icon and link preview image to match.
- **Guided tour**: eleven steps that point at the real controls (search, counters, a set, a dot, stock, shopping list, menu) and say what each is for. It starts on the first visit and never changes your data. Replay it any time from ⋯ › Guided tour, from the top of the user guide, from the About screen, or with `?go=tour`. People who already use the app see an invitation on the home screen, with a *No thanks* button. It can be driven with the keyboard (Esc, ← →).
- **About and license** screen (⋯ › About and license, or the version line at the bottom of the guide): license, source code, privacy and brand notice.
- **Free software**: Mes feutres is released under the GNU Affero General Public License v3.0. The source code is published in this repository, with the license text in `LICENSE`.
- **Documentation**: README and changelog in English and French, with screenshots.

### Improved
- The user guide opens with what the app is for, gets a *What’s new* section and a button to start the tour.
- Page title, description, link previews (Open Graph and Twitter cards), structured data and the install manifest (description, categories, shortcuts, screenshots) now say what the app does and how it respects your data.

## 2.5 — 2026-11-22

### New
- **Notes and favorites** on each marker (a star on favorite dots). New filters *Favorites*, *With note* and by color family. The search also reads your notes.
- **Find by color**: pick a color from the palette, with fine tuning, as `#RRGGBB` or from a photo, and see the closest markers in all your sets, with or without those you have run out of.
- **Long press** (or right click) on a dot: stock +1 / −1, out of stock, shopping list, favorite, without opening the card.
- **Export** the color chart as a printable PDF (numbered dots) or as a CSV for a spreadsheet, for one set or all of them.
- Themes: automatic, light, dark. Keyboard shortcuts on a computer. `?go=` links and shortcuts on the installed app icon.

### Improved
- Backups include notes and favorites, and merging handles them.
- Reading a backup is hardened against booby-trapped files; backup file names use the local date.

## 2.4 — 2026-11-22

### New
- **Richer shopping list**: a quantity for each marker (− / +), the price of one marker and a shop link per set, a currency of your choice, an estimated total, a *Bought* button that updates your stock (*All bought* for a whole set), and sharing or copying of the full text.
- **Merging backups**: opening a backup shows what it brings; you can add only what is missing, or let the backup win, with the list of differences. *Undo* after a merge or a replacement.

### Improved
- Links from a file are only opened when they start with http or https, and the currency is cleaned.
- Interface, guide and README in French and English.

## 2.3 — 2026-11-21

### New
- **Photo to markers**: a coloring page becomes a project. Photograph the palette of dots printed above the drawing; it is analyzed on your phone (nothing is sent anywhere) and each dot is matched with the closest marker of your collection (CIEDE2000). When the ideal one is out of stock, a replacement you still have is suggested.
- **Similar colors** on every marker card, and replacements.
- *Undo* after the important actions.

## Earlier releases — 2026-11-21

- First release: numbered sets as dots, stock, out of stock and shopping list, in a single page with no dependency. Data stays in the browser.
- All the colors: GuangNa 360 (600–959), Flysea 164 (001–010, 013–166), Languo gel pens Standard BG 144 and Glitter SG 72. Letter codes show on two lines; the search understands `BG 181` as well as `BG181`.
- Chen Rui 80 with the real cap numbers, including the grays CG, GG, BG and WG.
- French and English: the app follows the browser language (English by default) and has a language button.

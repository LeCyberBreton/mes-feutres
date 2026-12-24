# Architecture

[Documentation](../index.md)

How Mes feutres is built, from the first line of the page to the pixels. Read the pages in this order, or jump to the one that matches your task.

| Page | It answers |
|---|---|
| [Overview](overview.md) | What is the app made of? How does a tap become a new screen? |
| [State and storage](state-and-storage.md) | Where is the data? How is it changed, saved, undone, backed up? |
| [Data model](data-model.md) | What does the saved state contain? How is the catalogue read? |
| [Screens](screens.md) | How are sheets opened, drawn, updated and closed? How do clicks reach the code? |
| [Styling](styling.md) | Where does the CSS live? How are colours applied without any style attribute? |
| [Translations](i18n.md) | How does a French sentence become English? |
| [Photo reader](photo-reader.md) | How are colours found on a photograph or a screenshot? |
| [The bench](bench.md) | How well does the reader read photos taken in bad conditions? |
| [Projects](projects.md) | How does a photo become a list of markers? Reading modes, confidence, comparison, what to buy, [ranges and size](projects-ranges.md), [page projects and sharing](projects-a4.md), [video of a page](video.md). |
| [Mystery page](mystery.md) | How does a photo become a numbered A4 colouring page? Options, pipeline ([stages](mystery-pipeline.md), [precise, stained glass](mystery-ink.md), [details, ultra](mystery-detail.md), [straightening](mystery-warp.md), [faces](mystery-faces.md)), tests and measures ([bench](mystery-bench.md), [speed](mystery-speed.md)). |
| [Measuring your own range](calibration.md) | How is the real colour of your markers read from a photo of strokes? |
| [Build and offline use](build-and-pwa.md) | How are the single page, the service worker and the update banner made? |

## Five ideas to keep in mind

1. **One scope, many files.** The JavaScript has no modules: the build joins the files into one script, so every top-level name is unique and the order of the `index.json` files matters.
2. **The state is data, changes are patches.** Everything the person saves lives in one object, `S`. It is modified only through `change(patch)` or `changeU(patch, message)`, which also makes undo possible.
3. **The screen is a stack of sheets.** `openLayer(kind, props)` pushes a sheet; each kind knows how to draw and refresh itself from the model.
4. **The markup carries the intent.** A control says `data-act="name"`; one listener per event type calls `ACT[name]`. Nothing is wired element by element, and nothing carries a `style` attribute.
5. **One source, two outputs.** The standalone page and the public site come from the same files and differ by an optional seed and a few files loaded on demand.

## Related

- [Guidelines](../guidelines/index.md): the rules that keep this structure healthy.
- [Reference](../reference/index.md): the folders, files and functions mentioned here.

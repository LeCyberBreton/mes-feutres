# Third-party material

Mes feutres is written in this repository and bundles no third-party library. The few pieces that come from elsewhere are listed here, with their terms. [Français : la même liste, en bref, dans le README.](README.fr.md#licence)

## In the app

| What | Where | Source and terms |
|---|---|---|
| Character widths of Helvetica (one number per character, used to centre and fit the text of the PDF exports) | `src/js/exporters/pdf/encode.js` | Adobe Core 14 AFM files. Copyright (c) 1985, 1987, 1989, 1990, 1991, 1992, 1993, 1997 Adobe Systems Incorporated. All Rights Reserved. Used under the [Adobe Postscript AFM License (APAFML)](https://spdx.org/licenses/APAFML.html). Modified: only the widths were kept; no AFM file is distributed. |

The PDF exports name the standard fonts Helvetica and Helvetica-Bold without embedding them: the PDF reader supplies its own. Helvetica is a trademark of its owner.

## In the repository only (not in the app)

| What | Where | Source and terms |
|---|---|---|
| Demo photo of a coffee cup | `tools/bench/mystery/demo/coffee_a4.jpg` | scikit-image `data.coffee()`, photo by Rachel Michetti, [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/); cropped and resized (see the `README.txt` next to it). |
| CIEDE2000 test pairs | `tests/unit/color-lab.test.js`, `tests/unit/mystery/de00_ref.json` | Test data published with G. Sharma, W. Wu, E. N. Dalal, *The CIEDE2000 color-difference formula* (2005); the other reference values were computed with scikit-image (BSD-3-Clause). |

## Tools that are used but not distributed

Python, Node.js, Pillow, NumPy, SciPy, lxml, Playwright with Chromium (tests, screenshots, icons) and Wrangler (deployment) run on the developer's machine or on the build server. None of their code is copied into this repository or into the app. The link-preview picture `preview.png` is drawn with the Poppins font (SIL Open Font License 1.1); the font file is not in the repository, and the licence of a font does not extend to the pictures made with it.

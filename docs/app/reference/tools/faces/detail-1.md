# tools / faces

[Reference](../../index.md) › [tools](../index.md) › [faces](index.md)

### `convert.py`

Turns the two TensorFlow Lite files of the « Visages » mode into src/data/faces/*.json (operations and weights on 8 bits). Usage: python3 tools/faces/convert.py FOLDER, where FOLDER holds face_detection_short_range.tflite (npm @mediapipe/face_detection) and selfie_segmentation.tflite (npm @mediapipe/selfie_segmentation). Needs the Python packages tflite and numpy.

- **`options(op, kind)`** — The options of an operation, read as one of the option tables of the format.
- **`convert(path)`** — The operations of a file, short names first, and the text of its weights.

### `pack.py`

The weights of a network on 8 bits: for each layer, one scale (float32) per output channel, the values, then the bias (float32).

- **`Weights`** — Collects the weights of the layers in one block.
- **`Weights.__init__()`** — An empty block.
- **`Weights.add(kind, kernel, bias)`** — Adds a layer (kind: c, d or T, see src/js/mystery/face/net.js) and gives [place, shape] of its kernel.
- **`Weights.text()`** — The block as base64.


[← index.md](index.md)

# tools / faces

[Reference](../../index.md) › [tools](../index.md) › [faces](index.md)

Preparation of the two neural networks of the « Visages » mode (run by hand, when a model changes).

## Files

- [`convert.py`](detail-1.md) — Turns the two TensorFlow Lite files of the « Visages » mode into src/data/faces/*.json (operations and weights on 8 bits). Usage: python3 tools/faces/convert.py FOLDER, where FOLDER holds face_detection_short_range.tflite (npm @mediapipe/face_detection) and selfie_segmentation.tflite (npm @mediapipe/selfie_segmentation). Needs the Python packages tflite and numpy.
- [`pack.py`](detail-1.md) — The weights of a network on 8 bits: for each layer, one scale (float32) per output channel, the values, then the bias (float32).

[detail-1.md →](detail-1.md)

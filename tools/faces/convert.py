# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Turns the two TensorFlow Lite files of the « Visages » mode into src/data/faces/*.json (operations and weights on 8 bits).
Usage: python3 tools/faces/convert.py FOLDER, where FOLDER holds face_detection_short_range.tflite (npm @mediapipe/face_detection)
and selfie_segmentation.tflite (npm @mediapipe/selfie_segmentation). Needs the Python packages tflite and numpy."""
import json
import os
import sys

import numpy as np
import tflite

from pack import Weights

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'src', 'data', 'faces', '')
MODELS = {'face': 'face_detection_short_range.tflite', 'body': 'selfie_segmentation.tflite'}
NAMES = {v: k for k, v in vars(tflite.BuiltinOperator).items() if isinstance(v, int)}
SAME = {'ADD': 'ADD', 'MUL': 'MUL', 'PAD': 'PAD', 'RELU': 'RELU', 'HARD_SWISH': 'HARD_SWISH', 'LOGISTIC': 'LOGISTIC',
        'MAX_POOL_2D': 'MAX', 'AVERAGE_POOL_2D': 'AVG', 'RESIZE_BILINEAR': 'UP'}
TYPES = {0: np.float32, 1: np.float16, 2: np.int32}


def options(op, kind):
    """The options of an operation, read as one of the option tables of the format."""
    o = kind()
    o.Init(op.BuiltinOptions().Bytes, op.BuiltinOptions().Pos)
    return o


def convert(path):
    """The operations of a file, short names first, and the text of its weights."""
    with open(path, 'rb') as f:
        model = tflite.Model.GetRootAsModel(f.read(), 0)
    graph = model.Subgraphs(0)
    tensors = [graph.Tensors(i) for i in range(graph.TensorsLength())]
    real, ops, weights = {}, [], Weights()

    def value(i):
        """The numbers of a constant tensor (through its « dequantize »)."""
        t = tensors[real.get(i, i)]
        return np.frombuffer(model.Buffers(t.Buffer()).DataAsNumpy().tobytes(), TYPES[t.Type()]).reshape(t.ShapeAsNumpy())

    for k in range(graph.OperatorsLength()):
        op = graph.Operators(k)
        code = model.OperatorCodes(op.OpcodeIndex())
        name = NAMES[max(code.BuiltinCode(), code.DeprecatedBuiltinCode())]
        ins, out = [int(i) for i in op.InputsAsNumpy()], int(op.Outputs(0))
        shape = [int(v) for v in tensors[out].ShapeAsNumpy()]
        if name == 'DEQUANTIZE':
            real[out] = ins[0]
        elif name in ('CONV_2D', 'DEPTHWISE_CONV_2D'):
            short, kind = ('c', tflite.Conv2DOptions) if name == 'CONV_2D' else ('d', tflite.DepthwiseConv2DOptions)
            o = options(op, kind)
            ops.append([short, out, ins[0], weights.add(short, value(ins[1]), value(ins[2])), o.StrideH(), o.Padding(), shape])
        elif name == 'CUSTOM':                                     # MediaPipe's 2 x 2 transposed convolution
            ops.append(['T', out, ins[0], weights.add('T', value(ins[1]), value(ins[2])), shape])
        elif name in ('ADD', 'MUL'):
            ops.append([SAME[name], out, ins[0], ins[1], shape])
        elif name in SAME:
            ops.append([SAME[name], out, ins[0], shape])
        else:
            assert name in ('RESHAPE', 'CONCATENATION'), name      # only gather the outputs, read apart by mysFaceRead
    return {'ops': ops, 'w': weights.text()}


if __name__ == '__main__':
    for key, file in MODELS.items():
        with open(OUT + key + '.json', 'w', encoding='utf-8') as target:
            json.dump(convert(os.path.join(sys.argv[1], file)), target, separators=(',', ':'))

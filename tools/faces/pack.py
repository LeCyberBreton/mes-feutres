# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The weights of a network on 8 bits: for each layer, one scale (float32) per output channel, the values, then the bias (float32)."""
import base64

import numpy as np


class Weights:
    """Collects the weights of the layers in one block."""

    def __init__(self):
        """An empty block."""
        self.data = b''

    def add(self, kind, kernel, bias):
        """Adds a layer (kind: c, d or T, see src/js/mystery/face/net.js) and gives [place, shape] of its kernel."""
        shape, at = [int(v) for v in kernel.shape], len(self.data)
        k = kernel.astype('f4')
        rows = k.reshape(-1, shape[3]).T if kind == 'd' else k.reshape(shape[0] if kind == 'c' else 1, -1)
        scale = np.maximum(np.abs(rows).max(1) / 127, 1e-9).astype('<f4')
        q = np.clip(np.round(rows / scale[:, None]), -127, 127).astype('i1')
        self.data += scale.tobytes() + (q.T if kind == 'd' else q).tobytes() + bias.astype('<f4').tobytes()
        return [at, shape]

    def text(self):
        """The block as base64."""
        return base64.b64encode(self.data).decode()

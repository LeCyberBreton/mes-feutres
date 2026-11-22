# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Output 1: the page for a Claude artifact (private; synced through the Claude database; only with the private seed)."""
import os

from .. import config, tree
from ..page import assemble
from .common import check_neutral


def build(parts):
    """Writes dist/artifact/index.html."""
    html = assemble.page('artifact', parts)
    check_neutral('artifact', html)
    os.makedirs(config.OUT + 'artifact')
    tree.write(config.OUT + 'artifact/index.html', html)
    print('artifact bytes', len(html.encode()))

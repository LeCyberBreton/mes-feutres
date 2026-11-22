# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Entry point of the build: loads the sources once, then writes the outputs."""
import shutil

from . import config
from .outputs import artifact, public, standalone
from .sources import parts


def run():
    """Writes dist/public/ always; dist/artifact/ and dist/standalone/ (+ zip) only next to the private seed_stock.json."""
    page_parts, seed = parts.load(), parts.seed()
    shutil.rmtree(config.OUT, ignore_errors=True)
    if seed is not None:
        artifact.build(page_parts)
        standalone.build(page_parts, seed)
    public.build(page_parts, seed)

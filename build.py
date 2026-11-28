# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Builds "Mes feutres" from the sources in src/ (the modules of the build are in tools/buildlib/).

    python3 build.py      ->  dist/public/     the site (Cloudflare Workers): an empty notebook, no personal data

Next to a private seed_stock.json (never published, listed in .gitignore) it also writes the page for a Claude artifact
(dist/artifact/index.html) and dist/standalone + a zip for a person who has no account: the maintainer's private extras.
Environment: OUTDIR (default dist) names the output folder; FEUTRES_SRC (default src) the folder of the sources.
"""
import os
import sys

sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tools'))

from buildlib.main import run          # noqa: E402  (the path above must be set first)

if __name__ == '__main__':
    run()

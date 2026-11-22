# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Writes the reference of the Documentation folder from the comments of the sources.

    python3 tools/make_docs.py            writes Documentation/reference/
    python3 tools/make_docs.py --check    changes nothing; exits with 1 when the pages are out of date
"""
import os
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

from docgen import reference, writer          # noqa: E402  (the path above must be set first)


def main(argv):
    """Generates (or, with --check, only compares) the reference; returns the exit code."""
    pages = reference.build()
    if '--check' in argv:
        diff = writer.differences(pages)
        print('\n'.join(diff) if diff else 'documentation is up to date (%d pages)' % len(pages))
        return 1 if diff else 0
    done, removed = writer.write(pages)
    print('documentation: %d pages, %d written, %d removed' % (len(pages), done, removed))
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))

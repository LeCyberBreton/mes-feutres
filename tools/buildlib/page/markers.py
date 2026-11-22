# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Build markers in the JavaScript: code that exists only in the standalone and public pages."""
import re


def strip_markers(js):
    """Standalone and public: keep the blocks between //#STANDALONE and //#END, drop the marker lines."""
    return re.sub(r'^[ \t]*//#(STANDALONE|END)[ \t]*\n', '', js, flags=re.M)


def drop_blocks(js):
    """Claude artifact: remove the blocks between //#STANDALONE and //#END."""
    return re.sub(r'^[ \t]*//#STANDALONE[ \t]*\n.*?^[ \t]*//#END[ \t]*\n', '', js, flags=re.S | re.M)

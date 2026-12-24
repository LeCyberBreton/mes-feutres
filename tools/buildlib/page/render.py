# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Templates: text files of src/html/ with {{name}} placeholders."""
import re

from .. import config, tree

PLACEHOLDER = re.compile(r'\{\{(\w+)\}\}')


def render(name, **values):
    """Reads src/html/<name> and replaces every {{key}} by its value; a missing value is an error."""
    text = tree.read(config.SRC + 'html/' + name)
    missing = set(PLACEHOLDER.findall(text)) - set(values)
    if missing:
        raise SystemExit('%s: no value for %s' % (name, ', '.join(sorted(missing))))
    return PLACEHOLDER.sub(lambda m: str(values[m.group(1)]), text)

# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""Runs the tests of Mes feutres.

    python3 tests/run.py              unit tests + structure tests (a few seconds, no browser)
    python3 tests/run.py unit         only the unit tests (needs Node 20 or later)
    python3 tests/run.py structure    only the structure tests (rules of the code base, build)
    python3 tests/run.py e2e          end-to-end tests in a real browser (needs Playwright and Chromium)
    python3 tests/run.py bench        the bench: the photo reader on simulated photographed charts, within the limits of tools/bench/thresholds.json
    python3 tests/run.py all          everything

The exit code is 0 when everything that ran passed.
"""
import glob
import os
import shutil
import subprocess
import sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def unit():
    """Unit tests: every tests/unit/*.test.js with node:test."""
    files = sorted(glob.glob(os.path.join(ROOT, 'tests', 'unit', '*.test.js')))
    if not shutil.which('node'):
        print('unit tests skipped: Node is not installed')
        return 0
    return subprocess.run(['node', '--test'] + files, cwd=ROOT).returncode


def unittest_dir(folder):
    """A folder of Python unittest files (test_*.py)."""
    start = os.path.join(ROOT, 'tests', folder)
    return subprocess.run([sys.executable, '-m', 'unittest', 'discover', '-s', start, '-t', start, '-p', 'test_*.py'], cwd=start).returncode


def bench():
    """The bench: one page of every scene, compared with tools/bench/thresholds.json (about half a minute)."""
    if not shutil.which('node'):
        print('bench skipped: Node is not installed')
        return 0
    return subprocess.run(['node', os.path.join('tools', 'bench', 'run.js'), '--pages', '1', '--check'], cwd=ROOT).returncode


SUITES = {'unit': unit, 'structure': lambda: unittest_dir('structure'), 'e2e': lambda: unittest_dir('e2e'), 'bench': bench}


def main(argv):
    """Runs the suites named on the command line (default: unit and structure); returns the exit code."""
    names = argv or ['unit', 'structure']
    if names == ['all']:
        names = list(SUITES)
    unknown = [n for n in names if n not in SUITES]
    if unknown:
        print('unknown suite:', ', '.join(unknown), '- choose among', ', '.join(SUITES), 'or all')
        return 2
    codes = {n: SUITES[n]() for n in names}
    print('\n' + '  '.join('%s: %s' % (n, 'ok' if c == 0 else 'FAILED') for n, c in codes.items()))
    return max(codes.values())


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))

# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""What every screenshot needs: the public site built and served on a local port, a phone-sized page that starts with a given notebook, and the PNG written with 256 colours."""
import datetime
import functools
import http.server
import io
import json
import os
import shutil
import socketserver
import subprocess
import sys
import tempfile
import threading

from PIL import Image

from buildlib import config

SIZE = (390, 844)          # a phone, in CSS pixels
SCALE = 3                  # the PNG is 1170 x 2532
DAY = datetime.datetime(2026, 11, 25, 10, 0)       # « the date of the day » in the screenshots: always the same


def build_site():
    """Builds the public site into a temporary folder; returns (the folder of the site, the folder to remove afterwards)."""
    tmp = tempfile.mkdtemp(prefix='feutres-screens-')
    run = subprocess.run([sys.executable, config.ROOT + 'build.py'], capture_output=True, text=True, env=dict(os.environ, OUTDIR=tmp))
    if run.returncode:
        shutil.rmtree(tmp, True)
        raise SystemExit(run.stdout + run.stderr)
    return tmp + '/public', tmp


def serve(folder):
    """Serves a folder on a free local port, in a thread; returns (the address, the server)."""
    quiet = type('Quiet', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *a: None})
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(quiet, directory=folder))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return 'http://127.0.0.1:%d/' % httpd.server_address[1], httpd


def open_page(browser, url, lang, notebook, theme, go=''):
    """A new page in its own profile: the notebook, the theme (neon or light) and the language are in place before the app starts."""
    ctx = browser.new_context(viewport={'width': SIZE[0], 'height': SIZE[1]}, device_scale_factor=SCALE, locale='fr-FR' if lang == 'fr' else 'en-US',
                              reduced_motion='reduce', accept_downloads=True)
    ctx.add_init_script("try{localStorage.setItem('feutres-v1', %s); localStorage.setItem('feutres-theme', '%s'); localStorage.setItem('feutres-bk', '%d');}catch(e){}"
                        % (json.dumps(json.dumps(notebook)), theme, DAY.timestamp() * 1000))          # a backup « made today »: no reminder on the home screen
    page = ctx.new_page()
    page.clock.set_fixed_time(DAY)
    page.goto(url + 'index.html' + ('?go=' + go if go else ''))
    page.wait_for_selector('.bbar')
    return page


def set_theme(page, theme):
    """Switches the theme of the open page (neon or light) without reloading it."""
    page.evaluate("t => document.documentElement.setAttribute('data-theme', t)", theme)


def save(page, path, colors=256):
    """Takes the screenshot, once the message of the last action is gone, and writes it as a PNG of 256 colours, or fewer for a big photo (the pictures of docs/img stay light)."""
    page.wait_for_function("!document.querySelector('#toast.on')", timeout=20000)
    page.wait_for_timeout(500)
    shot = Image.open(io.BytesIO(page.screenshot())).convert('RGB')
    os.makedirs(os.path.dirname(path), exist_ok=True)
    shot.quantize(colors=colors, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE).save(path, optimize=True)
    print('  %s %s, %d kB' % (os.path.relpath(path, config.ROOT), shot.size, os.path.getsize(path) // 1024))

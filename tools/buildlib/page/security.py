# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""The _headers file of the public site: security headers, with the fingerprints of the scripts and the style written in the page."""
import base64
import hashlib
import re

SCRIPT = re.compile(r'<script>(.*?)</script>', re.S)      # scripts that run: neither those of a file (src) nor the structured data (type)
STYLE = re.compile(r'<style>(.*?)</style>', re.S)
FIXED = (('Strict-Transport-Security', 'max-age=31536000'), ('X-Content-Type-Options', 'nosniff'), ('Referrer-Policy', 'no-referrer'),
         ('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=(), usb=()'))
MAX_LINE = 2000                                           # limit of the host for one line


def fingerprint(text):
    """The source expression that allows one inline script or style, and nothing else."""
    return "'sha256-%s'" % base64.b64encode(hashlib.sha256(text.encode('utf-8')).digest()).decode('ascii')


def policy(html):
    """The Content-Security-Policy of a page. The fingerprint of the empty style is for ui/css/sheet.js on older browsers;
    blob: is for the Workers of « Ma photo mystère » and for the pictures made on the device."""
    scripts = ' '.join(fingerprint(t) for t in SCRIPT.findall(html))
    styles = ' '.join(fingerprint(t) for t in STYLE.findall(html) + [''])
    return '; '.join(("default-src 'none'", "script-src 'self' " + scripts, "style-src " + styles, "img-src 'self' data: blob:", "worker-src 'self' blob:",
                      "connect-src 'self'", "manifest-src 'self'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'"))


def headers_file(html):
    """The text of _headers (html: the final page, build number included)."""
    rows = (('Content-Security-Policy', policy(html)),) + FIXED
    text = '/*\n' + ''.join('  %s: %s\n' % row for row in rows)
    assert max(map(len, text.split('\n'))) <= MAX_LINE, 'a line of _headers is too long for the host'
    return text

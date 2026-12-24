# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""A small web server for the end-to-end tests: serves a folder on a free local port, in a thread, with the headers of its _headers file."""
import functools
import http.server
import os
import socketserver
import threading


def site_headers(folder):
    """[(name, value)] of the _headers file of the folder (one rule for every address), or nothing."""
    if not os.path.exists(folder + '/_headers'):
        return []
    with open(folder + '/_headers', encoding='utf-8') as f:
        return [tuple(line.strip().split(': ', 1)) for line in f if line.startswith('  ')]


class Handler(http.server.SimpleHTTPRequestHandler):
    """Serves files quietly, with the headers the real host adds."""
    extra = []

    def log_message(self, *args):
        """Nothing in the console."""

    def end_headers(self):
        """Adds the headers of the site to every answer."""
        for name, value in self.extra:
            self.send_header(name, value)
        super().end_headers()


class Server:
    """Serves a folder; `url` is the address to open."""

    def __init__(self, folder):
        """Starts serving `folder`."""
        handler = functools.partial(type('Site', (Handler,), {'extra': site_headers(folder)}), directory=folder)
        socketserver.TCPServer.allow_reuse_address = True
        self.httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), handler)
        self.url = 'http://127.0.0.1:%d/' % self.httpd.server_address[1]
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def stop(self):
        """Stops serving."""
        self.httpd.shutdown()
        self.httpd.server_close()

# SPDX-License-Identifier: AGPL-3.0-only
# Copyright (C) 2026 LeCyberBreton — https://github.com/LeCyberBreton/mes-feutres
"""A small web server for the end-to-end tests: serves a folder on a free local port, in a thread."""
import functools
import http.server
import socketserver
import threading


class Server:
    """Serves a folder; `url` is the address to open."""

    def __init__(self, folder):
        """Starts serving `folder`."""
        handler = functools.partial(type('Quiet', (http.server.SimpleHTTPRequestHandler,), {'log_message': lambda *a: None}), directory=folder)
        socketserver.TCPServer.allow_reuse_address = True
        self.httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), handler)
        self.url = 'http://127.0.0.1:%d/' % self.httpd.server_address[1]
        threading.Thread(target=self.httpd.serve_forever, daemon=True).start()

    def stop(self):
        """Stops serving."""
        self.httpd.shutdown()
        self.httpd.server_close()

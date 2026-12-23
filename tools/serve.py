# Local dev server for the project root. `python -m http.server` keeps a listen backlog of 5,
# so a browser loading dozens of glTF parts at once gets refused connections ("Failed to fetch").
# Usage: python tools/serve.py [port]
import sys, os, functools
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler


class Server(ThreadingHTTPServer):
    request_queue_size = 256


root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
port = int(sys.argv[1]) if len(sys.argv) > 1 else 8123
handler = functools.partial(SimpleHTTPRequestHandler, directory=root)
print(f"serving {root} on http://127.0.0.1:{port}", flush=True)
Server(("127.0.0.1", port), handler).serve_forever()

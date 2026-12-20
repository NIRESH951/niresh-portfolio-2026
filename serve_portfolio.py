from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import os
import sys
import threading
import webbrowser

ROOT = Path(__file__).resolve().parent
os.chdir(ROOT)

class NoCacheHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store, no-cache, must-revalidate, max-age=0")
        self.send_header("Pragma", "no-cache")
        self.send_header("Expires", "0")
        super().end_headers()

if not (ROOT / "index.html").is_file():
    raise SystemExit("ERROR: index.html was not found next to this launcher.")

server = None
for port in range(8037, 8050):
    try:
        server = ThreadingHTTPServer(("127.0.0.1", port), NoCacheHandler)
        break
    except OSError:
        continue

if server is None:
    raise SystemExit("ERROR: Ports 8037-8049 are busy. Stop the other portfolio server and try again.")

url = f"http://127.0.0.1:{server.server_address[1]}/"
print("\nNIRESH B. PORTFOLIO — V7 RUN-READY")
print(f"Serving folder: {ROOT}")
print(f"Open this address: {url}")
print("Cache: disabled for this local preview")
print("Press Ctrl+C in this window to stop the server.\n")

if "--no-open" not in sys.argv:
    threading.Timer(1.0, lambda: webbrowser.open(url)).start()

try:
    server.serve_forever()
except KeyboardInterrupt:
    print("\nPortfolio server stopped.")
finally:
    server.server_close()

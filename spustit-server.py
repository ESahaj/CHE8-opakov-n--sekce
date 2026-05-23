from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
import webbrowser

PORT = 8000
os.chdir(Path(__file__).resolve().parent)
url = f"http://localhost:{PORT}/"
print("Spouštím Chemické kvízy...")
print(f"Otevři v prohlížeči: {url}")
print("Server ukončíš klávesami Ctrl+C v tomto okně.")
webbrowser.open(url)
ThreadingHTTPServer(("localhost", PORT), SimpleHTTPRequestHandler).serve_forever()

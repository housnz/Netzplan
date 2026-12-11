# Baut Netzplan als eine einzige HTML-Datei (für die Vorschau in Claude und als Artefakt).
# Aufruf: python3 baue-einzeldatei.py   ->  Vault: Trainingsplaner/Netzplan.html
import pathlib, re
d = pathlib.Path(__file__).parent
html = (d / "index.html").read_text()
for name in ("uebungen.js", "app.js"):
    js = (d / name).read_text()
    assert "</script" not in js, name
    html = html.replace(f'<script src="{name}"></script>', f"<script>\n{js}\n</script>")
html = re.sub(r'<link rel="(manifest|icon|apple-touch-icon)"[^>]*>\n', "", html)
html = html.replace("<body>", '<body data-einzeldatei="1">', 1)
ziel = pathlib.Path.home() / "Desktop/Momo/Trainingsplaner/Netzplan.html"
ziel.write_text(html)
print("geschrieben:", ziel, len(html), "Zeichen")

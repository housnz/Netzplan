# Netzplan

Trainingsplaner für eine Volleyball-Mannschaft: Übungen mit Feldskizzen, Vorlagen, Training zusammenstellen und per Link teilen.
Läuft ohne Server und ohne Konten. Ein Training steckt komprimiert im Link (`#p=...`) und wird nie an einen Server geschickt.

Online: https://housnz.github.io/Netzplan/

## Dateien
- `index.html`: Aussehen und Dialoge
- `app.js`: Logik, Teilen, Feldskizzen
- `uebungen.js`: Übungen, Phasen, Themen, Vorlagen (Format der Skizzen oben in der Datei)
- `sw.js`: Offline-Cache. **Bei jeder Änderung `CACHE` hochzählen.**
- `baue-einzeldatei.py`: baut alles als eine Datei für die Vorschau in Claude

Eigene Inhalte und Skizzen. Aufbau einer Einheit (Erwärmung, Hauptteil, Finish) angelehnt an Volleyballkompass.

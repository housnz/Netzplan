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

Eigene Inhalte und Skizzen, ausser den unten genannten Swiss-Volley-Übungen. Aufbau einer Einheit (Erwärmung, Hauptteil, Finish) angelehnt an Volleyballkompass.

Übungen mit der ID `sv-...` sind Trainingsformen von Swiss Volley, veröffentlicht auf [mobilesport.ch](https://www.mobilesport.ch/volleyball/volleyball-trainingsformen-zu-den-erscheinungsformen/) (Quelle: www.mobilesport.ch). Sie sind für eine Herrenmannschaft angepasst, die Änderungen stehen in jeder Übung unter „Für H1 angepasst“. Diese Übungen stehen wie das Original unter der Lizenz [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de). Die Skizzen sind eigene Zeichnungen.

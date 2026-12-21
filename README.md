# CO₂-Transparenz

Beispiel-Webanwendung mit fiktiven CO₂-Emissionsdaten von Ländern und Unternehmen. Studienprojekt, alle Zahlen sind erfunden.

## Funktionen

- Header mit Logo, Titel und globaler Navigation
- Lokales Menü, das je nach Schreibrichtung (LTR/RTL) links oder rechts steht
- Responsives Layout mit Bootstrap 5.3
- Footer mit Impressum und Datenschutz
- Tabelle mit fiktiven Emissionsdaten: sortierbar nach Spalten, filterbar nach Unternehmen und Land
- Eingaben werden bereinigt und nur als Text verarbeitet (kein innerHTML), dazu eine Content Security Policy

## Lokal starten

Die Seite braucht keinen Build. `index.html` im Browser öffnen oder in VS Code mit der Erweiterung "Live Server" starten.

## Aufbau

- `index.html`, `impressum.html`, `datenschutz.html`: die Seiten
- `css/style.css`: eigene Anpassungen
- `js/direction.js`: Erkennung und Umschaltung der Schreibrichtung
- `js/data.js`: fiktive Beispieldaten
- `js/table.js`: Tabelle, Sortierung, Filter
- `vendor/bootstrap/`: Bootstrap 5.3 (MIT-Lizenz)

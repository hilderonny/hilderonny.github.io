# Spezifikation

_Entsteht im Dialog zwischen Auftraggeber und Claude (`/start-project`). Danach ändert Claude es nur auf ausdrücklichen Wunsch._

## Ziel und Nutzer
Zentrale Einstiegsseite unter https://hilderonny.github.io für alle, die Ronnys Spiele und Werkzeuge finden wollen. Gestaltet als mittelalterliches Schwarzes Brett aus Holz.

## Funktionen
- Jedes spielbare GitHub-Pages-Projekt hängt als Pergament-Aushang am Brett: Aufruf, Name, kurze Beschreibung, kleiner schwarz-weißer Screenshot (schräg neben den Text geklebt), Zielgerät, Link.
- Zielgeräte: „Für Smartphones gemacht“, „Für PC und Laptop mit Tastatur“, „Läuft auf jedem Gerät“.
- Werkzeuge ohne Pages-Auftritt stehen im Bereich „Aus der Schmiede“ und verlinken auf ihr Repository.

## Abgrenzung (nicht bauen)
- Keine Anmeldung, kein Tracking, keine Anfragen an fremde Server (Schriften liegen im Repository).
- Keine dynamischen Spielerdaten (Level, Erfolge, Quests), solange Spielerprofile nicht anwendungsübergreifend synchronisiert werden.
- Wortspiele wie „Kunde“ (im Sinne von „kundtun“) vermeiden, sie lesen sich missverständlich.
- Nicht „Anschlagstafel“ nennen (erinnert an Terroranschläge); der Titel ist „Das Schwarze Brett“.

## Technische Vorgaben
Statische Dateien, ausgeliefert von GitHub Pages aus `main`. Kein Build-Schritt.

## Ausbaustufen
1. Schwarzes Brett mit allen öffentlichen Projekten (fertig).

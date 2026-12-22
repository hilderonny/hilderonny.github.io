# hilderonny.github.io

Das Schwarze Brett: zentrale Einstiegsseite zu meinen Spielen, Lern-Apps und Werkzeugen.

**Adresse:** https://hilderonny.github.io

- Jedes spielbare Projekt hängt als Aushang an der Tafel, mit Zielgerät (Smartphone, PC mit Tastatur oder alle Geräte).
- Werkzeuge stehen unter „Aus der Schmiede“ und verlinken auf ihr Repository.
- Keine Anmeldung, kein Tracking, keine fremden Server: Die Schriften liegen im Repository.

## Neues Projekt aufhängen
Einen Eintrag in `assets/projects.js` unter `NOTICES` ergänzen (Name, Text, Link, Zielgerät, Siegelfarbe) und einen Screenshot unter `assets/shots/<id>.webp` (320×180) ablegen.

## Lokal ansehen und prüfen
```
python3 -m http.server   # dann http://localhost:8000
npm run check            # Tests, laufen auch vor jedem Commit
```

## Lizenzen
Code: 0BSD (siehe `LICENSE`). Schriften UnifrakturMaguntia, MedievalSharp und Alegreya: SIL Open Font License 1.1.

Entwickelt mit [Claude Code](https://claude.com/claude-code) nach dem Ablauf aus `CLAUDE.md`.

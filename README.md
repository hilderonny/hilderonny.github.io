# KI-Projektvorlage

Vorlage für Softwareprojekte, die ein Mensch (der **Auftraggeber**) gemeinsam mit [Claude Code](https://claude.com/claude-code) plant und umsetzt. Die Vorlage enthält keinen Anwendungscode, sondern einen erprobten Arbeitsablauf:

- feste Orte für Spezifikation, Entscheidungen, Pläne und Projektstand,
- Skills (`/start-project`, `/plan-milestone`, `/implement-plan`, `/close-session`, `/change-process`), die Claude durch jeden Schritt führen,
- automatische Prüfungen, die verhindern, dass die Anweisungen für Claude mit der Zeit ausufern oder veralten.

Ziel: Jede Claude-Sitzung kann frisch starten, findet in wenigen hundert Wörtern alles Nötige und setzt einen Meilenstein ohne Rückfragen um.

## Für wen?

- Du möchtest ein eigenes Softwareprojekt mit Claude Code umsetzen und dabei Ziel, Umfang und Oberfläche selbst bestimmen.
- Du willst, dass Entscheidungen und Stand im Repository stehen und nicht im Chatverlauf verloren gehen.
- Du arbeitest auf Deutsch: Spezifikation, README und Oberfläche sind deutsch, alles, was Claude intern liest, ist englisch (siehe [Sprache ändern](#anpassen)).

## Voraussetzungen

- [Claude Code](https://claude.com/claude-code) (CLI, Desktop, Web oder IDE)
- Node.js ≥ 22 (für `npm run check`)
- Git, optional GitHub für die mitgelieferte CI

## Schnellstart

1. **Repository anlegen:** Auf GitHub „Use this template“ wählen – oder klonen und die Git-Historie neu beginnen:
   ```bash
   git clone https://github.com/hilderonny/kiprojektvorlage.git mein-projekt
   ```
   ```bash
   cd mein-projekt && rm -rf .git && git init
   ```
2. **Erste Sitzung starten** (im Projektordner `claude` aufrufen) und die Idee in eigenen Worten beschreiben: „Ich möchte … bauen“. Claude führt mit `/start-project` durch Zweck, Funktionen, Abgrenzung, Plattform, Technik und Ausbaustufen und schreibt daraus `docs/spec.md`, `CLAUDE.md`, erste Entscheidungen und die Meilensteinliste.
3. **Spezifikation lesen und freigeben**, dann: „Plane M1“.
4. **In einer neuen Sitzung umsetzen lassen:** „Setze `plans/M1-….md` um“.

Beim ersten Sitzungsstart aktiviert ein Hook den Git-Pre-Commit-Hook (`.githooks/pre-commit`), sodass nur mit grüner Prüfung committet wird.

## Arbeitsweise

| Schritt | Auftraggeber sagt | Claude nutzt | Ergebnis |
|---|---|---|---|
| Starten (einmalig) | „Ich möchte … bauen“ | `/start-project` | `docs/spec.md`, ausgefüllte `CLAUDE.md`, Meilensteine |
| Planen | „Plane M2: Export“ | `/plan-milestone` | `plans/M2-export.md` mit verbindlichen Entscheidungen |
| Umsetzen (frische Sitzung) | „Setze `plans/M2-export.md` um“ | `/implement-plan` | Code, Tests, Doku – ohne Rückfragen |
| Abschließen | „Schließe die Sitzung ab“ | `/close-session` | Status aktuell, geprüft, committet, gepusht |
| Regeln ändern | „Ändere den Prozess: …“ | `/change-process` | Entscheidung notiert, alle Stellen angepasst |

Planen und Umsetzen laufen bewusst in getrennten Sitzungen: Der Plan muss so vollständig sein, dass eine Sitzung ohne Vorwissen ihn umsetzen kann.

## Grundsätze

- **Der Auftraggeber entscheidet, Claude setzt um.** Jede Entscheidung steht als eigene Datei mit Kontext, Begründung und verworfenen Alternativen in `docs/decisions/` und gilt, bis eine neue sie ersetzt. Fehlt ein Detail, trifft Claude eine Annahme und legt sie dort mit Status `assumption` ab – du kannst sie später kippen.
- **Jede Sitzung beginnt frisch.** Was die nächste Sitzung wissen muss, steht in `docs/status.md`, nicht im Gesprächsverlauf.
- **Kurze Pflichtlektüre.** `CLAUDE.md` und `docs/status.md` haben Wortlimits; alles Weitere liest Claude nur bei Bedarf.
- **Regeln werden geprüft, nicht nur beschrieben.** Was sich maschinell prüfen lässt, steht als Test in `tests/`.
- **Ein Repository pro Sitzung**, damit nur eine `CLAUDE.md` geladen wird.

## Aufbau

```
CLAUDE.md                 Ziel, Befehle, harte Regeln, Doku-Karte (≤ 400 Wörter)
docs/spec.md              fachliche Vorgabe des Auftraggebers (deutsch)
docs/status.md            Stand und nächster Schritt (≤ 300 Wörter)
docs/decisions/           eine Datei je Entscheidung/Annahme + Index (README.md)
docs/architecture/        Index + eine Datei je Thema
docs/glossary.md          Fachbegriff ↔ Bezeichner ↔ Oberflächentext
docs/archive.md           Erledigtes, keine Pflichtlektüre
docs/meta/authoring.md    Regeln, wie Anweisungen für Claude geschrieben werden
docs/meta/limits.json     Wortlimits und Pflichtdateien
plans/                    ein Plan je Meilenstein, Vorlage in plans/README.md
.claude/settings.json     Modell (Opus), SessionStart-Hook
.claude/skills/           start-project, plan-milestone, implement-plan, close-session, change-process
.githooks/pre-commit      führt npm run check aus
.github/workflows/        CI: check (Deploy-Job mit `needs: check` ergänzen)
tests/meta.test.mjs       prüft Limits, Verweise, Nummerierung, Planform, Platzhalter
```

## Was `npm run check` prüft

- Pflichtdateien sind vorhanden, Wortlimits werden eingehalten.
- Alle in `CLAUDE.md` genannten Pfade und Skills existieren.
- `CLAUDE.md` enthält keinen Projektstand.
- Entscheidungen sind lückenlos nummeriert, vollständig gegliedert und stehen mit aktuellem Status im Index.
- Meilensteine stehen genau einmal in `docs/status.md`, verlinkte Pläne existieren und folgen der Vorlage.
- Skills haben Namen und Beschreibung.
- Nach dem Projektstart sind keine `<Platzhalter>` mehr in `CLAUDE.md`.

Eigene Prüfungen (Lint, Tests, Build) ergänzt du im Skript `check` in `package.json`.

## Anpassen

- **Limits und Schreibregeln:** `docs/meta/limits.json` und `docs/meta/authoring.md`. Änderungen sind Entscheidungen des Auftraggebers; Claude hebt kein Limit an, um eine Prüfung zu bestehen.
- **Modell:** `"model": "opus"` in `.claude/settings.json` (Entscheidung `0001`). In Cloud-Sitzungen zusätzlich beim Start Opus wählen.
- **Sprache:** Festgelegt in `CLAUDE.md` (Abschnitt „Rules“). Wer Spezifikation und Oberfläche auf Englisch möchte, ändert das über `/change-process`.
- **Prozess:** Jede Änderung am Ablauf über `/change-process` – so entstehen Entscheidungsdatei, angepasste Regeln und Tests in einem Commit.

## Lizenz

[0BSD](LICENSE) – frei nutzbar, ohne Namensnennung. Für dein eigenes Projekt kannst du `LICENSE` durch eine beliebige Lizenz ersetzen.

---
name: writing-plans
description: Nutze dies, wenn ein freigegebenes Design oder klare Anforderungen für eine mehrschrittige Änderung an SafePact Mind vorliegen, bevor Code angefasst wird. Erstellt einen kleinteiligen Umsetzungsplan, der vor dem Coden abgenickt wird.
---

# Umsetzungspläne schreiben (angepasst für SafePact Mind)

Schreib den Plan so, dass jemand ohne Kenntnis von Projekt und Gespräch
ihn umsetzen könnte. Was diese Person nicht wissen kann, ist das, was
entschieden wurde: welche Dateien, welche Namen, welche Texte, woran man
sieht, dass ein Schritt klappt. Genau das gehört in den Plan. Kleine
Schritte, nichts doppelt, nichts auf Vorrat.

Das ist die Phase **Planen** aus der CLAUDE.md: **Der Plan braucht ein
ausdrückliches OK, bevor gecodet wird.**

**Ablage:** `docs/plans/JJJJ-MM-TT-<thema>.md`. Nicht committen.
Für sehr kleine Änderungen reicht der Plan direkt im Chat oder in der
Aufgabenliste der App; sag dann, dass du keine Datei anlegst.

## Umfang prüfen

Deckt das Design mehrere unabhängige Teile ab (z. B. neuer Screen plus
Umbau des Zustands), schlag getrennte Pläne vor. Jeder Plan soll am Ende
einen Prototyp ergeben, der im Browser funktioniert.

## Betroffene Stellen zuerst

Bevor du Schritte festlegst: Liste auf, was angelegt oder geändert wird
und wofür.

- `app.js`: welcher Abschnitt (`Icons`, `Zustand`/`S`/`DEF`, Bausteine,
  `SCREENS`, `ORDER`, `HELP`, Hilfsfunktionen, Router, Events)
- `style.css`: neue Klassen, Variablen in `:root`, Dark-Theme
- `index.html`, `assets/`, `README.md`, `CLAUDE.md` (wenn sich
  Screen-IDs oder Aufbau ändern)
- Folge den bestehenden Mustern: neuer Screen = Eintrag in `SCREENS`
  **und** `ORDER`; neue Interaktion = `data-*`-Attribut im zentralen
  Click-Listener, kein eigener Listener; neue gespeicherte Werte in `S`
  **und** `DEF`.

## Schritte

Jeder Schritt ist eine Handlung mit prüfbarem Ergebnis:

- „Screen `abendritual` in `SCREENS` anlegen (n, t, r)“
- „`abendritual` in `ORDER` nach `abend` einfügen“
- „Im Browser `index.html#abendritual` öffnen: Titel, Hilfe-Button,
  Zurück funktionieren, Konsole ohne Fehler“

**Kein Commit pro Schritt.** Committet wird am Ende, nach Zustimmung.
Es gibt keine automatischen Tests; die Prüfung ist der Browser
(Screen per `#id` öffnen, klicken, Konsole lesen, schmale Ansicht unter
820 px, Dark-Theme, Tastatur-Fokus).

## Kopf des Plans

```markdown
# [Vorhaben] – Umsetzungsplan

**Ziel:** [ein Satz]
**Ansatz:** [2–3 Sätze]
**Design:** [Pfad zum Design-Dokument oder „im Chat freigegeben“]

## Feste Regeln
[Die betroffenen Leitplanken aus der CLAUDE.md, je eine Zeile, z. B.
Hilfe-Button auf jedem Screen, nichts wird gesendet, keine Diagnose-
Sprache, duzen/gendern, reines HTML/CSS/JS, Barrierefreiheit.]

## Worauf beim Prüfen achten
[Bis zu fünf Fälle, die leicht übersehen werden, mit dem erwarteten
Verhalten: z. B. leerer localStorage beim ersten Start, Reset unter
Profil, Dark-Theme, schmaler Bildschirm, Bedienung nur mit Tastatur,
sehr lange Eingaben, Direktsprung per URL-Hash.]

---
```

## Aufbau einer Aufgabe

```markdown
### Aufgabe N: [Name]

**Dateien:** `app.js` (SCREENS, ORDER), `style.css` (neue Klasse .xyz)

- [ ] Schritt 1: [konkrete Änderung, mit exakten Namen und Texten]
- [ ] Schritt 2: [...]
- [ ] Prüfen: `index.html#<id>` öffnen; erwartet: [was man sieht/
      was passiert]; Konsole ohne Fehler
```

Ein Schritt nennt genau so viel, dass nur eine sinnvolle Umsetzung
bleibt: exakte IDs, Funktionsnamen, Texte (genau so, wie sie in der App
stehen sollen), Farben als vorhandene CSS-Variablen. Code-Blöcke nur für
Texte oder Logik, die nicht anders festgelegt sind. Nichts wie „TBD“,
„Randfälle behandeln“ oder ein Name, den keine Aufgabe definiert.

## Selbstprüfung

1. **Abdeckung:** Gibt es für jede Anforderung aus dem Design eine Aufgabe?
2. **Eindeutigkeit:** Lässt jeder Schritt nur eine sinnvolle Umsetzung zu?
3. **Namen:** Heißen IDs, Funktionen und Klassen überall gleich?
4. **Leitplanken:** Verletzt irgendein Schritt eine Regel der CLAUDE.md?
5. **Verhältnis:** Ist der Plan länger als der Code, den er beschreibt?
   Dann kürzen.

Fehler direkt im Plan korrigieren.

## Übergabe

„Der Plan liegt unter `docs/plans/<datei>.md`. Schau ihn dir bitte an:
Passt er? Mit deinem OK setze ich ihn hier Schritt für Schritt um und
prüfe jeden Schritt im Browser. Committet wird erst danach, wenn du
zustimmst.“

Dann auf das OK warten. Beim Umsetzen am Ende `verification-before-completion`
anwenden.

---
Angepasst aus „superpowers“ von Jesse Vincent (MIT-Lizenz), siehe
`.claude/skills/SUPERPOWERS-LICENSE.md`.

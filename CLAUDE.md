# CLAUDE.md · SafePact Mind

Klickbarer Web-Prototyp der **SafePact Mind** App: Selbstfürsorge und Stressprävention für junge Freiwillige im FSJ (16–27). Vorlage sind die Figma-Screens „Nur FSJ v4“. Maskottchen: **Armando**.

## Starten
- `index.html` direkt im Browser öffnen. Kein Build, keine Abhängigkeiten, kein Server nötig.
- Direkt zu einem Screen springen: `index.html#<screen-id>` (z. B. `#atmung`).
- Desktop: Seitenleiste mit allen Screens + Handy-Rahmen (390×812). Unter 820 px füllt die App den Bildschirm.

## Dateien
| Datei | Inhalt |
|---|---|
| `index.html` | Gerüst: Seitenleiste (`#jump`), Handy-Rahmen (`#app`), lädt Google Fonts, `style.css`, `app.js` |
| `style.css` | Gesamtes Styling, Farben als CSS-Variablen in `:root`, Dark-Theme über `:root[data-theme=dark]` |
| `app.js` | Gesamte Logik: Icons, Zustand, Screens, Router, Events |
| `assets/` | `logo.jpg`, `armando.png`, `armando-kopf.png`, `blattzweig.svg` |
| `README.md` | Kurzbeschreibung für Menschen |

## Aufbau von `app.js`
Abschnitte sind mit `// ---------- Name ----------` markiert:
- **Icons**: `P` (SVG-Pfade), `ic(name, size, stroke)` erzeugt ein Linien-Icon.
- **Zustand**: Objekt `S` (Regler, Pakt, Farbe, Modus …), gespeichert unter localStorage-Key `safepact-mind-v1` über `save()`. `DEF` = Standardwerte für den Reset.
- **Bausteine**: `helpBtn`, `back`, `tabbar`, `slider`, `seg`, `armando`, `kopf`.
- **Screens**: Objekt `SCREENS` mit Einträgen `{ n: Nummer, t: Titel, light?: helle Statusleiste, r: () => HTML }`.
- **`ORDER`**: Reihenfolge der Screens in der Seitenleiste. Neuer Screen = Eintrag in `SCREENS` **und** in `ORDER`.
- **Hilfe**: `HELP` (Bottom-Sheet mit Krisennummern), geöffnet über `openHelp()`.
- **Hilfsfunktionen**: `zone()` (Grün/Gelb/Rot aus Energie, Anspannung, Schlaf), `gauge()` (Barometer-SVG), `face()`.
- **Router**: `show(id, help)` rendert einen Screen und setzt den URL-Hash; `go(id)`; `breathe()` für die Box-Atmung.
- **Events**: Ein zentraler Click-Listener reagiert auf `data-*`-Attribute (`data-go`, `data-jump`, `data-help`, `data-seg`, `data-pakt`, `data-reset`, …). Neue Interaktionen über solche Attribute anbinden, nicht über eigene Listener.

## Screens (IDs)
`splash`, `intro`, `ueber-dich`, `privat`, `pakt`, `erinnerungen` (Onboarding) · `start` (Heute) · `pfad` / `schlicht` (Lernpfad) · `checkin`, `danke`, `atmung`, `wirkung` · `barometer`, `uebungen`, `armando`, `profil`, `abend`, `sperrbildschirm`, `zurueck`, `rote-zone`

## Design
- Farben (`style.css` `:root`): Teal `#5CC4B5`, Teal dunkel `#1B6F66`, Navy `#14284D`, Creme `#FFFBF1`, Koralle `#EF7B5E`, Sonne `#F8C46A`, Salbei `#7FA35B`, Rot `#D9573A`.
- Schriften: **Fraunces** (Überschriften), **Nunito** (Text).
- Armando-Farbvarianten über CSS-Filter in `FARBEN` (`app.js`).
- Barrierefreiheit beibehalten: `aria-*`, sichtbarer Fokus (`:focus-visible`), Alt-Texte, `role="dialog"` beim Hilfe-Sheet.

## Inhaltliche Leitplanken (nicht verletzen)
- **Kein Konto, keine Anmeldung, nichts wird gesendet.** Alle Daten nur lokal (localStorage), löschbar unter Profil.
- **Prävention und Selbstfürsorge, keine Diagnose, keine Therapie.** Keine medizinischen Versprechen formulieren.
- **Hilfe-Button auf jedem Screen.** Krisennummern im `HELP`-Sheet nicht entfernen; Änderungen daran prüfen:
  - krisenchat (unter 25, WhatsApp/SMS): https://krisenchat.de
  - TelefonSeelsorge: 0800 111 0 111
  - Nummer gegen Kummer: 116 111
  - Ärztlicher Bereitschaftsdienst: 116 117
  - Notruf: 112
  - Therapeut*innen-Suche: https://www.therapie.de/psychotherapie/
- Sprache: Deutsch, duzen, warm und entlastend („Du musst heute nichts leisten“). Gendern mit Sternchen.
- Zielgruppe FSJ: Beispiele aus dem Einsatzalltag (Training, Camp-Planung); Einsatzstelle erfährt nichts.

## Arbeitsweise
- Jede Coding-Aufgabe in vier Phasen: **Erkunden → Planen (OK abwarten) → Coden (im Browser prüfen) → Committen** (nach Zustimmung).
- Reines HTML/CSS/JS bleiben: keine Frameworks, kein Build-Schritt, keine externen Bibliotheken ohne Rücksprache.
- Commit-Nachrichten auf Deutsch.

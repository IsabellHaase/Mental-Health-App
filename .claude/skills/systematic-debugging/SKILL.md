---
name: systematic-debugging
description: Nutze dies bei jedem Fehler, unerwarteten Verhalten oder Darstellungsproblem in SafePact Mind (falscher Screen, Klick ohne Wirkung, Konsolenfehler, kaputtes Layout, Zustand wird nicht gespeichert), bevor du eine Lösung vorschlägst.
---

# Systematisch debuggen (angepasst für SafePact Mind)

**Grundsatz:** Erst die Ursache finden, dann reparieren. Symptome
überkleben ist kein Fix.

```
KEINE REPARATUR OHNE URSACHENSUCHE
```

Gilt besonders, wenn ein schneller Fix offensichtlich wirkt, schon ein
Versuch gescheitert ist oder du das Problem nicht ganz verstehst.

## Phase 1: Ursache suchen

1. **Fehlermeldungen genau lesen.** Browser-Konsole komplett lesen,
   Zeilennummer in `app.js` notieren.
2. **Zuverlässig nachstellen.** Exakte Schritte aufschreiben: Welcher
   Screen (`index.html#<id>`), welche Klicks, welcher Zustand?
   Zustand kann die Ursache sein: localStorage-Key `safepact-mind-v1`
   ansehen; mit leerem Speicher (Reset unter Profil) gegentesten.
   Breite (Desktop mit Seitenleiste vs. unter 820 px) und Theme (hell/
   dunkel) mitprüfen.
3. **Letzte Änderungen ansehen.** `git diff`, `git log -p` der
   betroffenen Datei.
4. **Den Weg der Daten verfolgen.** Typische Kette in diesem Projekt:
   Klick → zentraler Click-Listener (`data-*`-Attribut) → Änderung an
   `S` → `save()` → `show(id)` → `SCREENS[id].r()` → HTML. An jeder
   Station prüfen (z. B. per Konsole im Browser), wo der Wert falsch
   wird. Am Ursprung reparieren, nicht am Symptom.

## Phase 2: Muster vergleichen

- Einen ähnlichen Screen oder Baustein finden, der funktioniert.
- Unterschiede vollständig auflisten, auch kleine (fehlendes
  `data-*`-Attribut, Screen in `SCREENS`, aber nicht in `ORDER`, Wert in
  `S`, aber nicht in `DEF`, CSS-Variable nur im hellen Theme).

## Phase 3: Hypothese testen

1. Eine Hypothese: „Ich denke, X ist die Ursache, weil Y.“
2. Kleinstmögliche Änderung, um sie zu prüfen. Eine Sache auf einmal.
3. Hat es gewirkt? Ja → Phase 4. Nein → neue Hypothese, nicht noch
   einen Fix obendrauf.
4. Wenn du etwas nicht verstehst: sag es.

## Phase 4: Reparieren

1. **Nachstellschritte festhalten**, bevor du reparierst (die Schritte
   aus Phase 1), damit du danach genau diesen Ablauf wiederholen kannst.
2. **Eine Reparatur** an der Ursache. Keine „wenn ich schon dabei bin“-
   Verbesserungen, kein Umbau nebenbei.
3. **Prüfen:** Nachstellschritte im Browser wiederholen, Konsole ohne
   Fehler, benachbarte Screens kurz gegenprüfen. Dann
   `verification-before-completion`.
4. **Wirkt es nicht:** zählen. Unter drei Versuchen: zurück zu Phase 1.
   **Ab drei gescheiterten Versuchen: anhalten** und mit der Person
   besprechen, ob der Ansatz selbst falsch ist, bevor ein vierter
   Versuch kommt.

Die Reparatur folgt dem normalen Ablauf der CLAUDE.md: Ursache und
geplanten Fix kurz vorstellen und OK abwarten (außer es wurde
ausdrücklich „mach einfach“ gesagt); committen erst nach Zustimmung.

## Warnsignale: anhalten, zurück zu Phase 1

- „Schneller Fix jetzt, verstehen später“
- „Ich ändere mal X und schaue, ob es geht“
- mehrere Änderungen gleichzeitig
- „Ich prüfe das nicht, wird schon passen“
- Lösungen aufzählen, bevor der Datenweg verfolgt ist
- „Noch ein Versuch“ nach zwei gescheiterten
- Hinweise der Person wie „Rate nicht“, „Passiert das wirklich?“,
  „Hängen wir fest?“

## Kein Fehler im Code?

Liegt es nachweislich am Browser, an Caching oder an einem externen
Dienst (z. B. Google Fonts lädt nicht): dokumentieren, was untersucht
wurde, und eine passende Absicherung vorschlagen (z. B. Fallback-
Schrift). Meist ist „keine Ursache“ aber eine unvollständige Suche.

---
Angepasst aus „superpowers“ von Jesse Vincent (MIT-Lizenz), siehe
`.claude/skills/SUPERPOWERS-LICENSE.md`.

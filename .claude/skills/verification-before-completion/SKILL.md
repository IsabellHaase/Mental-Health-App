---
name: verification-before-completion
description: Nutze dies, bevor du eine Änderung an SafePact Mind als fertig, behoben oder funktionierend bezeichnest und bevor ein Commit vorgeschlagen wird. Verlangt einen frischen Nachweis im Browser statt Vermutungen.
---

# Nachweis vor „fertig“ (angepasst für SafePact Mind)

**Grundsatz:** Erst der Nachweis, dann die Aussage.

```
KEINE FERTIG-MELDUNG OHNE FRISCHEN NACHWEIS
```

Wenn du die Prüfung nicht in dieser Runde gemacht hast, darfst du nicht
behaupten, dass es funktioniert.

## Ablauf vor jeder Erfolgsmeldung

1. **Festlegen:** Welche Prüfung beweist die Aussage?
2. **Durchführen:** frisch und vollständig, nicht aus dem Gedächtnis.
3. **Lesen:** Was zeigt der Browser, was steht in der Konsole?
4. **Abgleichen:** Bestätigt das die Aussage?
   - Nein: den tatsächlichen Stand mit Beleg nennen.
   - Ja: die Aussage mit Beleg machen.

## Was in diesem Projekt als Nachweis zählt

Es gibt keinen Build und keine automatischen Tests. Nachweis ist der
Browser (Browser-Bereich der App, `index.html` bzw. `index.html#<id>`):

| Aussage | Nachweis | Reicht nicht |
|---|---|---|
| Screen funktioniert | Screen per `#id` geöffnet, Inhalt gelesen (`read_page`/Screenshot), Klickwege durchgegangen | „Code sieht richtig aus“ |
| Keine Fehler | Konsole nach dem Laden und nach den Klicks gelesen: keine Fehler | ein früherer Lauf |
| Fehler behoben | genau die Nachstellschritte des Fehlers wiederholt, Fehler tritt nicht mehr auf | „Ursache geändert, sollte gehen“ |
| Zustand wird gespeichert | Wert geändert, Seite neu geladen, Wert noch da; Reset unter Profil leert ihn | nur `save()` aufgerufen |
| Sieht überall gut aus | Desktop mit Seitenleiste **und** schmal (unter 820 px, z. B. 375 px); hell **und** dunkel | nur eine Ansicht |
| Barrierefrei | per Tastatur erreichbar, Fokus sichtbar, `aria-*`/Alt-Texte vorhanden | „ist ja ein Button“ |
| Anforderungen erfüllt | Plan bzw. Design Punkt für Punkt abgehakt | „Screen läuft“ |
| Sub-Agent ist fertig | `git diff` angesehen und selbst geprüft | Bericht des Agenten |

## Pflicht-Check vor jedem Commit-Vorschlag

Zusätzlich zur eigentlichen Änderung kurz prüfen (Leitplanken der
CLAUDE.md):

- [ ] Hilfe-Button ist auf jedem betroffenen Screen da und öffnet das
      Hilfe-Sheet; Krisennummern unverändert
- [ ] Nichts wird gesendet: keine neuen externen Anfragen (Netzwerk-
      Tab), keine neuen Bibliotheken
- [ ] Keine Diagnose- oder Heilsversprechen in neuen Texten
- [ ] Deutsch, duzen, gendern mit Sternchen
- [ ] Neue Screens stehen in `SCREENS` **und** `ORDER`
- [ ] `git diff` enthält nur, was zur Aufgabe gehört

Dann den Stand berichten, inklusive dessen, was **nicht** geprüft wurde,
und fragen, ob committet werden soll. Nicht selbst committen.

## Warnsignale

- „sollte“, „müsste“, „scheint zu“
- Zufriedenheit vor der Prüfung („Super!“, „Fertig!“)
- Commit vorschlagen ohne Browser-Prüfung
- einem Agenten-Bericht glauben
- nur eine Ansicht geprüft
- „nur dieses eine Mal“

---
Angepasst aus „superpowers“ von Jesse Vincent (MIT-Lizenz), siehe
`.claude/skills/SUPERPOWERS-LICENSE.md`.

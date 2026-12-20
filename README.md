# SafePact Mind · Klickbarer Prototyp

Web-Prototyp der SafePact Mind App für FSJler (16–27), gebaut nach den Figma-Screens „Nur FSJ v4“.

**Starten:** `index.html` im Browser öffnen (kein Build nötig).
Auf großen Bildschirmen zeigt eine Seitenleiste alle Screens, auf dem Handy füllt die App den Bildschirm.

## Was klickbar ist
- Onboarding: Splash → Armando → Über dich → Wer sieht was → Pakt schließen → Erinnerungen
- Tagesimpuls: Beim ersten Öffnen am Tag ploppt ein kurzer Impuls auf (merken möglich)
- Chat mit Armando (runder Knopf unten rechts): kurzes Gespräch zu Stresslevel, Belastungsbereichen und Reflexion, danach passende Methoden. Regelbasiert, keine KI; bei Krisenwörtern zeigt er sofort die Hilfe-Nummern
- Stresstagebuch (Tab 4): Kurve der letzten 14 Tage, „Was dich am meisten belastet“ und alle Einträge aus Chat und Check-in
- Avatar anpassen (Profil): 3D-Armando in 7 Farben, Kopfbedeckung, Extras, eigener Name
- Tab 1 „Heute“: Stressbarometer und Check-in mit Armando auf einem Screen, das Barometer reagiert live auf die Regler
- Tab 2 „Lernpfad“: Fortschrittspfad oder Schlicht-Modus (umschalten unter Profil)
- Check-in → Danke & Impuls → Box-Atmung (animiert) → Wirkung
- Barometer-Verlauf, Übungen mit Filter und Suche
- Profil, Armando anpassen (Farben), Abend-Abschluss, Sperrbildschirm, Willkommen zurück, Rote Zone
- Hilfe-Button auf jedem Screen mit Krisen-Nummern

## Dateien
- `index.html`, `style.css`, `app.js`: der Prototyp (reines HTML/CSS/JS)
- `avatar.js`: 3D-Armando mit Farben und aufgesetzten Extras
- `assets/`: Logo, Armando als 3D-Render in allen Farben (ganz und Kopf), Blattzweig
- `assets/icons/`: 12 gerenderte 3D-Icons (Tab-Leiste, Übungen, Check-in, Hilfe)

Kein Konto, keine Anmeldung: Alle Eingaben werden nur lokal im Browser gespeichert (localStorage) und lassen sich unter Profil löschen. Nichts wird gesendet. Prävention und Selbstfürsorge, keine Diagnose, keine Therapie.

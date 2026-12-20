# SafePact Mind · Klickbarer Prototyp

Web-Prototyp der SafePact Mind App für FSJler (16–27), gebaut nach den Figma-Screens „Nur FSJ v4“.

**Starten:** `index.html` im Browser öffnen (kein Build nötig).
Auf großen Bildschirmen zeigt eine Seitenleiste alle Screens, auf dem Handy füllt die App den Bildschirm.

## Was klickbar ist
- Splash: Logo-Medaille mit 3D-Blättern, die an den Seiten im Wind wiegen und von oben fallen (bei „Bewegung reduzieren“ ruhig)
- Onboarding: Splash → Willkommen → Über dich → Wer sieht was → Pakt schließen → Erinnerungen
- Tagesimpuls: Bei jedem Öffnen der App ein eigener Screen mit einem neuen Spruch, danach steht er unten auf „Heute“
- Tab 1 „Heute“: Stressbarometer und Check-in mit Armando auf einem Screen, das Barometer reagiert live auf die Regler
- Chat mit Armando (runder Knopf unten rechts): kurzes Gespräch zu Stresslevel, Belastungsbereichen und Reflexion, danach passende Methoden. Regelbasiert, keine KI; bei Krisenwörtern zeigt er sofort die Hilfe-Nummern
- Tab 2 „Lernpfad“ (ohne Armando): 8 Lektionen zu wichtigen Themen (Stress, Signale, Grenzen, Schlaf, Gespräche mit der Anleitung, Warnzeichen, Resilienz, Hilfe holen), jede mit kurzen Karten und einer Quizfrage. Schlicht-Modus als Liste
- Check-in → Danke & Impuls → Box-Atmung (animiert) → Wirkung
- Stresstagebuch (Tab 4): Kurve der letzten 14 Tage, „Was dich am meisten belastet“ und alle Einträge aus Chat und Check-in
- Profil: eigener Avatar aus 8 animierten Figuren (Menschen und Tiere) mit Namen, FSJ-Kalenderblatt, das die verbleibenden Tage herunterzählt (Zeitraum einstellbar), Abzeichen von Achtsamkeits-Anfänger*in bis Brain-Master
- Barometer-Verlauf, Übungen mit Filter und Suche, Abend-Abschluss, Sperrbildschirm, Willkommen zurück, Rote Zone
- Hilfe-Button auf jedem Screen mit Krisen-Nummern

## Dateien
- `index.html`, `style.css`, `app.js`: der Prototyp (reines HTML/CSS/JS)
- `avatar.js`: 3D-Armando
- `assets/`: Logo, Armando als 3D-Render (ganz und Kopf), Blattzweig
- `assets/icons/`: 12 gerenderte 3D-Icons (Tab-Leiste, Übungen, Check-in, Hilfe)
- `assets/figuren/`: 8 Avatar-Figuren
- `assets/abzeichen/`: 8 Abzeichen
- `assets/blaetter/`: 3D-Blätter für den Splash

Kein Konto, keine Anmeldung: Alle Eingaben werden nur lokal im Browser gespeichert (localStorage) und lassen sich unter Profil löschen. Nichts wird gesendet. Prävention und Selbstfürsorge, keine Diagnose, keine Therapie.

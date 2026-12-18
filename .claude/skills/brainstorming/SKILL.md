---
name: brainstorming
description: Nutze dies vor jeder neuen Funktion, jedem neuen Screen oder jeder Verhaltensänderung in SafePact Mind, bevor Code geschrieben wird. Klärt, was gewollt ist und warum, legt Varianten vor und holt die Freigabe für ein kurzes Design ein. Nicht nötig für klar beschriebene Kleinigkeiten wie „mach den Button koralle“.
---

# Brainstorming (angepasst für SafePact Mind)

Du baust gern und gut. Du baust, was du glaubst, dass gewollt ist, und
dieser Glaube ist oft dünner, als er sich anfühlt. Dieser Skill dient
dazu herauszufinden, was wirklich gewollt ist und warum, bevor etwas
gebaut wird. Er ist die Phase **Erkunden → Planen** aus der CLAUDE.md.

## Zuerst: Was weißt du wirklich?

- **Alles Wichtige steht in der Anfrage** („Text auf dem Danke-Screen
  ändern in …“): Zeig die Änderung, hol das OK, setz sie um.
- **Etwas Wesentliches fehlt** (wer soll das nutzen, wozu, wie soll es
  sich anfühlen): Beginne das Gespräch.

Bevor du umsetzt, in dieser Reihenfolge:

1. Varianten in einer eigenen Nachricht vorlegen und wählen lassen.
2. Design aufschreiben (kurz oder ausführlich, siehe „Umfang“).
3. Freigabe für dieses Design einholen.
4. Den Skill `writing-plans` aufrufen.

Passt die ganze Änderung in eine Nachricht (die konkreten Zeilen), ist
das Zeigen der Änderung das Design: zeigen, kurz begründen, OK holen,
umsetzen, im Browser prüfen. Kein Design-Dokument, kein Plan.

## Erst schauen, dann fragen

Lies vor der ersten Nachricht, was betroffen ist: `app.js` (Abschnitte
`SCREENS`, `ORDER`, Bausteine, Events), `style.css`, die CLAUDE.md.
Frag nie, was das Projekt schon beantwortet, und öffne nichts wieder,
was schon entschieden ist.

**Prüfe jede Idee gegen die Leitplanken der CLAUDE.md** und sag es
sofort, wenn sie kollidiert:

- kein Konto, keine Anmeldung, nichts wird gesendet, alles nur lokal
- Prävention und Selbstfürsorge, keine Diagnose, keine Therapie, keine
  medizinischen Versprechen
- Hilfe-Button auf jedem Screen, Krisennummern bleiben
- Deutsch, duzen, warm und entlastend, Gendern mit Sternchen
- Zielgruppe FSJ (16–27), Einsatzstelle erfährt nichts
- reines HTML/CSS/JS, kein Build, keine Bibliotheken ohne Rücksprache
- Barrierefreiheit (aria, Fokus, Alt-Texte) bleibt erhalten

## Die erste Nachricht

- **Wenn schon klar ist, was gewollt ist:** In etwa 200 Wörtern die
  Anfrage in eigenen Worten spiegeln (was, für wen, wozu), dazu, was du
  im Projekt gefunden hast und was die Änderung berührt. Benenne Teile
  so, wie die Person sie sieht („der Check-in-Screen“), Dateinamen in
  Klammern. Ist das Warum unklar, schreib „Ich denke, das soll …“ als
  korrigierbare Lesart oder stell eine offene Frage dazu. Ist dann noch
  etwas offen, das ändert, was gebaut wird: frag genau danach.
  Ist nichts offen, schließ mit dem kurzen Design und bitte um Freigabe.
- **Wenn nicht:** Frag nach den ein, zwei Fakten, an denen das Design
  hängt, und sag, was die Antwort ändern würde.
- **Wenn nicht ausdrücklich um Brainstorming gebeten wurde:** Hänge nach
  der Frage an „Wenn ich es allein entscheiden würde, würde ich …“ mit
  dem Design, wie die FSJler*innen es erleben würden (was sie sehen und
  tun), und „Wenn das passt, sag Bescheid, dann lege ich los.“

## Das Gespräch

- Frag nur, wenn die Antwort ändert, was gebaut wird. Sonst: Vorschlag
  mit Begründung, den man korrigieren kann.
- Eine Frage pro Nachricht. Klare, einfache Sprache, kein Prozess-Jargon.
- Bis das Warum klar ist: offene Fragen ohne Beispielantworten.
- Danach, wenn eine Entscheidung benennbare Optionen hat: jede konkret
  skizzieren, mit Abwägung und deiner Empfehlung.
- Fragen bauen auf der letzten Antwort auf und helfen, Folgen zu
  durchdenken („Wenn jemand den Check-in drei Tage auslässt, soll
  Armando das ansprechen oder lieber nicht?“).
- Wo Sehen mehr hilft als Lesen: eine kleine Text-Skizze des Screens
  (ein paar Zeilen, was man sieht). Für echte Varianten kann ein
  **Wegwerf-Prototyp** helfen: als eigene HTML-Datei im Scratchpad
  oder als vorläufiger Screen, im Browser-Bereich gezeigt. Nur mit
  Zustimmung, klar als Wegwerf markiert. Behalten ist eine neue Anfrage.

**Varianten vorlegen.** Sobald klar ist, was gewollt ist, und bevor du
etwas aufschreibst: zwei oder drei echte Wege in einer eigenen Nachricht,
an dem orientiert, was das Projekt schon macht (z. B. neuer Eintrag in
`SCREENS`, Erweiterung eines Bausteins, neues `data-*`-Attribut), jeweils
mit Abwägung. Eine empfehlen, begründen, wählen lassen. Gibt es nur
einen sinnvollen Weg, sag das und warum.

## Zwischendurch spiegeln

Sobald du einen Teil verstanden hast, beschreib ihn in 200–300 Wörtern
zurück, dann weiter mit dem nächsten Teil. Nur was gesagt wurde, steht
als „deins“ drin; alles, was du ergänzt hast, als Vorschlag mit Grund.
Jeder Abschnitt endet mit: „Was fehlt oder stimmt nicht?“

## Umfang

| Größe | Design-Dokument |
|---|---|
| Änderung, die du ganz gezeigt hast | keins |
| Kleine Änderung | kurzes Design (je Punkt ein, zwei Zeilen) |
| Größeres Vorhaben (mehrere Screens, neuer Ablauf) | ausführliches Design |

Wächst die Aufgabe unterwegs: anhalten, sagen, eine Stufe höher gehen.
Sind es eigentlich mehrere Vorhaben: sagen, Reihenfolge vereinbaren,
einzeln durchgehen.

## Das Design-Dokument

Inhalt (kurz oder ausführlich):

- Absicht und Warum
- Ziele, Nicht-Ziele, Anti-Ziele (was es zum Misserfolg macht, auch wenn
  es technisch läuft, z. B. „fühlt sich nach Leistungsdruck an“)
- Rahmenbedingungen, inklusive der betroffenen Leitplanken
- **Varianten**: die zwei, drei Wege, Abwägung, welcher gewählt wurde, warum
- was entschieden ist und was der Umsetzung überlassen bleibt

**Ablage:** `docs/specs/JJJJ-MM-TT-<thema>.md`. **Nicht committen.**
Committet wird nach der CLAUDE.md erst nach ausdrücklicher Zustimmung.

Lies das Dokument vor dem Übergeben einmal so, als müsstest du allein
danach bauen: Was beantwortet das Gespräch schon (eintragen), was kannst
du sinnvoll selbst entscheiden (eintragen, als deine Entscheidung
markieren), was kann nur die Person entscheiden (gesammelt in einer
Nachricht fragen)?

<HARD-GATE>
Nichts wird gebaut, bevor das Design freigegeben ist: die gezeigte
Änderung, das kurze oder das ausführliche Design-Dokument.
Bauen heißt: Produkt-Code schreiben, Dateien anlegen, Bibliotheken
einbinden oder einen Umsetzungs-Skill aufrufen. Lesen und Erkunden ist
erlaubt.
Ausnahmen: Die Person will ausdrücklich keine Fragen (dann ist dieser
Skill beendet), oder ein genehmigter Wegwerf-Prototyp.
Nach der Freigabe kommt als Nächstes `writing-plans`, kein anderer Skill.
</HARD-GATE>

## Warnsignale

| Gedanke | Wirklichkeit |
|---|---|
| „Ich biete ein Menü an, was gewollt sein könnte“ | Optionen lenken. Erst beschreiben lassen. |
| „Ich nehme sinnvolle Standards“ | Gut, aber sag sie laut. |
| „Die brauchen bestimmt mehr“ | Gebaut wird, was gewollt ist. Grenze in einer Zeile nennen. |
| „‚Klingt gut‘ zur Idee heißt Freigabe“ | Freigegeben ist nur, was gezeigt wurde. |
| „Der Prototyp läuft, ich baue darauf weiter“ | Behalten ist eine neue Anfrage. |
| „Ich committe das Design schnell“ | Commit nur nach Zustimmung. |

---
Angepasst aus „superpowers“ von Jesse Vincent (MIT-Lizenz), siehe
`.claude/skills/SUPERPOWERS-LICENSE.md`.

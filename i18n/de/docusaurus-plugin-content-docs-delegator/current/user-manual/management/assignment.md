---
sidebar_position: 1
title: Zuteilung
description: Nationen, nichtstaatliche Akteure und individuelle Rollen mit dem Zuweisungsassistenten an die Bewerbungen vergeben
---

# Zuteilung

Nach dem Anmeldeschluss muss jede eingereichte Bewerbung eine Rolle erhalten: Delegationen bekommen eine Nation oder einen nichtstaatlichen Akteur, Einzelbewerbende eine individuelle Rolle (oder werden zu einer Delegation gemacht). DELEGATOR erledigt das mit dem **Zuweisungsassistenten**, einem eigenständigen Werkzeug, das in deinem Browser mit einem Abbild der Anmeldedaten arbeitet und das Ergebnis anschließend in einem Schritt zurückschreibt.

## Die vier Schritte {#the-four-steps}

Die Seite **Zuteilung** führt dich durch den Ablauf:

![Die Zuteilungsseite mit den vier nummerierten Schritten](/img/screenshots/delegator/management/assignment-page.jpg)

1. **Aktuelle Anmeldedaten herunterladen** — speichert eine JSON-Datei mit der Konferenz, allen Delegationen (Mitglieder, Bewerbungen, Betreuende) und allen Einzelbewerbenden.
2. **Assistent starten** — öffnet den Zuweisungsassistenten. Lade dort die gerade heruntergeladene Datei hoch und arbeite den Assistenten durch (siehe unten). Exportiere am Ende das Ergebnis als JSON-Datei.
3. **Datei auswählen** — wähle die exportierte Ergebnisdatei aus.
4. **Zuweisung anwenden** — schreibt das Ergebnis in DELEGATOR. Eine Meldung bestätigt, sobald es übernommen wurde.

Beim Anwenden des Ergebnisses werden:

- die Nationen und nichtstaatlichen Akteure den Delegationen und die individuellen Rollen den Einzelteilnehmenden zugeteilt,
- die im Assistenten vorgenommenen **Aufteilungen** und **Zusammenlegungen** von Delegationen umgesetzt (die ursprünglichen Delegationen werden durch die neuen ersetzt; Mitglieder und Betreuende werden übernommen),
- Einzelbewerbende, die du in Delegationen umgewandelt hast, zu echten Delegationen.

Bewerbende ohne Rolle bleiben in der Konferenz, aber ohne Zuteilung — sie zählen in den [Statistiken](./statistics) als *abgelehnt*. Die Datei muss von derselben Konferenz stammen, sonst wird sie abgelehnt.

:::warning
Teilnehmende sehen ihre Zuteilung erst, wenn du die Konferenz in die Phase **Vorbereitung** schaltest (siehe [Konferenzstatus](./settings#conference-status)). So hast du Zeit, das Ergebnis — unter [Plätze](./seats), [Teilnehmende](./participants) und [Plausibilität](./plausibility) — zu prüfen, bevor du es bekannt gibst.
:::

Nach der Zuteilung müssen die Delegationsmitglieder noch auf die Gremien ihrer Nation verteilt werden. Das kann die Delegationsleiter\*in (oder eine Betreuer\*in) im Konferenz-Dashboard erledigen; das Team kann es im Dialog [Gremienzuteilung](./participants#delegations) der Delegation tun.

## Der Zuweisungsassistent {#the-assignment-assistant}

Der Assistent (`/assignment-assistant`) läuft vollständig in deinem Browser: Deine Arbeit wird als **Projekt** im lokalen Speicher des Browsers abgelegt, sodass du ihn schließen und später auf seiner Startseite unter *Gespeicherte Projekte* weitermachen kannst. Projekte werden nicht mit deinem Team geteilt und gehen verloren, wenn du deine Browserdaten löschst — speichere den aktuellen Stand deshalb jederzeit über den Download-Button oben rechts als Datei.

Der Assistent hat fünf Tabs, die du von links nach rechts abarbeitest.

### 1. Sichtung {#1-sichtung-review}

Alle Bewerbungen, filterbar nach Schule und durchsuchbar. Zu jeder Bewerbung siehst du die Mitglieder (mit Alter und Geschlecht), Schule, Motivation, Erfahrung und die gewünschten Rollen. Du kannst:

- eine **Bewertung** von 0,5 bis 5 Sternen vergeben,
- eine **Notiz** für dich hinzufügen,
- die Bewerbung **markieren** (hervorheben),
- sie **disqualifizieren**, sodass sie von der automatischen Zuteilung ausgeschlossen wird.

Bewertungen und Markierungen beeinflussen die automatische Zuteilung, nimm diesen Schritt also ernst.

![Der Tab Sichtung mit Schulfilter und einer Bewerbungskarte mit Buttons für Bewertung, Notiz, Markierung und Disqualifizierung](/img/screenshots/delegator/management/assistant-sighting.jpg)

### 2. Gewichtung {#2-gewichtung-weighting}

Die automatische Zuteilung verwendet die *Ungarische Methode*, einen Algorithmus, der die Zuteilung mit den geringsten Gesamt-„Kosten“ findet. Die Kosten einer Bewerbung für eine Rolle entsprechen dem Rang, den die Bewerbenden dieser Rolle gegeben haben (1. Wunsch, 2. Wunsch, …). Hier legst du fest, wie sich die Sichtung darauf auswirkt:

- **Nullbewertung** (Standard 2,5) — die Bewertung, die als neutral gilt. Bewerbungen ohne Bewertung werden als neutral behandelt.
- **Multiplikator** (Standard 1) — `(Bewertung − Nullbewertung) × Multiplikator` wird als Bonus addiert. Beispiel: Bewertung 3, Nullbewertung 2, Multiplikator 2 → Bonus von 2. Setze ihn auf 0, um Bewertungen zu ignorieren.
- **Markierungsbonus** — Bonus (oder, wenn negativ, Malus) für markierte Bewerbungen.
- **Handicap für Nicht-Wünsche** (Standard −50) — wie schlecht es ist, einer Bewerbung eine Rolle zu geben, auf die sie sich nicht beworben hat.

Disqualifizierte Bewerbungen werden nie automatisch zugeteilt.

### 3. Singles {#3-singles-individual-applicants}

Teile Einzelbewerbende den individuellen Rollen zu, indem du sie aus dem Pool in eine Rolle ziehst. Bewerbende, die stattdessen als Delegierte teilnehmen sollen, kannst du auf **Zu Delegation** ziehen — sie werden im nächsten Schritt dann als Ein-Personen-Delegation behandelt. Erledige diesen Schritt vor der Zuteilung der Delegationen.

![Der Tab Singles mit dem Pool der Einzelbewerbenden und den individuellen Rollen](/img/screenshots/delegator/management/assistant-singles.jpg)

### 4. Zuweisung {#4-zuweisung-assignment}

Links stehen die Rollen (Nationen und nichtstaatliche Akteure), gruppiert nach Anzahl der Plätze; rechts die Delegationen, gruppiert nach Größe. Teile sie zu,

- **automatisch** mit **Auto-Zuteilung** je Größenkategorie — beginne mit der **größten** Größe, sonst belegen kleine Delegationen Rollen, die größere bräuchten, oder
- **manuell**, indem du eine Delegation auf eine Rolle ziehst.

Außerdem kannst du eine Delegation in kleinere **aufteilen**, indem du sie auf das Teilen-Symbol am unteren Bildschirmrand ziehst, und Delegationen **zusammenlegen**, indem du sie auf dieselbe Rolle ziehst (sofern genügend Plätze vorhanden sind). Delegationen, die keinen ihrer Wünsche erhalten haben, werden mit einem roten Schatten markiert.

![Der Tab Zuweisung mit den Rollen links und den Größenkategorien der Delegationen rechts](/img/screenshots/delegator/management/assistant-assignment.jpg)

### 5. Zusammenfassung {#5-zusammenfassung-summary}

Ein Überblick über ausgeschlossene Bewerbungen, Aufteilungen und Zusammenlegungen. Personen, die nicht zugeteilt wurden, sollten eine persönliche Absage erhalten, und aufgeteilte oder zusammengelegte Delegationen eine persönliche Nachricht. Wenn du mit dem Ergebnis zufrieden bist, exportiere es über den Download-Button oben rechts und mach mit Schritt 3 auf der Seite **Zuteilung** weiter.

---
sidebar_position: 1
title: Erste Schritte
description: Wer Zugriff auf die Administration hat, wie du dorthin gelangst und wie sie aufgebaut ist
---

# Erste Schritte in der Administration

In der Administration (alles unter `/management` in DELEGATOR) organisiert das Konferenzteam eine Konferenz: Hier konfigurierst du sie, betreust die Teilnehmenden, vergibst Rollen, behältst Zahlungen und postalische Unterlagen im Blick und kommunizierst mit allen Beteiligten.

## Wer Zugriff hat {#who-has-access}

Der Zugriff wird pro Konferenz vergeben. Du siehst eine Konferenz in der Administration, wenn einer der folgenden Fälle zutrifft:

| Zugriffsstufe                   | Wie du sie erhältst                                                                                              | Was du tun kannst                                                                                                                                                                       |
| ------------------------------- | ---------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Systemadmin**                 | Die Rolle `admin` in deinem Identity Provider (eingerichtet von der Person, die eure DELEGATOR-Instanz betreibt) | Alles, in **jeder** Konferenz. Nur Systemadmins können neue Konferenzen anlegen.                                                                                                        |
| **Projektleitung**              | Teamrolle `Projektleitung` in einer Konferenz (siehe [Teammanagement](./team-management))                        | Alles in dieser Konferenz, einschließlich Konferenzeinstellungen, Gremien, nichtstaatlicher Akteure und eigener Rollen sowie der Verwaltung des Teams.                                  |
| **Teilnehmendenbetreuung**      | Teamrolle `Teilnehmendenbetreuung` in einer Konferenz                                                            | Alles, was die Teilnehmenden betrifft: Teilnehmende, Delegationen, Zuteilung, Zahlungen, postalische Anmeldung, Warteliste, Umfragen, Kalender, Ankündigungen.                          |

Der wesentliche Unterschied zwischen Projektleitung und Teilnehmendenbetreuung ist die Struktur der Konferenz: Nur die Projektleitung (und Systemadmins) können die Konferenzeinstellungen, Gremien, nichtstaatlichen Akteure und eigenen Konferenzrollen ändern. Andere Teamrollen (Bewerter\*in, Teamkoordinator\*in, Mitglied) haben keinen Zugriff auf die Administration.

:::tip
Wenn du zum Team gehörst, die Administration aber nicht öffnen kannst, bitte deine Projektleitung, die dir zugewiesene Rolle im [Teammanagement](./team-management) zu prüfen.
:::

## So gelangst du dorthin {#getting-there}

Teammitglieder erreichen die Administration über ihr Konferenz-Dashboard: Öffne die Konferenz unter **Dashboard** und klicke im Teammitglieder-Dashboard auf **Administration**.

![Das Teammitglieder-Dashboard einer Konferenz mit den Kacheln Administration, Anwesenheitsscanner, Teamkoordination und Papier-Hub](/img/screenshots/delegator/management/team-dashboard.jpg)

Du kannst auch direkt `/management` aufrufen. Dort siehst du alle Konferenzen, auf die du Zugriff hast, zusammen mit deiner Berechtigung dafür (`SYSTEM_ADMIN`, `PROJECT_MANAGEMENT` oder `PARTICIPANT_CARE`). Klicke auf **Öffnen**, um eine Konferenz zu betreten.

![Die Seite Administration mit allen Konferenzen, der Berechtigung der Person und einem Öffnen-Button](/img/screenshots/delegator/management/conference-selection.jpg)

## Eine Konferenz anlegen {#creating-a-conference}

Systemadmins legen neue Konferenzen über den Link **Konferenz anlegen** unterhalb der Konferenzliste an. Eine Konferenz wird aus einer JSON-Datei erstellt, die ihre Grunddaten, Gremien, nichtstaatlichen Akteure und eigenen Rollen in einem Schritt beschreibt:

```json
{
  "$schema": "https://<your-delegator-domain>/schemata/seed",
  "conference": {
    "title": "MUN Demo 2028",
    "longTitle": "Model United Nations Demo Conference 2028",
    "location": "Kiel, Germany",
    "website": "https://example.org",
    "language": "Deutsch",
    "startAssignment": "2027-12-01T00:00:00+01:00",
    "startConference": "2028-03-10T09:00:00+01:00",
    "endConference": "2028-03-13T17:00:00+01:00"
  },
  "committees": [
    {
      "name": "General Assembly",
      "abbreviation": "GA",
      "nations": ["DE", "FR", "US", "BR", "IN", "NG"],
      "numOfSeatsPerDelegation": 2
    },
    { "name": "Security Council", "abbreviation": "SC", "nations": ["US", "FR", "GB", "CN", "RU"] }
  ],
  "nsa": [
    {
      "name": "Amnesty International",
      "abbreviation": "AI",
      "seatAmount": 2,
      "description": "Human rights NGO",
      "fontAwesomeIcon": "fa-candle-holder"
    }
  ],
  "customConferenceRole": [
    { "name": "Press", "description": "Conference newspaper team", "fontAwesomeIcon": "fa-newspaper" }
  ]
}
```

Ein paar Regeln, die die Datei einhalten muss:

- Datumsangaben sind ISO-8601-Zeitstempel mit Zeitzone. `startAssignment` muss vor `startConference` liegen, und dieses wiederum vor `endConference`.
- Die Abkürzungen von Gremien und NAs müssen eindeutig und kürzer als 6 Zeichen sein.
- Nationen werden als ISO-Alpha-2-Codes angegeben (`DE`, `FR`, …). Es werden nur UN-Mitgliedstaaten akzeptiert, und jedes Gremium braucht mindestens eine Nation.
- `numOfSeatsPerDelegation` (Gremien) und `seatAmount` (NAs) sind standardmäßig 1.

Das JSON-Schema unter `/schemata/seed` auf deiner DELEGATOR-Instanz beschreibt das Format genau. Wenn du es in `$schema` referenzierst, validieren Editoren wie VS Code die Datei und schlagen dir beim Schreiben Felder vor.

Sobald du die Datei ausgewählt hast, validiert DELEGATOR sie sofort. Fehler werden detailliert aufgelistet; ist alles in Ordnung, siehst du **Validierung erfolgreich** und kannst auf **Konferenz erstellen** klicken. Die neue Konferenz startet im Status *Vor Anmeldestart* und erscheint in der Konferenzliste. Alles Weitere (Texte, Anmeldefristen, Beiträge, Dokumente, …) konfigurierst du anschließend in den [Einstellungen](./settings).

![Die Seite Konferenz anlegen, nachdem eine gültige Datei ausgewählt wurde](/img/screenshots/delegator/management/create-conference.jpg)

## Orientierung {#finding-your-way-around}

Innerhalb einer Konferenz gruppiert die Seitennavigation die Verwaltungsseiten genauso wie diese Anleitung:

- **Statistiken** — die Konferenz auf einen Blick ([Statistiken](./statistics))
- **Einstellungen** — Konfiguration der Konferenz ([Einstellungen](./settings))
- **Plätze** — alle Gremien, Nationen, nichtstaatlichen Akteure und eigenen Rollen samt der Personen, die sie besetzen ([Plätze](./seats))
- **Teilnehmende** — alle für die Konferenz angemeldeten Personen ([Teilnehmende](./participants))
- **Warteliste** — Personen, die auf einen freien Platz warten ([Warteliste](./waiting-list))
- **Arbeitsabläufe** — [Zuteilung](./assignment), [Postalische Anmeldung](./postal-registration), [Beitragszahlung](./payments), [Zugangskontrolle](./access-flow)
- **Kommunikation** — [Ankündigungen](./announcements), [Kalender](./calendar), [Umfragen](./surveys)
- **Wartung** — [Plausibilität](./plausibility), [Aufräumen](./cleanup), [Helfer](./helper), [Import](./import), [Downloads](./downloads)
- **Teammanagement** — das Konferenzteam ([Teammanagement](./team-management))

Mit dem Pfeil oben in der Navigation klappst du sie auf reine Symbole zusammen. **Zurück** führt zur Konferenzliste.

![Die Statistikseite einer Konferenz mit der Seitennavigation links und dem Suchbutton in der Kopfzeile](/img/screenshots/delegator/management/management-layout.jpg)

### Suche (Strg+K) {#search-ctrlk}

Drücke <kbd>Ctrl</kbd>+<kbd>K</kbd> (<kbd>⌘</kbd>+<kbd>K</kbd> unter macOS) oder klicke in der Kopfzeile auf **Suche**, um die Suchpalette zu öffnen. Sie findet:

- **Seiten** der Administration (auch über deutsche oder englische Stichwörter, z. B. „pay" oder „Zahlung"),
- Abschnitte der **Konfiguration**, sodass du direkt zu einer bestimmten Einstellung springen kannst,
- **Teilnehmende**, **Delegationen** (nach Schule, Eintrittscode, Nation …) und **Zahlungsvorgänge** der Konferenz,
- Personen, die in DELEGATOR existieren, aber **nicht in dieser Konferenz** sind.

Mit den Pfeiltasten navigierst du durch die Ergebnisse, mit <kbd>Enter</kbd> öffnest du eines. Wählst du eine Person aus, öffnet sich ihre Teilnehmendenkartei (siehe [Teilnehmende](./participants#the-user-card)).

![Die Suchpalette mit Seiten- und Konfigurationsergebnissen für die Suche „pay"](/img/screenshots/delegator/management/command-palette.jpg)

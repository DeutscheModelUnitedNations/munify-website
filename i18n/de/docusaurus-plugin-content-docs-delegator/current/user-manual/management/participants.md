---
sidebar_position: 5
title: Teilnehmende
description: Teilnehmende finden, filtern und exportieren, die Teilnehmendenkartei sowie die Ansichten für Delegationen, Einzelteilnehmende und Betreuende
---

# Teilnehmende

**Teilnehmende** listet jede Person auf, die mit der Konferenz verbunden ist: Delegationsmitglieder, Einzelteilnehmende (eigene Rollen), Betreuende und Teammitglieder. Von hier aus öffnest du die **Teilnehmendenkartei** einer Person, um alles über sie zu sehen und zu ändern.

## Die Teilnehmendentabelle {#the-participant-table}

![Die Teilnehmendentabelle mit Suche, dem Filter-Chip „Zugelassen" und den Buttons Filter, Spalten und CSV exportieren](/img/screenshots/delegator/management/participants-table.jpg)

- **Suche** durchsucht alle sichtbaren Spalten.
- Die Tabelle öffnet sich mit dem Filter **Zugelassen = Ja**, also nur Personen, die eine Rolle haben (oder Teammitglieder bzw. Betreuende sind). Aktive Filter werden als Chips neben der Suche angezeigt; klicke auf das **×** eines Chips, um ihn zu entfernen. Die Zahl neben der Suche zeigt, wie viele aller Einträge passen.
- Klicke auf einen Spaltenkopf, um danach zu sortieren.
- **CSV exportieren** lädt genau das herunter, was du siehst: die aktuell gefilterten Zeilen mit den aktuell sichtbaren Spalten.
- Klicke auf eine Zeile, um die [Teilnehmendenkartei](#the-user-card) der Person zu öffnen.

### Filter {#filters}

**Filter** öffnet ein Seitenpanel mit einem Filter für nahezu jede Spalte: Textfilter (enthält / ist gleich …) für Namen, E-Mail oder Nation, Checkboxen für Teilnahmeart, Gremium sowie Zahlungs- und Poststatus (jeweils mit der Zahl der passenden Personen) und *Alle / Ja / Nein*-Schalter für Anwesenheit und Zulassung. **Alle Filter zurücksetzen** setzt alles zurück.

![Das Filter-Panel](/img/screenshots/delegator/management/participants-filters.jpg)

### Spalten {#columns}

Unter **Spalten** wählst du, welche Spalten angezeigt werden, gruppiert nach persönlichen Daten (ID, Name, E-Mail, Telefon, Geburtsdatum, Geschlecht, Pronomen, Ernährungspräferenz, Stadt, Land), Teilnahme (Teilnahmeart, Nation, Gremium, Schule, Delegationsleiter\*in, zugewiesene Rolle, Teammitglied, Anwesenheitsplanung), Status (Beitragszahlung, postalische Anmeldung, Einwilligung der Erziehungsberechtigten, Einwilligung zur Bildnutzung, Anwesenheit …) und berechneten Werten (Konferenzalter, Geburtstag während der Konferenz …). **Alle anzeigen** und **Auf Standard zurücksetzen** findest du oben. Deine Auswahl wird in deinem Browser gespeichert.

![Das Panel Spalten-Konfiguration](/img/screenshots/delegator/management/participants-columns.jpg)

## Die Teilnehmendenkartei {#the-user-card}

Ein Klick auf eine Person — in dieser Tabelle, im [Sitzplan](./seats), in der [Suche](./getting-started#search-ctrlk) oder in einer der unten beschriebenen Ansichten — öffnet ihre **Teilnehmendenkartei** über der aktuellen Seite. Die URL enthält `?userCard=<id>`, sodass du einen Link darauf mit Kolleg\*innen teilen kannst.

![Die Teilnehmendenkartei eines Delegationsmitglieds mit Kopfbereich und dem Reiter Details](/img/screenshots/delegator/management/participants-usercard.jpg)

### Kopfbereich {#header}

Der Kopfbereich zeigt Name, Pronomen, User-ID (zum Kopieren anklicken) und Badges für die aktuelle Rolle (Nationalflagge, Gremium, Delegationsleiter\*in, …) oder Warnungen wie *Noch keine Zuteilung* oder *Bewerbung ausstehend*. Rechts befinden sich die Aktionen:

- **Namensschild generieren** — nur, wenn auf deiner Instanz ein Namensschild-Generator konfiguriert ist; öffnet das Namensschild dieser Person.
- **Stellvertretung** — sieh DELEGATOR genau so, wie diese Person es sieht (siehe [Stellvertretung](#impersonation)).
- **Teilnehmende\*n entfernen** — entfernt die Person **aus dieser Konferenz** samt aller zugehörigen Daten (Delegationsmitgliedschaft, Status, Anwesenheit …). Du musst durch Eintippen bestätigen. Das Konto selbst wird nicht gelöscht.
- **In neuem Tab öffnen** — öffnet dieselbe Kartei als eigenständige Seite (`/management/<conference>/user/<id>`).

### Reiter {#tabs}

Welche Reiter angezeigt werden, hängt von der Rolle der Person ab:

| Reiter                              | Inhalt                                                                                                                                                                                                                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Details**                         | Bürgerlicher Name, persönliche Daten (Geburtsdatum, Geschlecht, Pronomen, Ernährungsweise), Kontakt (E-Mail und Telefon mit Buttons zum Kopieren/Mailen/Anrufen, Adresse, Notfallkontakte). Falls auf deiner Instanz aktiviert, **Globale Notizen** — interne Notizen zur Person, die das Team in jeder Konferenz sieht. |
| **Status**                          | Der administrative Status der Person, siehe [unten](#status-tab).                                                                                                                                                                                                                                           |
| **Umfragen**                        | Die Antworten der Person auf die [Umfragen](./surveys) der Konferenz.                                                                                                                                                                                                                                        |
| **Rolle** / **Delegation**          | Bei Einzelteilnehmenden: ihre Bewerbung und zugewiesene Rolle. Bei Delegationsmitgliedern: die Delegation mit Schule, Eintrittscode, Gremium, Mitgliedern, Motivation und Erfahrung sowie Aktionen (siehe [Delegationen](#delegations)).                                                                    |
| **Papiere**                         | Von der Person eingereichte Papiere mit Versionen und Bewertungen sowie ein Link zum Papier-Hub.                                                                                                                                                                                                             |
| **Betreuer\*innen** / **Betreuer\*in** | Die mit dieser Person verbundenen Betreuenden oder — bei Betreuenden — die Delegationen und Teilnehmenden, die sie betreuen, ihr Verbindungscode und ihre Anwesenheitsplanung.                                                                                                                              |
| **Konferenzen**                     | Die Historie der Person: an welchen früheren Konferenzen sie in welcher Rolle teilgenommen hat.                                                                                                                                                                                                              |

### Reiter Status {#status-tab}

Der Reiter Status enthält alles, was das Team pro Person nachverfolgt. Die meisten Felder haben drei Zustände — *ausstehend* (Sanduhr), *Problem* (Warnzeichen) und *erledigt* (Häkchen) — und werden mit einem Klick geändert:

- **Beitragszahlung** — wird meist automatisch über die [Beitragszahlung](./payments) gesetzt.
- **Verbindliche Anmeldung**, **Einwilligung Erziehungsberechtigten** (nur für Teilnehmende, die zum Zeitpunkt der Konferenz minderjährig sind) und **Einwilligung Bildnutzung** — die unterschriebenen postalischen Unterlagen, meist in der [Postalischen Anmeldung](./postal-registration) gesetzt.
- **Dokumentennummer** — die Nummer, die auf den postalischen Unterlagen der Person steht. Gib eine ein und speichere, oder nutze den Pfeil-Button, um die nächste freie Nummer zu vergeben.
- **Fotostatus** — was die Person in Bezug auf Fotos erlaubt hat: nicht angegeben, nicht erlaubt, teilweise erlaubt oder erlaubt.
- **Anwesenheit** — ob die Person auf der Konferenz anwesend war; davon hängt ab, ob sie ein Zertifikat erhält.

![Der Reiter Status mit Beitragszahlung, verbindlicher Anmeldung, Einwilligung Bildnutzung, Dokumentennummer, Fotostatus und Anwesenheit](/img/screenshots/delegator/management/usercard-status.jpg)

Weiter unten zeigt **Zugang & Anwesenheit** die **Zugangsausweis-Nr.** der Person (die physische Karte bzw. das Namensschild, das vor Ort verwendet wird, siehe [Zugangskontrolle](./access-flow)) und ein **Anwesenheitsprotokoll**, in dem du von Hand einen Check-in für einen bestimmten Anlass erfassen kannst. Darunter kannst du über Admin-Aktionen zum Beispiel das Zertifikat der Person herunterladen.

![Der Abschnitt Zugang & Anwesenheit mit Zugangsausweis-Nr. und Anwesenheitsprotokoll](/img/screenshots/delegator/management/usercard-status-bottom.jpg)

:::note
Hatte eine Person noch nie einen Status, weist der Reiter darauf hin. Das ist normal — der Statuseintrag wird mit der ersten Änderung angelegt.
:::

## Stellvertretung {#impersonation}

Mit der Stellvertretung (Impersonation) nutzt du DELEGATOR als die ausgewählte Person, zum Beispiel um eine Support-Anfrage nachzuvollziehen oder genau zu sehen, was Teilnehmende auf ihrem Dashboard sehen. Während der Stellvertretung färbt sich die Kopfzeile gelb und zeigt einen Button **Stellvertretung beenden**. Alles, was du tust, geschieht im Namen dieser Person — sei also vorsichtig mit Änderungen. Die Stellvertretung setzt voraus, dass der Identity Provider deiner Instanz sie unterstützt.

## Delegationen {#delegations}

Die Ansicht **Delegationen** (`/management/<conference>/delegations`, erreichbar über die [Suche](./getting-started#search-ctrlk) oder aus einer Teilnehmendenkartei) listet alle Delegationen mit Codename, Eintrittscode, ob sie sich beworben haben, zugewiesener Rolle, Schule, Zahl der Mitglieder und Zahl der Rollenbewerbungen. Klicke auf eine Delegation, um ihre Details zu öffnen:

- die zugewiesene Nation bzw. der zugewiesene NA, Eintrittscode, Schule (mit dem Stift bearbeitbar), Motivation, Erfahrung und die Rollen, für die sich die Delegation beworben hat,
- die **Delegationsmitglieder** mit ihren Gremien (das Kartensymbol öffnet die Teilnehmendenkartei eines Mitglieds),
- die **Betreuer\*innen** der Delegation,
- **Aktionen**: **Code erneuern** erzeugt einen neuen Eintrittscode (der alte funktioniert dann nicht mehr — nutze das, wenn ein Code an die falschen Personen weitergegeben wurde); **Gremienzuteilung** verteilt die Mitglieder auf die Gremien der zugewiesenen Nation; **Delegationsleiter\*in** wählt eine andere Delegationsleitung,
- **Danger Zone**: **Bewerbungsstatus zurücksetzen** setzt die Delegation auf „nicht abgeschickt" zurück, sodass die Mitglieder ihre Bewerbung wieder ändern können.

![Die Delegationsdetails mit Mitgliedern, Betreuenden, Aktionen und Danger Zone](/img/screenshots/delegator/management/delegations-drawer-actions.jpg)

Im Dialog **Gremienzuteilung** ist jedes Mitglied eine Zeile und jedes Gremium der Nation der Delegation eine Spalte; klicke auf **+**, um ein Mitglied einem Gremium zuzuteilen. **Zurücksetzen** entfernt alle Gremienzuteilungen der Delegation.

![Der Dialog Gremienzuteilung](/img/screenshots/delegator/management/delegations-committee-modal.jpg)

## Einzelteilnehmende {#individuals}

Die Ansicht **Einzelteilnehmende** (`/management/<conference>/individuals`) macht dasselbe für Einzelbewerbungen: Name, ob sie sich beworben haben, die Rollen, für die sie sich beworben haben, ihre zugewiesene Rolle, Schule, Motivation und Erfahrung. Das Detailpanel zeigt ihre Betreuenden und bietet **Bewerbungsstatus zurücksetzen** an.

## Betreuende {#supervisors}

Die Ansicht **Betreuende** (`/management/<conference>/supervisors`) listet alle Betreuenden mit der Angabe, ob sie anwesend sein wollen, und wie viele Delegationsmitglieder und Einzelteilnehmende sie betreuen. Das Detailpanel zeigt ihre Anwesenheitsplanung (die du ändern kannst), die Delegationen und Teilnehmenden, die sie betreuen, und einen Link zu ihrer Teilnehmendenkartei.

![Die Details einer betreuenden Person mit Anwesenheitsplanung und betreuten Delegationen](/img/screenshots/delegator/management/supervisors-drawer.jpg)

---
sidebar_position: 3
title: Umfragen
description: Teilnehmende zwischen Optionen wählen lassen, mit Kapazitätsgrenzen, Live-Ergebnissen und CSV-Exporten
---

# Umfragen

Mit **Umfragen** wählen Teilnehmende eine von mehreren Optionen — zum Beispiel einen Workshop, einen Ausflug oder eine T-Shirt-Größe. Jede Option kann eine Kapazitätsgrenze haben, und du kannst die Antworten live verfolgen und die Listen exportieren.

Umfragen werden im Dashboard von Teilnehmenden mit einer Rolle angezeigt, sobald die Konferenz die Anmeldephase hinter sich hat. Alle wählen genau eine Option und können ihre Wahl bis zur Frist ändern.

:::caution Bekanntes Problem
Umfragen können von der **Projektleitung**, der **Teilnehmendenbetreuung** und von Systemadmins verwaltet werden. Aktuell erhalten Systemadmins, die nicht zusätzlich Teammitglied der Konferenz sind, beim Erstellen einer Umfrage jedoch den Fehler *Zugriff verweigert*. Bis das behoben ist, füge dich zuerst im [Teammanagement](./team-management) zum Team hinzu.
:::

## Die Umfrageliste {#the-survey-list}

![Die Umfrageliste mit einer veröffentlichten Umfrage, ihren Aktionen und einer Übersicht der Antworten pro Option](/img/screenshots/delegator/management/survey-list.jpg)

**Umfrage erstellen** fragt nach **Titel**, **Beschreibung** und **Frist** (in der [Zeitzone der Konferenz](./settings#general)). Neue Umfragen starten als Entwurf, *Nicht sichtbar für Teilnehmende*.

Jede Umfrage in der Liste zeigt ihren Status, ihre Beschreibung und eine Übersicht (Frist, Gesamtzahl der Antworten, Antworten pro Option im Vergleich zur Grenze) zusammen mit ihren Aktionen:

- **Für Teilnehmende anzeigen** / **Vor Teilnehmenden verbergen** — die Umfrage veröffentlichen oder zurückziehen.
- **Archivieren** / **Aus Archiv holen** — archivierte Umfragen werden in den Dashboards der Teilnehmenden ausgeblendet und unter *Archivierte Umfragen* gesammelt; nutze das für abgeschlossene Umfragen.
- **Bearbeiten** und **Löschen** — beim Löschen werden auch alle Antworten gelöscht.
- **Auswahl auf Dashboard anzeigen** — zeigt die Wahl der Person in ihrem Dashboard an, auch wenn der Umfragebereich eingeklappt ist. Nützlich, sobald die Wahl relevant wird, z. B. „Dein Workshop: Rhetoriktraining“.

Klicke auf den Titel einer Umfrage, um ihre Detailseite zu öffnen.

## Optionen {#options}

Öffne auf der Detailseite den Tab **Einstellungen**. Unter **Umfragedetails** kannst du Titel, Beschreibung und Frist bearbeiten. Unter **Optionen** fügt **Option erstellen** eine Auswahlmöglichkeit mit **Titel**, **Beschreibung** und **Kapazitätsgrenze** hinzu — der maximalen Anzahl an Teilnehmenden, die sie wählen können (`0` für unbegrenzt). Ist eine Option voll, kann sie niemand mehr wählen. Optionen können bearbeitet oder gelöscht werden; bei jeder wird angezeigt, wie viele Antworten sie hat.

![Der Tab Einstellungen einer Umfrage mit ihren Details und Optionen](/img/screenshots/delegator/management/survey-settings.jpg)

:::tip
Lege alle Optionen an, bevor du die Umfrage veröffentlichst, damit auch die ersten Teilnehmenden die volle Auswahl sehen.
:::

## Ergebnisse {#results}

Der Tab **Ergebnisse** zeigt

- **Teilnahme** — wie viele der berechtigten Teilnehmenden geantwortet haben,
- **Verteilung** und **Optionsvergleich** — Antworten pro Option,
- **Antworten über Zeit** — wie sich die Antworten bis jetzt entwickelt haben.

![Der Tab Ergebnisse mit Teilnahme-Anzeige, Verteilung, Optionsvergleich und Antworten über Zeit](/img/screenshots/delegator/management/survey-results.jpg)

Darunter listet **Antworten** pro Option die Teilnehmenden auf, die sie gewählt haben (zum Ausklappen klicken; klicke auf eine Person, um ihre [Teilnehmendenkartei](./participants#the-user-card) zu öffnen), und **Noch nicht zugewiesene Teilnehmende** listet alle auf, die noch nicht geantwortet haben.

**Daten exportieren** lädt CSV-Dateien herunter: alle Ergebnisse, die Teilnehmenden ohne Antwort und eine Liste pro Option (mit Name, E-Mail, Geburtsdatum, Pronomen, Rolle und Gremium) — z. B. zur Weitergabe an die Workshopleitungen.

![Die Antworten pro Option, die Liste der Teilnehmenden ohne Antwort und die Export-Buttons](/img/screenshots/delegator/management/survey-results-bottom.jpg)

Die Antworten einer Person werden auch im Tab *Umfragen* ihrer [Teilnehmendenkartei](./participants#tabs) angezeigt.

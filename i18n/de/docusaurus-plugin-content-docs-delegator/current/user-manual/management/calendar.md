---
sidebar_position: 2
title: Kalender
description: Den Konferenzzeitplan aus Tagen, Tracks, Orten und Einträgen aufbauen
---

# Kalender

Der **Kalender** ist der Konferenzzeitplan, der in den Dashboards angezeigt wird. Teilnehmende sehen ihn, sobald **Kalender für Teilnehmende anzeigen** in den [Einstellungen](./settings#feature-toggles) aktiviert ist; Teammitglieder sehen ihn immer. Eine rote Linie markiert die aktuelle Uhrzeit, basierend auf der [Zeitzone der Konferenz](./settings#general).

Der Zeitplan besteht aus vier Bausteinen, jeder mit einem eigenen Tab:

| Baustein     | Zweck                                                                                                  |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| **Tage**     | Die Tage der Konferenz.                                                                                |
| **Tracks**   | Parallele Spalten innerhalb eines Tages, z. B. eine pro Gremium. Tracks werden pro Tag festgelegt.     |
| **Orte**     | Veranstaltungsorte mit Adresse, Kartenposition, Anfahrt und Lageplan.                                  |
| **Einträge** | Die eigentlichen Programmpunkte: Name, Start- und Endzeit, optional ein Track, ein Ort und ein Raum.   |

## Vorschau {#preview}

Der Tab **Vorschau** zeigt den Kalender so, wie Teilnehmende ihn sehen: ein Tab pro Tag, die Tracks als Spalten und die Einträge als Blöcke. Einträge ohne Track erstrecken sich über alle Spalten (z. B. die Eröffnungsfeier oder das Mittagessen). Mit dem Filter **Track** kannst du dir einen einzelnen Track ansehen.

![Die Kalendervorschau von Tag 1 mit drei Tracks, der Eröffnungsfeier und dem Mittagessen über alle Tracks hinweg und der roten „Jetzt“-Linie](/img/screenshots/delegator/management/calendar-preview.jpg)

## Tage {#days}

**Tag hinzufügen** mit einem Namen (z. B. „Tag 1“ oder „Freitag“), dem Datum und einer Sortierreihenfolge. Jeder Tag hat drei Aktionen:

- **Tag exportieren** — lädt den Tag mit seinen Tracks und Einträgen als Datei herunter,
- **Bearbeiten**,
- **Löschen** (entfernt den Tag mit allen seinen Einträgen).

Beim Hinzufügen eines Tages kannst du mit **Aus Datei importieren** einen zuvor exportierten Tag laden — der Dialog zeigt, wie viele Tracks und Einträge importiert werden. Das ist praktisch, um den Zeitplan einer früheren Konferenz oder eines ähnlichen Tages wiederzuverwenden.

![Der Tab Tage](/img/screenshots/delegator/management/calendar-days.jpg)

## Tracks {#tracks}

Wähle oben den Tag und dann **Track hinzufügen** mit einem Namen, einer optionalen Beschreibung und einer Sortierreihenfolge (von links nach rechts). Typisch ist ein Track pro Gremium oder pro Raum.

![Der Tab Tracks mit drei Tracks für Tag 1](/img/screenshots/delegator/management/calendar-tracks.jpg)

## Orte {#places}

Mit **Ort hinzufügen** beschreibst du einen Veranstaltungsort:

- **Name** und **Adresse**
- **Plus Code** — füge einen Plus Code aus Google Maps ein (z. B. `84W3+7X Kiel`) und klicke auf den Button zum Lokalisieren, um **Breitengrad** und **Längengrad** automatisch auszufüllen. Kurze Codes brauchen einen Ortsnamen. Die Karte zeigt das Ergebnis.
- **Anfahrt** — wie man hinkommt, z. B. mit öffentlichen Verkehrsmitteln
- **Hinweise / Warnungen** — z. B. „Bring deinen Personalausweis mit“
- **Webseite** und einen **Lageplan (PDF)**, den Teilnehmende herunterladen können

![Der Dialog zum Bearbeiten eines Orts mit Adresse, Plus Code, Koordinaten, Karte, Anfahrt und Hinweisen](/img/screenshots/delegator/management/calendar-place-modal.jpg)

## Einträge {#entries}

Wähle oben den Tag (und optional einen Track). **Eintrag hinzufügen** öffnet einen Dialog mit:

- **Name** und **Beschreibung**
- **Startzeit** und **Endzeit** — DELEGATOR warnt, wenn das Ende vor dem Beginn liegt oder sich der Eintrag mit einem anderen Eintrag im selben Track überschneidet
- **Track** — ein einzelner Track oder *Alle Tracks* für Programmpunkte, die alle betreffen
- **Farbe** — die Kategorie, die auch die Farbe im Kalender bestimmt: Sitzung, Workshop, Logistik, Social Event, Zeremonie, Pause, Highlight oder Info
- **Icon** — der Name eines [Font-Awesome](https://fontawesome.com/icons)-Icons, z. B. `flag` oder `utensils`; neben dem Feld wird eine Vorschau angezeigt
- **Ort** und **Raum**

![Der Dialog zum Bearbeiten eines Eintrags](/img/screenshots/delegator/management/calendar-entry-modal.jpg)

Jeder Eintrag in der Liste kann **dupliziert**, **auf einen anderen Tag verschoben**, bearbeitet oder gelöscht werden. **Einträge auf Tag kopieren** kopiert alle Einträge des ausgewählten Tages auf einen anderen Tag — Tracks werden dabei über ihren Namen zugeordnet, lege also zuerst dieselben Tracks am Zieltag an.

![Der Tab Einträge mit den Einträgen von Tag 1](/img/screenshots/delegator/management/calendar-entries.jpg)

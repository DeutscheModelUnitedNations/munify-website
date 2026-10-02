---
sidebar_position: 2
title: Statistiken
description: Das Konferenz-Dashboard mit Statistiken zu Anmeldungen, Rollen, Fortschritt und Demografie
---

# Statistiken

**Statistiken** ist die Startseite jeder Konferenz in der Administration. Sie fasst den Stand der Konferenz auf einer Seite zusammen, von den Anmeldezahlen bis zu Alter und Ernährungsweise der Teilnehmenden. Alle Zahlen werden live aus den aktuellen Daten berechnet.

![Der obere Teil der Statistikseite mit dem Filter, den Countdowns, den Anmeldungen gesamt und der Rollenübersicht](/img/screenshots/delegator/management/statistics-overview.jpg)

## Filter und Countdowns {#filter-and-countdowns}

Der **Filter** oben schränkt die meisten Diagramme auf eine Teilmenge der Teilnehmenden ein:

| Filter             | Umfasst                                                                                     |
| ------------------ | ------------------------------------------------------------------------------------------- |
| **Alle**           | Alle, die sich angemeldet haben                                                             |
| **Beworben**       | Nur Anmeldungen, die als Bewerbung abgeschickt wurden                                       |
| **Nicht beworben** | Anmeldungen, die begonnen, aber nie abgeschickt wurden                                      |
| **Angenommen**     | Abgeschickte Bewerbungen, die bei der [Zuteilung](./assignment) eine Rolle erhalten haben   |
| **Abgelehnt**      | Abgeschickte Bewerbungen, die keine Rolle erhalten haben                                    |

Neben dem Filter zeigen zwei Countdowns die **Tage bis zur Konferenz** und die **Tage bis Anmeldeschluss** (negativ, sobald die Frist abgelaufen ist).

## Anmeldungen und Rollen {#registrations-and-roles}

- **Anmeldungen gesamt** zeigt unabhängig vom Filter immer alle Teilnehmenden: gesamt, beworben, angenommen, abgelehnt und nicht beworben, dazu einen Balken mit dem Anteil jeder Gruppe. Die kleine Zahl unter einem Wert ist die Veränderung gegenüber dem ausgewählten [historischen Stand](#historical-comparison).
- **Rollenübersicht** zeigt, wie viele Bewerbende eine Rolle haben, wie vielen Delegationen eine Nation oder ein nichtstaatlicher Akteur zugeteilt wurde und wie viele Delegationsmitglieder, Einzelteilnehmende und Gremienplätze besetzt sind.
- **Teilnehmerverteilung** teilt die Konferenz in Delegationsmitglieder, Einzelteilnehmende und Betreuende auf.
- **Einzelteilnehmende** listet jede eigene Konferenzrolle (z. B. Presse, Jury) mit der Anzahl der Teilnehmenden darin auf.

## Betreuende {#supervisors}

Die **Betreuer\*innen-Übersicht** zählt die angemeldeten Betreuenden, wie viele davon angenommen sind (weil von ihnen betreute Teilnehmende eine Rolle erhalten haben) und wie viele planen, persönlich an der Konferenz teilzunehmen. Die **Detaillierte Aufschlüsselung** kombiniert beides: angenommen und anwesend, angenommen und abwesend, abgelehnt und anwesend, abgelehnt und abwesend.

![Die Betreuer*innen-Übersicht mit Diagrammen zu Annahme und Anwesenheit sowie der detaillierten Aufschlüsselung](/img/screenshots/delegator/management/stats-supervisors.jpg)

## Warteliste {#waiting-list}

Wenn die Konferenz eine [Warteliste](./waiting-list) hat, zeigt diese Karte, wie viele Personen darauf stehen, wie viele davon bereits zugeteilt wurden und wie viele Einträge sichtbar oder versteckt sind.

## Fortschritt bei postalischer Anmeldung und Zahlung {#postal-registration-and-payment-progress}

Sobald Rollen vergeben wurden, verfolgt **Post- & Zahlungsfortschritt** alle Teilnehmenden mit einer Rolle:

- **Postalische Anmeldung** und **Beitragszahlung** zeigen den Anteil der Teilnehmenden mit dem Status *Erledigt*, darunter die Zahlen für *Erledigt*, *Ausstehend* und *Problem*. Die Status werden in der [Postalischen Anmeldung](./postal-registration) und der [Beitragszahlung](./payments) gesetzt.
- **Abschlussübersicht** zeigt, wie viele Teilnehmende weder das eine noch das andere, nur die postalische Anmeldung, nur die Zahlung oder beides abgeschlossen haben.

## Gremien-Auslastung {#committee-fill-rates}

Für jedes Gremium vergleicht **Gremien-Auslastung** die Zahl der ihm zugeteilten Delegationsmitglieder mit der Zahl der verfügbaren Plätze. Nutze das während der [Zuteilung](./assignment), um leere oder überbuchte Gremien zu erkennen.

## Papiere {#papers}

Sobald Teilnehmende Papiere eingereicht haben (Positionspapiere, Arbeitspapiere, …), zeigt eine Papier-Karte, wie viele es sind und in welchem Bewertungsstatus sie sich befinden.

## Anmeldezeitverlauf {#registration-timeline}

Der **Anmeldezeitverlauf** stellt die kumulierte Zahl der Anmeldungen über die Zeit dar, aufgeteilt in Delegationsmitglieder, Einzelteilnehmende und Betreuende. Wie die Anmeldungen gesamt umfasst er unabhängig vom Filter immer alle.

![Das Diagramm Anmeldezeitverlauf](/img/screenshots/delegator/management/stats-timeline.jpg)

## Demografie {#demographics}

Die untere Hälfte der Seite beschreibt, wer kommt:

- **Altersverteilung** — Durchschnittsalter pro Gruppe (Delegierte von Nationen, NA-Teilnehmende, jede eigene Rolle) und ein Histogramm der Altersangaben. Öffne **Altersdurchschnitt nach Gremium**, um das Durchschnittsalter pro Gremium zu sehen.
- **Herkunftsverteilung** — die Staatsangehörigkeiten der Teilnehmenden.
- **Schulstatistik** — Schulen mit der Zahl der Delegationen und Mitglieder, die sie entsenden.
- **Ernährungsweise** und **Geschlecht** — Tabellen pro Teilnehmendengruppe (Delegationsmitglieder, Einzelteilnehmende, Betreuende, Teammitglieder), hilfreich für die Planung von Verpflegung und Unterkunft.
- **Geografische Verteilung** — eine Karte, wo die Teilnehmenden wohnen, basierend auf ihren Postleitzahlen. Die Karte kennt derzeit nur deutsche Postleitzahlen.

## Historienvergleich {#historical-comparison}

Jedes Mal, wenn du die Statistikseite öffnest, speichert DELEGATOR einen Schnappschuss der Zahlen **lokal in deinem Browser**, höchstens einen pro Tag. Unter **Historienvergleich** wählst du, mit welchem früheren Schnappschuss die aktuellen Zahlen verglichen werden; die Unterschiede erscheinen als kleine Zahlen unter den Werten oben auf der Seite.

Da die Schnappschüsse in deinem Browser liegen, werden sie nicht mit deinem Team geteilt und gehen verloren, wenn du deine Browserdaten löschst oder das Gerät wechselst.

![Die Karte Historienvergleich mit der Auswahl des Schnappschusses](/img/screenshots/delegator/management/stats-history.jpg)

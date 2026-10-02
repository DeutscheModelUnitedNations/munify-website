---
sidebar_position: 4
title: Import
description: Anwesenheitsdaten aus CHASE importieren, um zu entscheiden, wer ein Zertifikat erhält
---

# Import

**Import** holt Daten aus anderen Systemen in DELEGATOR. Derzeit ist das die Anwesenheit, die in [CHASE](/chase) erfasst wurde, der MUNify-Software für den Vorsitz während der Gremiensitzungen.

## Anwesenheitsdaten aus CHASE importieren {#import-attendance-data-from-chase}

CHASE erfasst für alle Delegierten, ob sie bei der jeweiligen Anwesenheitsfeststellung anwesend waren. Im Anwesenheits-Dashboard von CHASE erzeugt **„Für MUNify Delegator herunterladen“** eine JSON-Datei, die für diesen Import gedacht ist (siehe die [CHASE-Dokumentation](/chase/user-manual/chair/roll-call-attendance)).

![Der Anwesenheitsimport mit dem Schwellwert und der Tabelle der als anwesend gewerteten Teilnehmenden](/img/screenshots/delegator/management/import.jpg)

1. Wähle die exportierte Datei aus. DELEGATOR berechnet für alle Delegierten in der Datei einen **Anwesenheitsanteil**: den Anteil der Anwesenheitsfeststellungen, bei denen sie anwesend waren.
2. Lege den **Schwellwert** fest. Alle mit einem Anwesenheitsanteil ab diesem Wert werden unter **Anwesend** aufgeführt, alle darunter unter **Abwesend**. Voreingestellt sind 20 %.
3. Prüfe beide Tabellen — E-Mail, Rolle, Gremium und Anwesenheitsanteil. Klicke auf eine Zeile, um Details zu sehen.
4. Klicke unter einer Tabelle auf **Speichern**, um die [Anwesenheit](./participants#status-tab) aller darin Aufgeführten auf *anwesend* bzw. *abwesend* zu setzen.

Nur die Personen, die in der Datei aufgeführt sind, werden geändert; die Anwesenheit aller anderen bleibt unverändert. Delegierte werden über ihre **E-Mail-Adresse** zugeordnet, Delegierte in CHASE ohne verknüpftes Konto werden daher übersprungen. Der Import lässt sich nicht rückgängig machen — du kannst einzelne Teilnehmende aber jederzeit in ihrer Teilnehmendenkartei korrigieren.

:::tip
Um von einem sauberen Ausgangszustand zu starten — z. B. alle abwesend —, nutze vor dem Import die [Helfer](./helper).
:::

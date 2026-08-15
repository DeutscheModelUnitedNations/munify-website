---
sidebar_position: 6
title: Import aus DELEGATOR
description: Eine Konferenz aus einem MUNify-DELEGATOR-Export anlegen, oder von Grund auf
---

# Import aus DELEGATOR

Neue Konferenzen in CHASE durchlaufen denselben Assistenten, egal ob du Daten aus MUNify DELEGATOR (dem Schwester-Produkt für die Anmeldung) übernimmst oder bei null anfängst. Dafür ist Global-Admin-Zugriff erforderlich.

## Den Assistenten starten

Öffne im Launcher **Import**. Du wählst zwischen:

- **Datei hochladen** — ein DELEGATOR-JSON-Export oder eine zuvor gespeicherte JSON-Datei (per Drag & Drop oder Dateiauswahl).
- **Neu beginnen** — eine leere Vorlage, in der jeder UN-Mitgliedstaat sofort als mögliche Delegation zur Verfügung steht, bereit zum Zurechtstutzen und manuellen Konfigurieren.

![Der Bildschirm "Wie möchtest du beginnen?" mit den Optionen Datei hochladen und Neu beginnen](/img/screenshots/admin/import-start.jpg)

## Schritte

1. **Wie heißt deine Konferenz?** — Titel, Start-/Enddatum, Veranstaltungsort.
2. **Gremien** — lege deine Gremien an.
3. **Delegationen** — überprüfe importierte Delegationen oder nutze dieselbe Sammel-Hinzufügen-Funktion für Ländercodes wie in Mission Control, um Delegationen bestimmten Gremien zuzuordnen.
4. **Weitere Akteure** — nichtstaatliche Akteure und UN-Akteure.
5. **Bearbeiten** — eine Validierungsübersicht markiert alles Fehlende (z. B. kein Titel, keine Gremien, unvollständige Gremiendaten), bevor du abschließen kannst, mit einem Link, der direkt zum betreffenden Schritt springt.

![Schritt 1 des Import-Assistenten, der nach Konferenztitel, Daten und Veranstaltungsort fragt, mit Schnellsprung-Buttons zu späteren Schritten](/img/screenshots/admin/import-wizard-basics.jpg)

Du kannst jederzeit zwischen abgeschlossenen Schritten wechseln, über die Schrittleiste oben oder die Schnellsprung-Buttons „Weiter: ...", und ein Bereich **JSON ansehen** lässt dich die Rohdaten des Imports währenddessen einsehen (oder herunterladen) — praktisch, um deinen Fortschritt zu sichern oder einen Import zu debuggen, der sich nicht wie erwartet verhält.

## Abschließen

Speichere im letzten Schritt **Bearbeiten**, um die Konferenz anzulegen — du wirst direkt zum Launcher weitergeleitet, wo deine neue Konferenz nun erscheint. Bist du kein Global-Admin, kannst du trotzdem das gesamte Formular ausfüllen und am Ende die JSON-Datei herunterladen, um sie an jemanden weiterzugeben, der sie anwenden kann.

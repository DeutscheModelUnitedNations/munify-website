---
sidebar_position: 4
title: Zugangskontrolle
description: Identitäten am Veranstaltungsort prüfen, Zugangsausweise ausgeben und Anwesenheit protokollieren
---

# Zugangskontrolle

Die **Zugangskontrolle** ist für den Anmeldeschalter am Veranstaltungsort gedacht. Für jede ankommende Person scannst du das Namensschild, prüfst die Identität, verknüpfst einen physischen **Zugangsausweis** (z. B. eine RFID-Karte oder eine Karte mit Barcode) mit ihr und protokollierst ihre Ankunft — alles in einem Durchgang.

## Den Schalter einrichten {#setting-up-the-desk}

![Die Seite Zugangskontrolle mit dem Anlass-Feld, der Kameraeinstellung und der Code-Eingabe](/img/screenshots/delegator/management/access-page.jpg)

- **Anlass f. diese Sitzung** — eine Bezeichnung für das, was du protokollierst, z. B. *Check-in Tag 1* oder *Eröffnungsfeier*. Jede bearbeitete Person erhält einen Eintrag im Anwesenheitsprotokoll mit dieser Bezeichnung. Lass das Feld leer, wenn du nur Zugangsausweise ausgeben willst. Der Wert wird in deinem Browser gespeichert, sodass du ihn nicht für jede Person neu eingeben musst.
- **Kameraeinstellung** — aktiviere **Kamera fürs Code-Scanning verwenden**, um mit der Kamera des Geräts statt mit einem Handscanner zu scannen.
- **Code-Eingabe (UserId)** — hier landet der gescannte Code. Die Namensschilder der Teilnehmenden tragen die User-ID als Barcode; du kannst eine User-ID auch eintippen oder einfügen und <kbd>Enter</kbd> drücken.

## Eine Person bearbeiten {#processing-a-participant}

Nach dem Scannen öffnet sich das Panel **Identitätsprüfung**:

![Das Panel Identitätsprüfung mit Name, Geburtsdatum, Gremium und Nation sowie dem Feld Zugangsausweis-Nr.](/img/screenshots/delegator/management/access-drawer.jpg)

1. Vergleiche **Vorname**, **Nachname** und **Geburtsdatum** mit dem Ausweisdokument der Person. Stimmt etwas nicht, klicke auf das Feld, um es direkt dort zu korrigieren.
2. Das Panel zeigt außerdem die Rolle der Person (Gremium und Nation, nichtstaatlicher Akteur oder individuelle Rolle oder *Betreuer\*in*).
3. Der Cursor steht bereits im Feld **Zugangsausweis-Nr.** — scanne oder tippe die ID des Zugangsausweises, den du ausgibst. Hat die Person bereits einen Ausweis, ist dessen ID vorausgefüllt.
4. Drücke **Speichern & Weiter** (<kbd>Alt</kbd>+<kbd>A</kbd>). DELEGATOR speichert die Zugangsausweis-Nr., legt einen Eintrag im Anwesenheitsprotokoll für den Anlass an (falls einer gesetzt ist), schließt das Panel und ist bereit für den nächsten Scan. <kbd>Esc</kbd> schließt das Panel ohne zu speichern.

Der Karten-Button oben im Panel öffnet die [Teilnehmendenkartei](./participants#the-user-card) der Person, in deren Status-Tab die Zugangsausweis-Nr. und das Anwesenheitsprotokoll angezeigt werden.

## Anwesenheitsprotokoll vs. Anwesenheit für Zertifikate {#attendance-log-vs-attendance-for-certificates}

DELEGATOR führt zwei getrennte Arten von Anwesenheitsinformationen:

- Das **Anwesenheitsprotokoll** — einzelne Check-ins mit Anlass und Uhrzeit, erfasst hier, mit dem *Anwesenheitsscanner* im Team-Dashboard oder von Hand in der Teilnehmendenkartei. Es zeigt dir, wer wann wo war, und dient als **Indiz** für die Anwesenheit.
- Der Schalter **Anwesenheit** im [Status-Tab](./participants#status-tab) der Person — ein einfaches Ja/Nein, das entscheidet, ob die Person nach der Konferenz ein **Zertifikat** herunterladen kann.

Ein protokollierter Check-in setzt den Schalter **Anwesenheit** bewusst **nicht**: Die Freigabe der Zertifikate ist eine **manuelle Entscheidung** des Teams. Nutze das Anwesenheitsprotokoll als Grundlage dafür und setze den Schalter dann für alle, die ein Zertifikat erhalten sollen — in der [Teilnehmendenkartei](./participants#status-tab), mit dem [Helfer](./helper) für alle auf einmal oder über den [Import](./import) aus CHASE-Daten —, bevor du die Konferenz auf *Nach der Konferenz* umstellst.

:::tip
Für schnelle Check-ins ohne Zugangsausweise (z. B. zu Beginn jeder Sitzung) können Teammitglieder den **Anwesenheitsscanner** in ihrem Team-Dashboard verwenden. Er erfasst nur Einträge im Anwesenheitsprotokoll.
:::

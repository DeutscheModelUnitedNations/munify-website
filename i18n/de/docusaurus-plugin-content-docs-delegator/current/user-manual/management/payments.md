---
sidebar_position: 3
title: Beitragszahlung
description: Eingehende Überweisungen mithilfe von Zahlungsreferenzen den Teilnehmenden zuordnen
---

# Beitragszahlung

Teilnahmebeiträge werden per Überweisung bezahlt. Damit du eine Überweisung auf deinem Kontoauszug den richtigen Personen zuordnen kannst, arbeitet DELEGATOR mit **Zahlungsreferenzen**.

## Wie Teilnehmende bezahlen {#how-participants-pay}

Sobald **Zahlungen erlauben** in den [Einstellungen](./settings#feature-toggles) aktiviert ist, finden Teilnehmende in ihrem Dashboard eine Zahlungsseite. Dort wählen sie, für wen sie bezahlen möchten — für sich selbst, ihre ganze Delegation oder (als Betreuer\*in) eine Gruppe von Teilnehmenden — und klicken auf **Überweisungs-Referenz generieren**. DELEGATOR legt eine **Transaktion** mit einer eindeutigen ID an, berechnet den Betrag anhand des [Beitrags](./settings#banking-information) und zeigt die Bankverbindung mit der ID als Verwendungszweck an (auch als GiroCode-QR-Code für Banking-Apps).

So kann eine Überweisung mehrere Teilnehmende abdecken, und jede Überweisung trägt eine ID, die du nachschlagen kannst.

## Eine eingehende Überweisung verbuchen {#booking-an-incoming-transfer}

![Die Seite Beitragszahlung mit der zuletzt bestätigten Transaktion und der Referenzsuche](/img/screenshots/delegator/management/payments-page.jpg)

1. Nimm die Referenz aus dem Kontoauszug und gib sie in die **Referenzsuche** ein (oder füge sie ein und drücke <kbd>Enter</kbd>).
2. Ein Panel zeigt die Transaktion: ID, Erstellungsdatum, **Betrag** und alle **Referenzierten Teilnehmenden** mit ihrem aktuellen Zahlungsstatus. Das Kartensymbol neben einer Person öffnet ihre [Teilnehmendenkartei](./participants#the-user-card).
3. Vergleiche den Betrag mit der Überweisung, dann:
   - **Als Erhalten markieren** (<kbd>Alt</kbd>+<kbd>A</kbd>) — die Transaktion wird als erhalten markiert und die Beitragszahlung **aller referenzierten Teilnehmenden** auf *erledigt* gesetzt.
   - **Als Problem markieren** — setzt die Zahlung aller referenzierten Teilnehmenden auf *Problem*, z. B. wenn ein falscher Betrag überwiesen wurde. Kläre das mit der zahlenden Person und aktualisiere den Status später.
4. Das Panel schließt sich, und du kannst nach der nächsten Referenz suchen.

![Das Transaktions-Panel mit dem Betrag, drei referenzierten Teilnehmenden und den Buttons „Als Problem markieren“ / „Als Erhalten markieren“](/img/screenshots/delegator/management/payments-drawer.jpg)

Wurde eine Transaktion bereits als erhalten markiert, weist das Panel darauf hin und zeigt das Datum an — so fallen dir doppelte Überweisungen auf.

Oben auf der Seite zeigt DELEGATOR die **zuletzt bestätigte Transaktion** mit ihrem Datum. Wenn du Kontoauszüge in chronologischer Reihenfolge abarbeitest, siehst du daran, wo du aufgehört hast.

:::tip
Eine Transaktion findest du auch über die [Suche](./getting-started#search-ctrlk) (<kbd>Ctrl</kbd>+<kbd>K</kbd>). Den Zahlungsstatus einer einzelnen Person kannst du jederzeit von Hand in ihrem [Status-Tab](./participants#status-tab) ändern, z. B. bei Barzahlung.
:::

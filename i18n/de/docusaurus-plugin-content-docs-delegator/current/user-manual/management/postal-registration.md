---
sidebar_position: 2
title: Postalische Anmeldung
description: Die von Teilnehmenden per Post geschickten unterschriebenen Dokumente mit Barcodescanner oder Kamera bearbeiten
---

# Postalische Anmeldung

Teilnehmende müssen unterschriebene Dokumente per Post schicken: die verbindliche Anmeldung (Vertrag), die Einwilligung zur Bildnutzung und — für Teilnehmende, die zum Zeitpunkt der Konferenz minderjährig sind — die Einwilligung der Erziehungsberechtigten. Sie laden diese Dokumente in ihrem Dashboard herunter, sobald **Postalische Anmeldungen erlauben** in den [Einstellungen](./settings#feature-toggles) aktiviert ist. DELEGATOR erzeugt sie aus deinen [Vorlagen](./settings#documents--templates) und druckt oben rechts einen quadratischen **Data-Matrix-Code** auf, der die teilnehmende Person identifiziert.

Die Seite **Postalische Anmeldung** ist dafür gebaut, eingehende Briefe schnell zu bearbeiten, am besten mit einem Handscanner für Barcodes.

## Einen Brief scannen {#scanning-a-letter}

![Die Seite Postalische Anmeldung mit den Tastenkürzel-Hinweisen, der Kameraeinstellung und dem Feld zur Code-Eingabe](/img/screenshots/delegator/management/postal-scanner.jpg)

1. Scanne den Data-Matrix-Code auf dem Brief. Ein Handscanner „tippt“ den Code einfach in das Feld **Code-Eingabe**. Alternativ aktivierst du **Kamera fürs Code-Scanning verwenden**, um mit der Kamera deines Geräts zu scannen, oder du tippst die User-ID von Hand ein und drückst <kbd>Enter</kbd>.
2. Es öffnet sich ein Panel mit Name und Geburtsdatum der Person sowie dem Status jedes Dokuments.
3. Prüfe die Dokumente und erfasse das Ergebnis (siehe unten).
4. Schließe das Panel mit <kbd>Esc</kbd> und scanne den nächsten Brief.

![Das Panel der postalischen Anmeldung für eine Person nach „Alle bestätigen“](/img/screenshots/delegator/management/postal-drawer.jpg)

## Das Ergebnis erfassen {#recording-the-result}

Jedes Dokument — **Verbindliche Anmeldung**, **Einwilligung Erziehungsberechtigten** (nur bei Minderjährigen angezeigt; sonst steht im Panel *Keine Einwilligung Erziehungsberechtigten benötigt*) und **Einwilligung Bildnutzung** — kann auf *ausstehend* (Sanduhr), *Problem* (Warnzeichen) oder *erledigt* (Häkchen) gesetzt werden. Verwende *Problem* für Dokumente, die unvollständig oder nicht unterschrieben sind oder aus anderen Gründen nachbearbeitet werden müssen.

**Fotostatus** hält fest, was die Person in Bezug auf Fotos erlaubt hat: *nicht erlaubt*, *teilweise erlaubt* oder *erlaubt*.

**Dokumentennummer** — schreib auf jeden Brief eine fortlaufende Nummer, damit du ihn später wiederfindest. Drücke <kbd>Alt</kbd>+<kbd>N</kbd> (oder den Pfeil-Button), um der Person die nächste freie Nummer zu geben, oder gib eine Nummer von Hand ein und speichere.

Mit den Tastenkürzeln ist der Normalfall in Sekunden erledigt:

| Tastenkürzel                                              | Wirkung                                                                                   |
| --------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| <kbd>Alt</kbd>+<kbd>A</kbd> / **Alle bestätigen**         | Setzt alle erforderlichen Dokumente auf *erledigt* und den Fotostatus auf *erlaubt*.      |
| <kbd>Alt</kbd>+<kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd> | Setzt den Fotostatus auf *nicht erlaubt* / *teilweise erlaubt* / *erlaubt*.               |
| <kbd>Alt</kbd>+<kbd>N</kbd>                               | Vergibt die nächste Dokumentennummer.                                                     |
| <kbd>Esc</kbd>                                            | Schließt das Panel.                                                                       |

Der Button mit dem Kartensymbol oben im Panel öffnet die vollständige [Teilnehmendenkartei](./participants#the-user-card) der Person.

:::caution Bekanntes Problem
Bei einer Person, die noch keinen Statuseintrag hat, schlägt **Alle bestätigen** derzeit mit der Meldung *Nutzer\*in nicht gefunden* fehl. Vergib zuerst die Dokumentennummer (<kbd>Alt</kbd>+<kbd>N</kbd>) oder setze einen einzelnen Status — dadurch wird der Eintrag angelegt — und verwende dann **Alle bestätigen**.
:::

## Wo die Ergebnisse erscheinen {#where-the-results-show-up}

Die hier gesetzten Status erscheinen im [Status-Tab](./participants#status-tab) der Person, in der Spalte *Postalische Anmeldung* der [Teilnehmendentabelle](./participants#the-participant-table) und im *Post- & Zahlungsfortschritt* der [Statistiken](./statistics#postal-registration-and-payment-progress). Teilnehmende sehen den Status ihrer Dokumente in ihrem eigenen Dashboard.

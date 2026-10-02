---
sidebar_position: 3
title: Einstellungen
description: Eine Konferenz konfigurieren — allgemeine Daten, Gremien und Themen, Status und Funktionen, Links, Überweisungsinformationen und Dokumentvorlagen
---

# Einstellungen

Unter **Einstellungen** liegt die Konfiguration der Konferenz. Nur die **Projektleitung** und Systemadmins können sie ändern.

Die Seite ist in sechs Reiter unterteilt. Jeder Reiter beginnt mit einer kurzen Erklärung, was er enthält. Du kannst zwischen den Reitern wechseln, ohne Änderungen zu verlieren: Reiter mit ungespeicherten Änderungen zeigen einen kleinen Zähler, und der Button **Einstellungen speichern** unten zeigt, wie viele Änderungen insgesamt ausstehen.

## Änderungen speichern {#saving-changes}

Änderungen in den Reitern *Allgemeines*, *Status & Funktionen*, *Links & Inhalte*, *Überweisungsinformationen* und *Dokumente & Vorlagen* werden gemeinsam mit **Einstellungen speichern (n Änderungen)** gespeichert. Bevor etwas geschrieben wird, listet ein Bestätigungsdialog jedes geänderte Feld mit altem und neuem Wert auf, gruppiert nach Reiter. Prüfe ihn und bestätige mit **Speichern** — die neue Konfiguration gilt sofort für alle Nutzer\*innen.

![Der Dialog Speichern bestätigen mit zwei geänderten Feldern samt altem und neuem Wert](/img/screenshots/delegator/management/settings-save-preview.jpg)

Gremien und Themen (zweiter Reiter) werden separat gespeichert, direkt in ihren Dialogen.

## Allgemeines {#general}

Grundlegende Informationen, die auf den öffentlichen Seiten und Dashboards der Konferenz angezeigt werden:

- **Konferenzname** (Kurztitel, z. B. „MUN-SH 2027") und **Voller Name**
- **Ort**, **Konferenzsprache** und **Website**
- **Konferenzbild** — das Bild auf der Konferenzkarte
- **Konferenz-Emblem** — ein SVG, das als Emblem auf Resolutionen verwendet wird. Ohne eigenes Emblem wird das UN-Emblem verwendet.
- **Konferenz-Logo** — wird in der Kopfzeile des Dashboards angezeigt. Ohne eigenes Logo wird das Emblem verwendet.
- **Ende der Anmeldung** — das ist der **Anmeldeschluss**: Ab diesem Zeitpunkt können keine neuen Bewerbungen mehr abgeschickt werden und die Zuteilung kann beginnen.
- **Anmeldefrist Kulanzzeitraum (in Minuten)** — wie lange nach der Frist Bewerbungen noch angenommen werden, um Einreichungen in letzter Minute aufzufangen. Die daraus resultierende technische Frist wird unter dem Feld in deiner Zeitzone angezeigt.
- **Konferenz Startdatum** und **Konferenz Enddatum**
- **Zeitzone der Konferenz** — die Zeitzone des Konferenzorts; sie steuert die „Jetzt"-Markierung im [Kalender](./calendar).

![Der Reiter Allgemeines](/img/screenshots/delegator/management/settings-general.jpg)

## Gremien und Themen {#committees-and-agenda-items}

Dieser Reiter listet alle Gremien der Konferenz auf. Die Gremien selbst werden beim [Anlegen](./getting-started#creating-a-conference) der Konferenz festgelegt; hier kannst du:

- ein Gremium **bearbeiten**: Name und Abkürzung ändern und eine **Resolutions-Überschrift** festlegen. Die Überschrift steht oben auf den Resolutionen dieses Gremiums — nützlich in Sprachen, in denen der Artikel vom grammatischen Geschlecht des Gremiums abhängt (z. B. „Die Generalversammlung" vs. „Der Sicherheitsrat").
- **Themen hinzufügen** mit dem Formular unten: Gremium wählen, einen Titel und optional einen Teaser-Text eingeben und **Speichern**. Themen sind die Themen, zu denen Teilnehmende im Papier-Hub Papiere schreiben, und sie werden an CHASE weitergegeben.
- ein Thema über die Buttons daneben **bearbeiten** oder **löschen**. Wurden zu einem Thema bereits Papiere eingereicht, nennt der Löschdialog deren Anzahl, und du musst zur Bestätigung den Titel des Themas eintippen.

![Der Reiter Gremien und Themen mit einem Thema in der Generalversammlung](/img/screenshots/delegator/management/settings-committees.jpg)

## Status & Funktionen {#status--features}

### Konferenzstatus {#conference-status}

Der Konferenzstatus steuert, was Teilnehmende sehen und tun können. Er folgt den Phasen einer Konferenz:

| Status                  | Was Teilnehmende erleben                                                                                                                                                                                                                                                    |
| ----------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Vor Anmeldestart**    | Die Konferenz existiert, ist aber noch nicht geöffnet. Nutze diese Phase, um alles vorzubereiten.                                                                                                                                                                           |
| **Anmeldephase**        | Teilnehmende können sich bis zum Anmeldeschluss (*Ende der Anmeldung* plus Kulanzzeitraum) anmelden und Delegationen bilden. Zuteilungen können bereits vorgenommen werden, sind für Teilnehmende aber noch nicht sichtbar.                                                |
| **Vorbereitung**        | Setze diesen Status, wenn die Zuteilung abgeschlossen ist und du die Ergebnisse bekannt geben möchtest. Teilnehmende sehen ihre Rollen und die Informationen zu postalischer Anmeldung und Zahlung und haben Zugriff auf Materialien.                                       |
| **Aktive Konferenz**    | Setze diesen Status kurz vor Konferenzbeginn. Die Anwesenheit wird erfasst.                                                                                                                                                                                                 |
| **Nach der Konferenz**  | Teilnehmende können ihre Zertifikate herunterladen. Bevor du in diesen Status wechselst, setze den Schalter **Anwesenheit** für alle, die anwesend waren — nur sie erhalten ein Zertifikat (siehe [Zugangskontrolle](./access-flow#attendance-log-vs-attendance-for-certificates)). |

Der Status ändert sich **nicht** automatisch. Stelle ihn immer nur vorwärts: Ein Zurückstellen löscht zwar keine Daten, verwirrt aber Teilnehmende und kann zu unerwartetem Verhalten führen.

### Funktionsschalter {#feature-toggles}

Unabhängig vom Status schalten vier Schalter einzelne Funktionen ein oder aus:

- **Zahlungen erlauben** — Teilnehmende sehen die Zahlungsinformationen (siehe [Überweisungsinformationen](#banking-information) und [Beitragszahlung](./payments)).
- **Postalische Anmeldungen erlauben** — Teilnehmende können ihre postalischen Unterlagen herunterladen (siehe [Dokumente & Vorlagen](#documents--templates) und [Postalische Anmeldung](./postal-registration)).
- **Papier-Einreichung geöffnet** — Teilnehmende können im Papier-Hub Papiere einreichen.
- **Kalender für Teilnehmende anzeigen** — Teilnehmende sehen den [Kalender](./calendar).

![Der Reiter Status & Funktionen mit den Funktionsschaltern und dem Konferenzstatus](/img/screenshots/delegator/management/settings-status.jpg)

## Links & Inhalte {#links--content}

Externe Links, die auf den Dashboards angezeigt werden. Ein Link erscheint nur, wenn er gesetzt ist:

- **Link zur Inhaltlichen Vorbereitung** — wird Teilnehmenden und dem Team angezeigt.
- **Team-Wiki Link** und **Dienste-Seite Link** — werden nur im Teammitglieder-Dashboard angezeigt.

![Der Reiter Links & Inhalte](/img/screenshots/delegator/management/settings-links.jpg)

## Überweisungsinformationen {#banking-information}

Der **Teilnahmebeitrag** und das Bankkonto, auf das Teilnehmende ihn überweisen: **Name der Bank**, **IBAN**, **BIC**, **Kontoinhaber\*in** und **Währung**. Teilnehmende sehen diese Angaben (zusammen mit einem persönlichen Verwendungszweck), sobald *Zahlungen erlauben* aktiviert ist.

![Der Reiter Überweisungsinformationen](/img/screenshots/delegator/management/settings-payments.jpg)

## Dokumente & Vorlagen {#documents--templates}

### Postalische Anmeldung {#postal-registration}

Die **Adresse**, an die Teilnehmende ihre unterschriebenen Unterlagen schicken (Name, Straße, Adresszusatz, PLZ, Stadt, Land), und bis zu vier PDF-Vorlagen:

- **Basis-PDF für den Vertrag**
- **Basis-PDF für die Einverständniserklärung der Erziehungsberechtigten**
- **Basis-PDF für die Bildnutzungseinwilligung**
- **PDF für die Vertragsbedingungen**

Wenn Teilnehmende ihre postalischen Unterlagen herunterladen, fügt DELEGATOR die Vorlagen zu einem PDF zusammen und druckt die Empfangsadresse, Name und Geburtsdatum der Person sowie einen Barcode darauf. Über den Barcode wird die Person erkannt, wenn der Brief ankommt (siehe [Postalische Anmeldung](./postal-registration)). Lass in deinen Vorlagen Platz für diese Felder und prüfe das Layout mit **Testdokument generieren** anhand von Beispieldaten, bevor du die postalische Anmeldung aktivierst.

### Teilnahmezertifikat {#certificate-of-participation}

Das **Basis-PDF für das Zertifikat**. DELEGATOR ergänzt den Namen der Person und einen signierten QR-Code, mit dem alle prüfen können, ob das Zertifikat echt ist. **Testdokument generieren** zeigt ein Beispielzertifikat.

![Der Reiter Dokumente & Vorlagen](/img/screenshots/delegator/management/settings-documents.jpg)

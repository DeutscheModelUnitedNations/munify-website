---
sidebar_position: 10
title: FAQ
description: Häufig gestellte Fragen zu MUNify CHASE
---

# Häufig gestellte Fragen

## Kann ich CHASE für meine Konferenz außerhalb von DMUN nutzen?

Ja. Wir befürworten und erlauben die Nutzung für andere Konferenzen. Details findest du in der [Lizenz](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/LICENSE).

Beachte, dass sich das Projekt noch in aktiver Entwicklung befindet, und wir empfehlen, vor dem Einsatz bei einer Konferenz Rücksprache mit uns zu halten. Die App wurde bereits bei mehreren DMUN-Konferenzen getestet. Bei Interesse melde dich über [GitHub Discussions](https://github.com/DeutscheModelUnitedNations/munify-chase/discussions) — wir helfen gerne, solange die Nutzung im Sinne unseres gemeinnützigen Geists erfolgt.

CHASE ist in erster Linie an den Geschäftsordnungen von DMUN ausgerichtet. Falls du Anpassungen für die spezifischen Regeln deiner Konferenz benötigst, kontaktiere uns gerne.

## Könnt ihr CHASE für uns hosten?

Ja! Falls Self-Hosting zu aufwändig ist oder euch die nötige Infrastruktur fehlt, können wir CHASE unter Umständen für euch betreiben. Das ist besonders für kleinere Konferenzen praktikabel.

**Kontaktiert uns unter [vorstand@dmun.de](mailto:vorstand@dmun.de)**, dann besprechen wir, was möglich ist. Je nach Komplexität und Umfang kann eine Servicegebühr anfallen.

## Kann ich beim Aufbau des Projekts mithelfen?

Auf jeden Fall. Im [Contributing Guide](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/CONTRIBUTING.md) erfährst du, wie du loslegen kannst. Bug-Reports, Feature-Vorschläge, Verbesserungen an der Dokumentation und Code-Beiträge sind alle willkommen.

## Könnt ihr ein Feature hinzufügen?

Poste Feature-Vorschläge in den [GitHub Discussions](https://github.com/DeutscheModelUnitedNations/munify-chase/discussions). Wenn du es selbst umsetzen möchtest, findest du im Contributing Guide alles Nötige.

## Funktioniert CHASE auch ohne MUNify DELEGATOR?

Ja, allerdings müssen dann einige Einrichtungsschritte manuell erfolgen. DELEGATOR liefert einen strukturierten Export der Teilnehmenden- und Delegationsdaten, den CHASE direkt importieren kann. Ohne DELEGATOR musst du Gremien und Teilnehmende von Hand anlegen.

## Welche Authentifizierungsanbieter unterstützt CHASE?

Jeden OIDC-kompatiblen Anbieter. Wir empfehlen:
- [pocket-id](https://github.com/pocket-id/pocket-id) — nur Passkeys, einfach selbst zu hosten
- [Zitadel](https://zitadel.com/) — voller Funktionsumfang, Cloud oder Self-Hosting
- [Logto](https://logto.io/) — entwicklerfreundlich, Cloud oder Self-Hosting

Konfigurationsdetails findest du im [Self-Hosting-Guide](./selfhost/getting-started).

## Gibt es eine Desktop-App?

Ja. CHASE bietet eine native Desktop-App für macOS, Windows und Linux. Lade den aktuellen Installer von der [GitHub-Releases-Seite](https://github.com/DeutscheModelUnitedNations/munify-chase/releases/latest) herunter.

Die Desktop-App verbindet sich mit eurem CHASE-Server und funktioniert auch offline weiter, wenn die Verbindung unterbrochen wird.

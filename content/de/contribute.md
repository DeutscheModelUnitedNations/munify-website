---
title: Mitmachen
description: So machst du bei MUNify mit: Fehler melden, Ideen einbringen, Übersetzungen und Code beitragen. Mit Repositories, lokaler Entwicklung in drei Befehlen und den Regeln für Pull Requests.
---

MUNify wird von Ehrenamtlichen bei Deutsche Model United Nations e.V. gebaut, und jede Hilfe zählt: ein gut beschriebener Fehler genauso wie eine neue Funktion.

## Ohne Code

- **Fehler melden oder Ideen einbringen:** in den Issues von [CHASE](https://github.com/DeutscheModelUnitedNations/munify-chase/issues) oder [DELEGATOR](https://github.com/DeutscheModelUnitedNations/munify-delegator/issues). Beschreib, was du getan hast, was du erwartet hast und was passiert ist.
- **Handbücher verbessern:** Die Handbücher liegen als Markdown im Ordner `docs/` der Anwendungen. Ein Pull Request mit einer Korrektur ist ein guter erster Beitrag.
- **Übersetzen:** Die Texte liegen in `messages/` der Anwendungen (CHASE auf Deutsch, Englisch und Portugiesisch, DELEGATOR auf Deutsch und Englisch).
- **Rückmeldung von deiner Konferenz:** Erzähl uns unter [support@munify.cloud](mailto:support@munify.cloud), was gut lief und was gefehlt hat.

## Die Repositories

| Repository                                                                         | Was es ist                                               |
| ---------------------------------------------------------------------------------- | -------------------------------------------------------- |
| [munify-chase](https://github.com/DeutscheModelUnitedNations/munify-chase)         | CHASE, die Software für den Vorsitz in der Sitzung       |
| [munify-delegator](https://github.com/DeutscheModelUnitedNations/munify-delegator) | DELEGATOR, Anmeldung und Organisation vor der Konferenz  |
| [munify-docs-kit](https://github.com/DeutscheModelUnitedNations/munify-docs-kit)   | Handbuch, Hilfe und Touren, die beide Anwendungen teilen |
| [munify-docs](https://github.com/DeutscheModelUnitedNations/munify-docs)           | diese Website                                            |

Beide Anwendungen nutzen denselben Aufbau: SvelteKit mit Svelte 5, TypeScript, PostgreSQL mit Drizzle, GraphQL über rumble, Tailwind mit daisyUI, Paraglide für Übersetzungen und Bun.

## Lokal starten

Du brauchst [Docker](https://www.docker.com/get-started/), [Bun](https://bun.sh) und Node.js.

```bash
git clone https://github.com/DeutscheModelUnitedNations/munify-chase
cd munify-chase
bun install
cp .env.example .env
bun run dev
```

Für DELEGATOR ist es dasselbe mit `munify-delegator`. `bun run dev` startet die Datenbank in Docker und den Entwicklungsserver mit einem eingebauten Test-Login, mit dem du dich per Klick als beliebige Testperson anmeldest. Wie du Testdaten einspielst, steht in der `CONTRIBUTING.md` des Repositories.

## So läuft ein Beitrag

1. **Issue zuerst:** Beschreib im Issue, wie du das Problem lösen willst, bevor du loslegst. Issues mit dem Label **good first issue** eignen sich zum Einstieg.
2. **Eigener Branch:** Entwickle auf einem Branch und öffne einen Pull Request gegen `main`.
3. **Commits nach Conventional Commits:** etwa `feat (papers): Entwürfe speichern` oder `fix (auth): Login-Fehler abfangen`.
4. **Pull Request mit Titel und Label:** Der Titel folgt demselben Schema, dazu ein Label wie `PR: Feature` oder `PR: Bug`. Die CI prüft beides.
5. **Tests und Prüfungen:** `bun run check`, `bun run lint` und `bun run test` laufen auch in der CI. Neue Funktionen bringen Tests mit.

Alle Einzelheiten stehen in den Anleitungen der Repositories: [CONTRIBUTING von CHASE](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/CONTRIBUTING.md) und [CONTRIBUTING von DELEGATOR](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/CONTRIBUTING.md). Für alle Beiträge gilt der Verhaltenskodex des jeweiligen Repositories, und sie erscheinen unter dessen Lizenz (AGPL-3.0).

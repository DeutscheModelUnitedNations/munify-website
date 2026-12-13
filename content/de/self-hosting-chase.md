---
title: CHASE selbst hosten
description: So betreibst du MUNify CHASE selbst, mit Docker Compose und Postgres, OIDC-Login, Variablen, Reverse Proxy mit WebSockets, Updates und Datensicherung.
---

CHASE selbst zu hosten ist freiwillig. Die Instanz unter [chase.munify.cloud](https://chase.munify.cloud) steht auch anderen MUN-Konferenzen offen. Schreib an [support@munify.cloud](mailto:support@munify.cloud), dann findet DMUN mit dir eine passende Lösung. Diese Anleitung richtet sich an IT-Verantwortliche, die trotzdem eine eigene Instanz betreiben wollen.

CHASE ist freie Software unter der [GNU AGPL-3.0](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/LICENSE). Wenn du den Code änderst und anderen über das Netz anbietest, musst du ihnen deinen geänderten Quellcode zugänglich machen.

## Was du brauchst

- **Einen Server mit Docker und Docker Compose.** CHASE kommt als Container-Image, das auf Port 3000 lauscht.
- **PostgreSQL.** Das Compose-Beispiel unten startet eine Datenbank mit. In Postgres liegen alle Daten von CHASE, auch die gemeinsam bearbeiteten Resolutionstexte.
- **Einen OpenID-Connect-Provider.** CHASE hat keinen eigenen Login. DMUN nutzt [Logto](https://logto.io/), es geht aber jeder OIDC-Provider (das Repository nennt auch Zitadel und pocket-id). Lege CHASE dort als Anwendung mit diesen Redirect-URIs an:
  - Anmeldung: `https://chase.example.org/auth/login-callback`
  - Abmeldung: `https://chase.example.org/auth/logout-callback`

  In Logto ist das eine Anwendung vom Typ „Traditional Web“. Ihre App ID wird zu `PUBLIC_OIDC_CLIENT_ID`, ihr App Secret zu `OIDC_CLIENT_SECRET`.

- **Einen Reverse Proxy mit TLS** (Caddy, Traefik, nginx, ...) vor dem Container. Er muss WebSocket-Upgrades durchreichen: Live-Updates laufen über `/api/graphql`, das gemeinsame Bearbeiten von Resolutionen über Pfade unter `/api/docs`.
- **Redis (optional).** Nur nötig, wenn du mehr als einen CHASE-Container betreibst. Mit `REDIS_URL` laufen GraphQL-Subscriptions und der Abgleich beim gemeinsamen Bearbeiten über Redis. Ohne Redis betreibst du genau eine Instanz.

## Docker Compose

Die Images liegen in der GitHub Container Registry und auf Docker Hub:

- `ghcr.io/deutschemodelunitednations/munify-chase`
- `deutschemodelunitednations/chase`

Jedes Release bekommt seine volle Version (`3.2.6`), die Minor-Version (`3.2`) und die Major-Version (`3`) als Tag. `latest` zeigt auf das neueste Release. Leg dich auf eine Version fest, damit Updates nur passieren, wenn du es willst. Die aktuelle Version findest du auf der [Release-Seite](https://github.com/DeutscheModelUnitedNations/munify-chase/releases).

Speichere das als `docker-compose.yml` und ersetze jedes `change-me` und jedes `example.org`:

```yaml
services:
  postgres:
    image: postgres:18
    restart: unless-stopped
    environment:
      POSTGRES_USER: chase
      POSTGRES_PASSWORD: change-me # langes, zufälliges Passwort
      POSTGRES_DB: chase
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -d chase -U chase']
      interval: 30s
      timeout: 5s
      retries: 5
      start_period: 20s
    volumes:
      # Postgres 18 legt seine Daten unter /var/lib/postgresql ab
      - chase-db:/var/lib/postgresql

  chase:
    image: ghcr.io/deutschemodelunitednations/munify-chase:3.2.6 # Version festlegen
    restart: unless-stopped
    depends_on:
      postgres:
        condition: service_healthy
    ports:
      # nur vom Host erreichbar, der Reverse Proxy leitet weiter
      - 127.0.0.1:3000:3000
    environment:
      # dasselbe Passwort wie oben (Sonderzeichen URL-kodieren)
      DATABASE_URL: postgres://chase:change-me@postgres:5432/chase

      # öffentliche Adresse dieser Instanz, prüft WebSocket-Verbindungen
      ORIGIN: https://chase.example.org

      # OIDC: die vollständige Discovery-URL, Client-ID und Secret
      PUBLIC_OIDC_AUTHORITY: https://auth.example.org/oidc/.well-known/openid-configuration
      PUBLIC_OIDC_CLIENT_ID: change-me
      OIDC_CLIENT_SECRET: change-me

      # wer Global Admin wird (kommagetrennt, ohne Leerzeichen)
      ADMIN_EMAIL_WHITELIST: it@example.org
      # ADMIN_DOMAIN_WHITELIST: example.org

      # Rollen aus dem Identity Provider (Logto: "roles", braucht einen eigenen JWT-Claim)
      # OIDC_ROLE_CLAIM: roles

      # steht auf der Startseite, sonst die Adresse von DMUN
      PUBLIC_CONTACT_EMAIL: it@example.org

      # nur bei mehreren CHASE-Containern
      # REDIS_URL: redis://redis:6379

volumes:
  chase-db:
```

Mit Caddy, das WebSocket-Upgrades von selbst durchreicht, reichen zwei Zeilen:

```text
chase.example.org {
	reverse_proxy 127.0.0.1:3000
}
```

Mit nginx leitest du die Header `Upgrade` und `Connection` sowie den ursprünglichen `Host`-Header weiter.

## Umgebungsvariablen

Jede Variable ist in [`src/env.ts`](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/src/env.ts) deklariert und geprüft. Fehlt eine Pflichtvariable oder ist ein Wert ungültig, startet die App nicht. [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/.env.example) erklärt sie mit Beispielen.

### Pflicht

| Variable                | Bedeutung                                                                              |
| ----------------------- | -------------------------------------------------------------------------------------- |
| `DATABASE_URL`          | Postgres-Verbindung, z. B. `postgres://chase:change-me@postgres:5432/chase`            |
| `PUBLIC_OIDC_AUTHORITY` | Vollständige OIDC-Discovery-URL, endet auf `/.well-known/openid-configuration`         |
| `PUBLIC_OIDC_CLIENT_ID` | Client-ID der Anwendung bei deinem OIDC-Provider                                       |
| `OIDC_CLIENT_SECRET`    | Client Secret. Im Code optional, aber nötig für vertrauliche Clients wie den von Logto |

### Wichtige optionale

| Variable                                        | Vorgabe                                                               | Bedeutung                                                                                                        |
| ----------------------------------------------- | --------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `ADMIN_EMAIL_WHITELIST`                         | leer                                                                  | Kommagetrennte E-Mail-Adressen, die Global Admins sind                                                           |
| `ADMIN_DOMAIN_WHITELIST`                        | leer                                                                  | Kommagetrennte E-Mail-Domains, deren Nutzer\*innen Global Admins sind                                            |
| `OIDC_ROLE_CLAIM`                               | nicht gesetzt                                                         | Claim mit den Rollen (`roles` bei Logto). Wer die Rolle `admin` hat, ist Global Admin                            |
| `OIDC_SCOPES`                                   | `openid profile offline_access email phone identity role custom_data` | Scopes bei der Anmeldung. Die Vorgabe passt zu Logto, stimme sie auf die Scopes deines Providers ab              |
| `ORIGIN`                                        | nicht gesetzt                                                         | Öffentliche Adresse, z. B. `https://chase.example.org`. Nur für die Prüfung von WebSocket-Verbindungen           |
| `PROTOCOL_HEADER`, `HOST_HEADER`, `PORT_HEADER` | nicht gesetzt                                                         | Weitergeleitete Header, denen CHASE trauen soll, z. B. `x-forwarded-proto`. Ohne sie gilt `https://` plus `Host` |
| `REDIS_URL`                                     | nicht gesetzt                                                         | Redis für mehrere Instanzen                                                                                      |
| `PUBLIC_DEFAULT_LOCALE`                         | `de`                                                                  | Sprache für Nutzer\*innen, deren OIDC-Profil keine angibt                                                        |
| `PUBLIC_CONTACT_EMAIL`                          | `vorstand@dmun.de`                                                    | Kontaktadresse auf der Startseite. Trag deine eigene ein                                                         |
| `SIGNED_CODE_SECRET`                            | nicht gesetzt                                                         | Mindestens 32 Zeichen (z. B. `openssl rand -base64 48`). Ohne sie druckt diese Instanz keine NSA-Karten          |
| `LOG_LEVEL`                                     | `warn`                                                                | `debug`, `info`, `warn`, `error` oder `silent`                                                                   |
| `OTEL_ENDPOINT_URL`                             | nicht gesetzt                                                         | OTLP/HTTP-Endpunkt für Traces, die volle `.../v1/traces`-URL. Ohne sie ist Tracing aus                           |
| `AI_PROVIDERS`                                  | nicht gesetzt                                                         | JSON-Liste serverseitiger KI-Modelle für die Analyse von Änderungsanträgen. Ohne sie gibt es nur KI im Browser   |
| `GITHUB_TOKEN`                                  | nicht gesetzt                                                         | Token ohne Scopes für die Download-Links der Desktop-App auf der Startseite (hebt GitHubs Rate Limit)            |

Die Verbindung zu einem MUNify DELEGATOR (`LINK_REMOTE_URL`, `LINK_REMOTE_RESOURCE`, `LINK_RESOURCE`, `OIDC_M2M_CLIENT_ID`, `OIDC_M2M_CLIENT_SECRET`) und die übrigen Tracing-Variablen beschreibt `.env.example`.

## Erster Start

```bash
docker compose up -d
docker compose logs -f chase
```

- **Migrationen laufen von selbst.** Bei jedem Start führt der Container vor dem Server `drizzle-kit migrate` aus. Eine neue Datenbank bekommt so ihre Tabellen, ein Update seine Änderungen. Einen eigenen Migrationsschritt gibt es nicht.
- **Erster Login.** Öffne `https://chase.example.org` und melde dich über deinen OIDC-Provider an.
- **Global Admin werden.** Global Admin ist, wessen E-Mail-Adresse in `ADMIN_EMAIL_WHITELIST` steht, wessen Domain in `ADMIN_DOMAIN_WHITELIST` steht oder, bei gesetztem `OIDC_ROLE_CLAIM`, wessen Token die Rolle `admin` trägt. Die Adressen werden exakt verglichen. Schreib sie also so, wie der Provider sie schickt, und ohne Leerzeichen nach den Kommas. Global Admins legen Konferenzen an, löschen sie und können jede Konferenz konfigurieren. Alle anderen bekommen ihre Rechte pro Konferenz von deren Admins in der App.

## Konferenz anlegen und aus DELEGATOR importieren

Global Admins finden **Konferenz erstellen** und **Aus DELEGATOR-Datei importieren** unten im Launcher. Der Assistent beginnt leer oder liest eine JSON-Datei ein, etwa den Export „CHASE Seed-Daten“ von der Downloads-Seite eines Konferenzteams in DELEGATOR. Ausfüllen und als JSON herunterladen kann den Assistenten jede Person, die Konferenz daraus anlegen nur Global Admins. Das JSON-Schema der Importdatei liefert jede Instanz unter `/api/schemas/import`.

Statt Dateien zu verschieben, kannst du CHASE auch mit einer DELEGATOR-Instanz verbinden, die über denselben OIDC-Provider anmeldet. Konferenzen kommen dann von selbst an, und der Dateiimport ist abgeschaltet. Die Einrichtung steht in `.env.example` unter „DEPLOYMENT“.

Den Assistenten Schritt für Schritt erklärt das [Handbuch](https://chase.munify.cloud/docs).

## Updates

1. Lies die [Release Notes](https://github.com/DeutscheModelUnitedNations/munify-chase/releases) und trag die neue Version in `docker-compose.yml` ein.
2. Sichere die Datenbank (siehe unten).
3. Neues Image holen und neu starten:

```bash
docker compose pull chase
docker compose up -d chase
```

Der neue Container spielt beim Start seine Migrationen ein. Aktualisiere besser nicht mitten in einer Konferenz.

## Datensicherung

Alles, was CHASE speichert, liegt in Postgres. Ein regelmäßiger Dump genügt:

```bash
docker compose exec -T postgres pg_dump -U chase -d chase -Fc > chase-$(date +%F).dump
```

Zum Wiederherstellen hältst du zuerst CHASE an (`docker compose stop chase`), dann:

```bash
docker compose exec -T postgres pg_restore -U chase -d chase --clean --if-exists < chase-2026-01-01.dump
```

Bewahre die Dumps außerhalb des Servers auf und probiere ab und zu eine Wiederherstellung aus.

## Desktop-App

Neben der Web-App gibt es eine Desktop-App für macOS, Windows und Linux, gebaut aus dem Branch `native-client`. Die Installer hängen an jedem [GitHub-Release](https://github.com/DeutscheModelUnitedNations/munify-chase/releases/latest).

## Links

- Repository: [github.com/DeutscheModelUnitedNations/munify-chase](https://github.com/DeutscheModelUnitedNations/munify-chase)
- Alle Variablen: [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/.env.example) und [`src/env.ts`](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/src/env.ts)
- Handbuch für Admins, Vorsitzende und Delegierte: [chase.munify.cloud/docs](https://chase.munify.cloud/docs)
- Lizenz: [AGPL-3.0](https://github.com/DeutscheModelUnitedNations/munify-chase/blob/main/LICENSE)

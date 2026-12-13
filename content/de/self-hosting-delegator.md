---
title: DELEGATOR selbst hosten
description: So betreibst du MUNify DELEGATOR auf deinem eigenen Server: Voraussetzungen, Docker Compose, Variablen, erster Start, Updates und Backups im Überblick.
---

MUNify DELEGATOR ist freie Software unter der [GNU AGPL-3.0](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/LICENSE). Du kannst ihn für deine eigene Konferenz auf deinem eigenen Server betreiben. Diese Anleitung richtet sich an die Person, die bei euch die IT macht.

DMUN e.V. betreibt [delegator.munify.cloud](https://delegator.munify.cloud) für die eigenen Konferenzen. Wenn ihr DELEGATOR nutzen wollt, ohne selbst einen Server zu pflegen, schreibt uns an [support@munify.cloud](mailto:support@munify.cloud).

## Was du brauchst

- **Einen Server mit Docker** und Docker Compose.
- **PostgreSQL.** Die Entwicklung läuft mit Version 17, das Beispiel unten auch. Der Datenbanknutzer muss die Datenbank besitzen: Die Migrationen legen unter anderem die Erweiterung `pg_trgm` an.
- **Einen S3-kompatiblen Bucket** (AWS S3, Cloudflare R2, Hetzner, Garage, RustFS, ...). Alle hochgeladenen Dateien liegen dort. Browser laden direkt über vorsignierte URLs hoch und herunter, daher muss der Bucket CORS erlauben: `GET` und `PUT`, mit dem Header `Content-Type`, von der Adresse deiner Instanz. Die Zugangsdaten brauchen Lesen, Schreiben, Löschen und Auflisten.
- **Einen OIDC-Anbieter.** DELEGATOR hat keine eigene Anmeldung. Wir empfehlen [Logto](https://logto.io), jeder OpenID-Connect-Anbieter funktioniert aber.
- **Einen SMTP-Server** für die Mails an Teilnehmende und Team.
- **Einen Reverse Proxy mit TLS und HTTP/2** (zum Beispiel Caddy, Traefik oder nginx). Live-Ansichten laufen als Server-Sent Events, eine Verbindung pro Abfrage. Über HTTP/1.1 erlaubt der Browser nur sechs davon pro Host, deshalb muss der Proxy zum Browser HTTP/2 sprechen.
- **Optional Redis.** Ohne Redis funktionieren Live-Updates nur innerhalb eines Prozesses. Sobald du mehr als eine Instanz betreibst, ist Redis nötig. Auch die Jobs melden über Redis, was sie geändert haben. Im Beispiel ist es deshalb dabei.

### OIDC-Anbieter einrichten

Am Beispiel Logto:

1. Lege eine Anwendung vom Typ „Traditional Web“ an.
2. Trage als Redirect-URI `https://delegator.example.org/auth/login-callback` ein und als Post-Sign-out-Redirect-URI `https://delegator.example.org/auth/logout-callback`.
3. Die App-ID wird `PUBLIC_OIDC_CLIENT_ID`, das App-Secret `OIDC_CLIENT_SECRET`.
4. Lege eine Rolle für Systemadmins an, zum Beispiel `admin`, und weise sie den Personen zu, die DELEGATOR verwalten sollen.

DELEGATOR liest die Rollen aus dem Claim, den `OIDC_ROLE_CLAIM` nennt, zuerst im Access Token, dann im ID Token, dann bei Userinfo. Ohne `OIDC_ROLE_CLAIM` hat niemand eine Systemrolle. Bei Logto heißt der Claim `roles` (Scope `roles` anfordern, oder den JWT Customizer aus der [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/.env.example) nutzen). Bei anderen Anbietern ist es oft `groups`, bei Keycloak `realm_access.roles`.

`OIDC_ROLE_MAP` legt fest, welche Rollen- oder Gruppennamen die Systemrolle `admin` geben, zum Beispiel `{"admin":["delegator-admins"]}`. Ohne Eintrag gibt nur ein Name, der genau `admin` lautet, die Rolle.

## Docker Compose

Die Images gibt es auf GitHub und Docker Hub:

| Image | GitHub Container Registry                                  | Docker Hub                                  |
| ----- | ---------------------------------------------------------- | ------------------------------------------- |
| App   | `ghcr.io/deutschemodelunitednations/munify-delegator`      | `deutschemodelunitednations/delegator`      |
| Jobs  | `ghcr.io/deutschemodelunitednations/munify-delegator-jobs` | `deutschemodelunitednations/delegator-jobs` |

Jede Version trägt die Tags `x.y.z`, `x.y` und `x`. Nimm eine feste Version (die aktuelle steht unter [Releases](https://github.com/DeutscheModelUnitedNations/munify-delegator/releases)) und für App und Jobs immer dieselbe.

Lege in einem Verzeichnis, zum Beispiel `/opt/delegator`, eine Datei `.env` an. App und Jobs lesen beide daraus:

```bash
# Deine Adresse, so wie Teilnehmende sie öffnen
APP_URL=https://delegator.example.org

DATABASE_URL=postgres://delegator:change-me@postgres:5432/delegator
REDIS_URL=redis://redis:6379

# Lang und zufällig, zum Beispiel: openssl rand -base64 32
CERTIFICATE_SECRET=change-me

# OIDC (Logto als Beispiel)
PUBLIC_OIDC_AUTHORITY=https://auth.example.org/oidc/.well-known/openid-configuration
PUBLIC_OIDC_CLIENT_ID=change-me
OIDC_CLIENT_SECRET=change-me
OIDC_SCOPES="openid profile offline_access email phone identity roles custom_data"
OIDC_ROLE_CLAIM=roles
# Nur nötig, wenn die Rolle beim Anbieter nicht genau "admin" heißt
# OIDC_ROLE_MAP={"admin":["delegator-admins"]}

# S3-Bucket
S3_ENDPOINT=https://s3.example.org/delegator
S3_ACCESS_KEY_ID=change-me
S3_SECRET_ACCESS_KEY=change-me
# S3_REGION=us-east-1

# SMTP
SMTP_HOST=smtp.example.org
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=change-me
SMTP_PASSWORD=change-me
SMTP_FROM_ADDRESS=delegator@example.org
SMTP_FROM_NAME=MUN Example DELEGATOR
PUBLIC_SUPPORT_EMAIL=support@example.org

# Hinter dem Reverse Proxy: aus welchen Headern Protokoll und Host kommen
PROTOCOL_HEADER=x-forwarded-proto
HOST_HEADER=x-forwarded-host
```

Daneben die `docker-compose.yml`:

```yaml
services:
  postgres:
    image: postgres:17
    restart: unless-stopped
    environment:
      POSTGRES_USER: delegator
      POSTGRES_PASSWORD: change-me # wie in DATABASE_URL
      POSTGRES_DB: delegator
    healthcheck:
      test: ['CMD-SHELL', 'pg_isready -U delegator -d delegator']
      interval: 10s
      retries: 5
    volumes:
      - postgres-data:/var/lib/postgresql/data

  redis:
    image: redis:8-alpine
    restart: unless-stopped

  delegator:
    # Version anpassen, App und Jobs gleich halten
    image: ghcr.io/deutschemodelunitednations/munify-delegator:2.15
    restart: unless-stopped
    env_file: .env
    depends_on:
      postgres:
        condition: service_healthy
      redis:
        condition: service_started
    # Nur lokal erreichbar, der Reverse Proxy leitet auf Port 3000 weiter
    ports:
      - 127.0.0.1:3000:3000

  jobs:
    image: ghcr.io/deutschemodelunitednations/munify-delegator-jobs:2.15
    restart: unless-stopped
    env_file: .env
    depends_on:
      postgres:
        condition: service_healthy

volumes:
  postgres-data:
```

Das App-Image bringt einen eigenen Healthcheck mit (`GET /api/health` auf Port 3000). Der Jobs-Container wartet nur und führt Befehle aus, wenn du sie aufrufst.

### Jobs

Hintergrundarbeit läuft nicht in der App, sondern als einzelne Befehle im Jobs-Container. Ruf sie regelmäßig auf, zum Beispiel per Cron auf dem Server:

```bash
docker compose exec -T jobs delegator-jobs <befehl>
```

| Befehl               | Wofür                                                                                                                                                                | Wie oft           |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------- |
| `send-emails`        | Verschickt die fälligen automatischen Mails (auch Erinnerungen), geplante Ankündigungen und Team-Benachrichtigungen. Braucht `APP_URL` und SMTP.                     | alle paar Minuten |
| `refresh-statistics` | Aktualisiert die Zahlen der Statistikseite.                                                                                                                          | alle paar Minuten |
| `file-cleanup`       | Löscht Dateien im Bucket, die nichts mehr nutzt (Standard: älter als 24 Stunden).                                                                                    | täglich           |
| `invitation-cleanup` | Löscht Team-Einladungen, die seit 30 Tagen abgelaufen sind.                                                                                                          | täglich           |
| `mail-sync`          | Nur mit Listmonk: gleicht Personen mit den Listen ab (`LISTMONK_API_URL`, `LISTMONK_API_USER`, `LISTMONK_API_KEY`).                                                  | alle 15 Minuten   |
| `bank-payment-sync`  | Nur mit BuchhaltungsButler: gleicht Überweisungen mit Zahlungen ab (`BUCHHALTUNGSBUTLER_API_CLIENT`, `BUCHHALTUNGSBUTLER_API_SECRET`, `BUCHHALTUNGSBUTLER_API_KEY`). | täglich           |

Ohne `send-emails` geht keine Mail automatisch raus, auch keine Erinnerung. Das Team kann Mails dann nur von Hand verschicken. Die Aufräum-Befehle kennen `--dry-run`, um nur zu zählen.

Eine passende Crontab:

```bash
*/5 * * * * cd /opt/delegator && docker compose exec -T jobs delegator-jobs send-emails
*/5 * * * * cd /opt/delegator && docker compose exec -T jobs delegator-jobs refresh-statistics
30 3 * * * cd /opt/delegator && docker compose exec -T jobs delegator-jobs file-cleanup
45 3 * * * cd /opt/delegator && docker compose exec -T jobs delegator-jobs invitation-cleanup
```

### Reverse Proxy

Leite deine Domain mit TLS auf `127.0.0.1:3000` weiter, sprich HTTP/2 zum Browser und reiche `X-Forwarded-Proto` und `X-Forwarded-Host` durch. DELEGATOR baut daraus seine eigene Adresse, für die CSRF-Prüfung und die Rücksprung-URL der Anmeldung. Das Image erlaubt Anfragen bis 64 MB (`BODY_SIZE_LIMIT=64M`), dein Proxy sollte mindestens ähnlich große Uploads zulassen.

## Variablen

Alle Variablen mit Beschreibung findest du in [`src/env.ts`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/src/env.ts) und der [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/.env.example). Fehlt eine Pflichtvariable oder ist ein Wert ungültig, startet die App nicht und nennt alle Probleme auf einmal.

### Pflicht

| Variable                                   | Bedeutung                                                                                                                                                       |
| ------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DATABASE_URL`                             | Verbindung zu Postgres, `postgres://user:passwort@host:5432/datenbank`                                                                                          |
| `CERTIFICATE_SECRET`                       | Schlüssel für signierte Codes, Zertifikate und Kalender-Links, verschlüsselt auch gespeicherte Tokens (Slack, Webhooks). Nicht nachträglich ändern.             |
| `PUBLIC_OIDC_AUTHORITY`                    | Discovery-URL des OIDC-Anbieters (endet meist auf `/.well-known/openid-configuration`)                                                                          |
| `PUBLIC_OIDC_CLIENT_ID`                    | Client-ID der Anwendung beim Anbieter                                                                                                                           |
| `OIDC_SCOPES`                              | Angeforderte Scopes, mindestens `openid`. `offline_access` sorgt für Refresh Tokens.                                                                            |
| `S3_ENDPOINT`                              | URL des Buckets, Path Style (`https://s3.example.org/bucket`) oder Virtual-Hosted Style (`https://bucket.s3.example.org`)                                       |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Zugangsdaten für den Bucket                                                                                                                                     |
| `NODE_ENV`                                 | Im Image schon auf `production` gesetzt                                                                                                                         |
| `APP_URL`                                  | Für den Jobs-Container Pflicht (`send-emails`): die öffentliche Adresse, auf die Links in Mails zeigen. Nicht eine interne Adresse wie `http://delegator:3000`. |

### Wichtig, aber optional

| Variable                          | Standard               | Bedeutung                                                                                                       |
| --------------------------------- | ---------------------- | --------------------------------------------------------------------------------------------------------------- |
| `OIDC_CLIENT_SECRET`              |                        | Client-Secret, für vertrauliche Clients wie Logto „Traditional Web“                                             |
| `OIDC_ROLE_CLAIM`                 |                        | Claim mit den Rollen (`roles`, `groups`, `realm_access.roles`, ...). Ohne ihn gibt es keine Systemadmins.       |
| `OIDC_ROLE_MAP`                   |                        | JSON: welche Namen welche Systemrolle geben, zum Beispiel `{"admin":["delegator-admins"]}`                      |
| `PROTOCOL_HEADER`, `HOST_HEADER`  |                        | Hinter einem Proxy: `x-forwarded-proto` und `x-forwarded-host`                                                  |
| `S3_PUBLIC_ENDPOINT`              | `S3_ENDPOINT`          | Bucket-URL für Browser, falls die App den Speicher intern anders erreicht                                       |
| `S3_REGION`                       | `us-east-1`            | Region, für die Anfragen signiert werden                                                                        |
| `REDIS_URL`                       |                        | Redis für Live-Updates über mehrere Instanzen und die Jobs                                                      |
| `SMTP_HOST`                       | `localhost`            | SMTP-Server                                                                                                     |
| `SMTP_PORT`                       | `1025`                 | SMTP-Port                                                                                                       |
| `SMTP_SECURE`                     | `false`                | `true` für eine verschlüsselte Verbindung                                                                       |
| `SMTP_USER`, `SMTP_PASSWORD`      |                        | SMTP-Anmeldung                                                                                                  |
| `SMTP_FROM_ADDRESS`               | `noreply@munify.cloud` | Absenderadresse, unbedingt anpassen                                                                             |
| `SMTP_FROM_NAME`                  | `MUNify Delegator`     | Absendername                                                                                                    |
| `PUBLIC_SUPPORT_EMAIL`            | `support@dmun.de`      | Support-Adresse auf Fehlerseiten, unbedingt anpassen                                                            |
| `PUBLIC_DEFAULT_LOCALE`           | `de`                   | Standardsprache, `de` oder `en`                                                                                 |
| `DATABASE_POOL_SIZE`              | `20`                   | Verbindungen pro Instanz. Alle Instanzen und Jobs zusammen müssen unter `max_connections` von Postgres bleiben. |
| `PORT`                            | `3000`                 | Port im Container                                                                                               |
| `BODY_SIZE_LIMIT`                 | `64M` im Image         | Größte erlaubte Anfrage                                                                                         |
| `PRIVACY_POLICY_URL`              |                        | Eure Datenschutzerklärung, verlinkt im Bericht einer Datenauskunft                                              |
| `LOG_LEVEL`                       | `warn`                 | `debug`, `info`, `warn`, `error` oder `silent`                                                                  |
| `SENTRY_DSN`, `PUBLIC_SENTRY_DSN` |                        | Fehlertracking mit Sentry oder Bugsink                                                                          |
| `OTEL_ENDPOINT_URL`               |                        | OpenTelemetry-Tracing, die volle URL `.../v1/traces`                                                            |

## Erster Start

```bash
docker compose up -d && docker compose logs -f delegator
```

Beim Start führt der App-Container zuerst die Datenbankmigrationen aus und startet dann den Server. Bei einer leeren Datenbank legt das alle Tabellen an. Ist der OIDC-Anbieter noch nicht erreichbar, versucht die App es beim Start mehrmals.

Öffne danach deine Adresse und melde dich an. Beim ersten Login legt DELEGATOR dein Konto an und fragt fehlende Profilangaben ab.

Systemadmin wird, wer beim Anbieter eine Rolle oder Gruppe hat, die über `OIDC_ROLE_CLAIM` und `OIDC_ROLE_MAP` auf `admin` zeigt. Die Rolle steckt im Token, also melde dich nach dem Zuweisen neu an. Als Systemadmin siehst du auf der Konferenzübersicht den Button, um eine Konferenz anzulegen. Die weitere Verwaltung liegt im Kontomenü. Alles Weitere, vom Team bis zur Anmeldung, erklärt das [Handbuch](https://delegator.munify.cloud/docs).

## Updates

1. Trag in der `docker-compose.yml` die neue Version für App und Jobs ein.
2. Hol die Images und starte neu:

```bash
docker compose pull
docker compose up -d
```

Die Migrationen laufen beim Start automatisch. Mach vorher ein Backup der Datenbank. Lies vor größeren Sprüngen die [Release Notes](https://github.com/DeutscheModelUnitedNations/munify-delegator/releases).

## Backups

Sichere regelmäßig beides:

- **Die Datenbank**, zum Beispiel mit

  ```bash
  docker compose exec -T postgres pg_dump -U delegator -Fc delegator > delegator-$(date +%F).dump
  ```

- **Den Bucket** mit allen hochgeladenen Dateien, mit dem Werkzeug deines Speicheranbieters oder einem S3-Sync-Tool.

Bewahre außerdem deine `.env` sicher auf. Ohne denselben `CERTIFICATE_SECRET` werden ausgestellte Codes, Zertifikate und Kalender-Links ungültig, und gespeicherte Slack-Tokens müssen neu eingegeben werden.

## Links

- [Repository auf GitHub](https://github.com/DeutscheModelUnitedNations/munify-delegator)
- [`.env.example`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/.env.example) mit allen Variablen und der Logto-Anleitung
- [`src/env.ts`](https://github.com/DeutscheModelUnitedNations/munify-delegator/blob/main/src/env.ts), wo jede Variable geprüft wird
- [Handbuch in der App](https://delegator.munify.cloud/docs)
- Lieber nicht selbst hosten? Schreib an [support@munify.cloud](mailto:support@munify.cloud).

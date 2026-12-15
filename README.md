# Tabs — Guitar Songbook with Chord Transposition

[![CI](https://github.com/polyglotarist/tabs/actions/workflows/ci.yml/badge.svg)](https://github.com/polyglotarist/tabs/actions/workflows/ci.yml)

A full-stack songbook: a Spring Boot REST API and a React front end for chord charts. Browse and search songs, read chords placed over the lyrics with chord diagrams, transpose to any key with one click, auto-scroll while you play, and add or edit songs with a live preview.

## Tech Stack
- **Front end:** React 19, TypeScript, Vite, React Router, TanStack Query, Tailwind CSS, Vitest + Testing Library
- Java 21, Spring Boot 4.1.1, Spring Data JPA, Spring Web
- PostgreSQL 16 (Dockerized for local dev)
- Flyway for versioned schema migrations
- JUnit 5 + AssertJ for testing, JaCoCo for coverage
- Swagger/OpenAPI for live API documentation
- GitHub Actions for CI

## Key Feature: Chord Transposition
The standout piece of this project is `TransposeService` — a chromatic-scale transposition engine that:
- Shifts any chord up or down by semitones, with correct wraparound (e.g. `B` + 2 semitones → `C#`)
- Supports both sharp and flat spelling (`F#` vs `Gb`)
- Handles slash chords (`D/F#` → `E/G#`)
- Preserves chord quality (`Em7`, `Cmaj7`, `Bsus4`, etc.)
- Handles enharmonic spellings (`Cb`, `E#`) and transposes the song key too
- Is covered by 23 unit tests, including parameterized edge-case tests for chromatic wraparound

## Front end
| Page | What it does |
|------|--------------|
| Songbook (`/`) | Search by title or artist, filter by difficulty, song cards with key, tempo and chords used |
| Song (`/songs/:id`) | Chords over lyrics, transpose ±semitones (server-side), sharps/flats, text size, auto-scroll, SVG chord diagrams |
| Editor (`/songs/new`, `/songs/:id/edit`) | Form with live chord-chart preview and field errors from the API; create an artist inline |
| Artists (`/artists`, `/artists/:id`) | Artist list with song counts, add artist, artist page with their songs |

In production the React build is bundled into the Spring Boot jar, so one container serves both the app and `/api`.

## Running Locally
**Everything in Docker** (app + PostgreSQL):
```bash
docker compose up --build          # http://localhost:8080
DB_PORT=5433 docker compose up --build   # if another Postgres already uses 5432
```

**App from the IDE or terminal**, database in Docker:
```bash
docker compose up -d db
./mvnw spring-boot:run             # API on :8080, "local" profile: SQL logging on
cd frontend && npm install && npm run dev   # React on http://localhost:5173, proxies /api to :8080
```

**Front-end checks:** `cd frontend && npm run lint && npm run typecheck && npm test`

- API docs: `http://localhost:8080/swagger-ui.html`
- Health: `http://localhost:8080/actuator/health`

**Profiles:** `local` (default) logs SQL; `prod` (set in the Docker image) reads `DB_URL`, `DB_USERNAME`, `DB_PASSWORD` and `APP_JWT_SECRET` (a base64 key of 32+ bytes: `openssl rand -base64 32`) from the environment with no defaults.

## Starter songbook
A new database comes with more than 50 songs to play with: gypsy jazz and jazz standards (Django Reinhardt, Duke Ellington, Louis Armstrong), blues (Bessie Smith, Mississippi John Hurt, Lead Belly), and folk and Americana (Woody Guthrie, the Carter Family, Bob Dylan). They're filed under a well-known player of the song; the last line of each credits who wrote it.

- **Copyright:** every song in `V9__starter_songbook.sql` is traditional or was published in the US in 1930 or earlier, so its words and music are in the US public domain. Other countries may differ. Another year of songs is freed every January 1.
- **Chord diagrams:** about 200 shapes, with jazz chords (6, 7, maj7, m7, m6, 9, dim7, m7b5, sus4, aug) in every key. A test checks that every starter song has all its diagrams in all 12 keys.

## Public demo (Render + Neon)
**Live:** https://tabs-demo-qqge.onrender.com (the first visit can take about a minute while it wakes up)

The `demo` profile makes a link that is safe to share, hosted free: the Docker image on [Render](https://render.com), the database on [Neon](https://neon.tech).

| Guardrail | How |
|---|---|
| Public-domain songs only | `db/demo/R__demo_songbook.sql` removes the three sample songs that are under copyright |
| One-tap sign-in | A shared demo account on the sign-in page, so visitors can try adding and editing |
| Daily reset | Once the data is 24 h old (`APP_DEMO_RESET_AFTER`), every table is dropped and the sample songs come back. Checked at start-up and hourly, because free hosts sleep when idle |
| Banner | Every page says it's a demo and when it resets |

**Set it up (once)**
1. **Neon:** *New project* `tabs`, Postgres 16, region **AWS US East 1 (N. Virginia)**. Give it a project of its own: the reset drops every table in its database. Use the host **without** `-pooler`.
2. **Render:** *New* → *Blueprint* → pick this repo. Render reads `render.yaml` and asks for `DB_HOST`, `DB_NAME`, `DB_USERNAME` and `DB_PASSWORD`. *Apply*.

Every merge to `main` redeploys. The free app sleeps after 15 minutes without visitors, and the next visit waits about a minute while it wakes.

## API Overview
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/songs` | List/search songs by title or artist |
| GET | `/api/songs/{id}` | Get a song |
| POST | `/api/songs` | Create a song 🔒 |
| PUT | `/api/songs/{id}` | Update a song 🔒 |
| DELETE | `/api/songs/{id}` | Delete a song 🔒 |
| GET | `/api/songs/{id}/transpose?semitones=2&useFlats=false` | Transpose a song's chords |
| GET/POST/PUT/DELETE | `/api/artists...` | Same CRUD pattern for artists (writes 🔒) |
| GET | `/api/artists/{id}/songs` | Songs by one artist |
| GET | `/api/chords?names=G,Em7,C` | Chord diagrams (frets and fingers); omit `names` for all |
| POST | `/api/auth/register` | Create an account (`email`, `password` ≥ 8 chars, `displayName`) and sign in |
| POST | `/api/auth/login` | Sign in; returns `{ token, expiresInSeconds, user }` |
| GET | `/api/auth/me` | The signed-in user 🔒 |

**Sign-in:** reading and transposing are public. 🔒 endpoints need `Authorization: Bearer <token>` from register or login (an HS256 JWT valid for 12 hours); without one they return `401`. Passwords are stored as BCrypt hashes. In the web app, the New song, Edit and Delete controls appear only after signing in.

Errors use RFC 9457 problem responses: `404` for a missing id, `400` with an `errors` map for invalid input, `409` for a duplicate artist or deleting an artist that still has songs.
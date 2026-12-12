# datenight constitution

## Core principles

### Muse drives the week through a stable API

Meta's Muse runs the weekly routine on WhatsApp and books the Idea the Owner picks; the app never messages anyone or books by itself (ADR 0001). `/api/muse/*` is a contract, so change it additively, and update `src/server/brief.server.ts` when the routine changes.

### Public repo, private people

Only the Owner is named. The Partner's details and the home position live in Vault and reach the code as settings through `dateNightSettings()`. Tests, fixtures, the Muse brief and every page outside sign-in use made-up or role names.

### The glossary rules are invariants

The words and rules in GLOSSARY.md bind every plan: a Repeat is never offered, a Pass is final, at most one Splurge is booked each calendar month, and a Date evening is never a Thursday. A Past date counts only once the Owner confirms it (ADR 0006).

### Rules are pure and tested first

`src/domain/` holds the rules (repeats, ranking, the Date evening, history, photos, iCalendar) with no database and no I/O. A rule change starts with a failing `bun test` there.

### Outside calls go through `Deps`

The calendar, TripIt, geocoding, page fetches and the link reader are reached only through `Deps` in `src/server/deps.server.ts`. Server tests pass a fake `Deps`, so no test reaches a live site. Every setting is optional: a missing one throws `NotConfigured` and the page or job says what is not set up.

### The Partner learns only from the Surprise hold

The Surprise hold carries the time, the rough area and the dress code, never the venue, a booking reference or a link (ADR 0007).

Working rules for agents live in AGENTS.md; this file holds only what a plan for this repo must respect.

**Version**: 1.0.0 | **Ratified**: 2026-12-12 | **Last Amended**: 2026-12-12

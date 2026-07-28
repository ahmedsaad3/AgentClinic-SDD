# Requirements — Phase 1: Scaffold

## Scope

Set up the complete project skeleton: Express + TypeScript server, EJS templating, SQLite database with auto-seeding. Deliver a runnable app with a minimal AgentClinic home page that serves as the clinic's public-facing welcome and navigation hub.

## Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Project structure | Standard Express layout (`src/routes/`, `src/views/`, `src/models/`, `src/public/`) | Flat, familiar, easy for students to navigate |
| Home page | Minimal AgentClinic welcome page | Shows clinic name, tagline, welcome message, and navigation to all sections; not data-driven yet |
| DB initialization | Auto-seed on first run | No extra commands needed for demo — just `npm run dev` and it works |
| Database library | `better-sqlite3` | Synchronous API, zero-config, perfect for a demo/student project |
| Templating | EJS | Server-rendered HTML, no client-side JS framework needed |
| Testing framework | Vitest | Fast TypeScript-native test runner, compatible with Node.js |
| Styling | CSS (responsive) | Mobile-first responsive design with media queries; no frameworks needed |

## Context

- This is Phase 1 of 6. It produces a scaffold that Phases 2–6 build upon.
- Target audience: course students and conference demo attendees. Everything must work with a single `npm run dev`.
- No authentication, no API endpoints yet — server-rendered pages only.
- The schema created in this phase will be used by all later phases (agents, ailments, therapies, appointments).

## Out of Scope

- Agent CRUD (Phase 3)
- Ailments & Therapies management (Phase 4)
- Appointment booking (Phase 5)
- Dashboard statistics (Phase 6)
- Any client-side JavaScript

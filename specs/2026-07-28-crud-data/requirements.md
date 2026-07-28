# Requirements — Phase 2: CRUD & Data

## Scope

Build the complete data layer and CRUD operations for the AgentClinic application. Define the SQLite schema for all four entities (agents, ailments, therapies, appointments), create seed data for demo purposes, build a full model layer, and deliver server-rendered pages for listing, viewing, and creating each entity. Link ailments to therapies (many-to-many) and provide a full appointment workflow (book, view calendar, complete, cancel).

Phase 2 is divided into four sub-iterations, each independently shippable:
- **2a**: Schema, seed data, and data access layer (models)
- **2b**: Agent CRUD (list, detail, create)
- **2c**: Ailments & Therapies CRUD (list, detail, create, cross-linking)
- **2d**: Appointments (calendar, book, complete, cancel)

## Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Sub-iteration order | Schema/seed first, then agents, then ailments/therapies, then appointments | Each builds on the previous; models must exist before views can consume them |
| Agent model fields | id, name, role, model, created_at | Minimal viable set — name, role (e.g. "Code Assistant"), model (e.g. "GPT-4") |
| Ailment model fields | id, name, description, severity (1–5), created_at | Severity as integer 1–5 for simple display; no complex scoring |
| Therapy model fields | id, name, description, duration_minutes, created_at | Duration in minutes for appointment scheduling context |
| Ailment–therapy link | Join table `ailment_therapies` (ailment_id, therapy_id) | Many-to-many: one ailment can be treated by multiple therapies, one therapy can treat multiple ailments |
| Appointment model fields | id, agent_id FK, therapy_id FK nullable, ailment_id FK nullable, scheduled_at, status, notes, created_at | Therapy and ailment are nullable — an appointment can be a general checkup without a specific therapy or ailment |
| Appointment statuses | scheduled, completed, cancelled | Simple three-state lifecycle; no complex workflow needed |
| Seed data | 3–5 agents, 4–6 ailments, 4–6 therapies, 3–5 appointments | Enough data to demonstrate all views without overwhelming |
| Form handling | Server-rendered EJS forms with POST/redirect | No client-side JS, follows Phase 1 conventions |
| Date display | Server-side formatting in EJS templates | No client-side date library needed |
| Appointment calendar | Simple date-grouped list (not a calendar grid widget) | Server-rendered, no JS calendar widget — keeps it simple |

## Context

- Builds on Phase 1 scaffold: Express server, EJS views, SQLite database already wired up
- All pages are server-rendered via EJS; no client-side JavaScript
- All navigation links from Phase 1 nav bar will now point to real pages instead of stubs
- The database schema from Phase 1 will be replaced (or extended) with the full Phase 2 schema
- Seed data replaces the Phase 1 demo seed if one existed
- Target audience: course students learning spec-driven development with AI coding agents, and conference demo attendees. Everything works with `npm run dev`.

## Out of Scope

- Dashboard statistics (Phase 3 — Dashboard Polish)
- Authentication or user accounts
- API endpoints (JSON responses) — Phase 2 is server-rendered HTML only
- Editing/updating existing agents, ailments, therapies (create + view only)
- Deleting records
- Client-side JavaScript of any kind
- Appointment conflict detection or scheduling logic

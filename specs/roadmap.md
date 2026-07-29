# Roadmap

Implementation proceeds in nano phases, each delivering a shippable increment.

## Phase 1 — Scaffold ✅

- Set up Express + TypeScript project structure
- Configure EJS view engine and static file serving
- Create a landing page with site navigation and responsive design
- Wire up SQLite database connection

## Phase 2 — CRUD & Data ✅

- Define the SQLite schema: agents, ailments, therapies, appointments
- Create seed data for demo purposes
- Build data access layer (models)
- List all agents (dashboard view)
- View agent details including ailments and appointment history
- Add new agents to the clinic
- List and create ailments
- List and create therapies
- Link therapies to ailments (which therapy treats which ailment)
- Book an appointment for an agent
- View appointment calendar
- Mark appointments as completed or cancelled

## Phase 3 — Dashboard Polish ✅

- Staff dashboard with overview stats
- Responsive, attractive styling per Steve's requirement
- Final polish and demo-ready state

## Phase 4 — Arabic Language Support ✅

- Internationalization (i18n) infrastructure with JSON translation files
- Full Arabic (العربية) translations for every page and UI element
- Right-to-left (RTL) layout with Arabic typography and mirrored UI
- Language toggle in nav bar with cookie persistence
- Zero-dependency approach — no third-party i18n libraries

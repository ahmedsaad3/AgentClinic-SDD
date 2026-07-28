# Roadmap

Implementation proceeds in nano phases, each delivering a shippable increment.

## Phase 1 — Scaffold ✅

- Set up Express + TypeScript project structure
- Configure EJS view engine and static file serving
- Create a landing page with site navigation and responsive design
- Wire up SQLite database connection

## Phase 2 — Data Model

- Define the SQLite schema: agents, ailments, therapies, appointments
- Create seed data for demo purposes
- Build data access layer (models)

## Phase 3 — Agents

- List all agents (dashboard view)
- View agent details including ailments and appointment history
- Add new agents to the clinic

## Phase 4 — Ailments & Therapies

- List and create ailments
- List and create therapies
- Link therapies to ailments (which therapy treats which ailment)

## Phase 5 — Appointments

- Book an appointment for an agent
- View appointment calendar
- Mark appointments as completed or cancelled

## Phase 6 — Dashboard Polish

- Staff dashboard with overview stats
- Responsive, attractive styling per Steve's requirement
- Final polish and demo-ready state

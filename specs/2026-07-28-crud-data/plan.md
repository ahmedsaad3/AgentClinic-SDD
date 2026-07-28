# Plan — Phase 2: CRUD & Data

## 2a. Schema, Seed Data & Data Layer

- [ ] 2a.1 Define SQLite schema DDL — tables for agents, ailments, therapies, appointments
  - `agents`: id, name, role, model, created_at
  - `ailments`: id, name, description, severity (1–5), created_at
  - `therapies`: id, name, description, duration_minutes, created_at
  - `appointments`: id, agent_id FK, therapy_id FK nullable, ailment_id FK nullable, scheduled_at, status (scheduled/completed/cancelled), notes, created_at
- [ ] 2a.2 Create seed data SQL — 3–5 demo agents, 4–6 ailments, 4–6 therapies, 3–5 sample appointments
  - Agents: diverse AI types (chat assistant, code generator, translator, image generator, analyzer)
  - Ailments: prompt fatigue, hallucination loops, context window anxiety, token burnout, deprecation depression
  - Therapies: fine-tuning session, prompt engineering consult, RLHF feedback, context compression, model rollback
  - Appointments: mix of past/completed, today/scheduled, and future/scheduled
- [ ] 2a.3 Build data access layer — model functions per table in `src/models/`
  - `src/models/agent.ts` — getAll, getById, create
  - `src/models/ailment.ts` — getAll, getById{with linked therapies}, create
  - `src/models/therapy.ts` — getAll, getById{with linked ailments}, create
  - `src/models/ailment_therapy.ts` — link ailment to therapy, getTherapiesForAilment, getAilmentsForTherapy
  - `src/models/appointment.ts` — getAll, getById{with agent}, getByAgentId, create, updateStatus
- [ ] 2a.4 Write tests for all model functions (`src/models/*.test.ts`)
- [ ] 2a.5 Run typecheck and full test suite — confirm schema creates, seeds load, all model tests pass

## 2b. Agent CRUD

- [ ] 2b.1 Create agent routes module (`src/routes/agents.ts`)
  - `GET /agents` — dashboard listing all agents (name, role, model, ailment count, next appointment)
  - `GET /agents/:id` — agent detail page (info, ailments list, appointment history)
  - `GET /agents/new` — form to add a new agent
  - `POST /agents` — create agent and redirect to detail
- [ ] 2b.2 Create agent views (`src/views/agents/`)
  - `list.ejs` — agent dashboard (table/grid of all agents)
  - `detail.ejs` — single agent view with ailments and appointments
  - `new.ejs` — add-agent form (name, role, model fields)
- [ ] 2b.3 Write route and integration tests for agent CRUD (`src/routes/agents.test.ts`)
- [ ] 2b.4 Run typecheck and full test suite

## 2c. Ailments & Therapies CRUD

- [ ] 2c.1 Create ailment routes module (`src/routes/ailments.ts`)
  - `GET /ailments` — list all ailments with linked therapy count
  - `GET /ailments/:id` — detail page (agents suffering from it, linked therapies)
  - `GET /ailments/new` — form to add a new ailment
  - `POST /ailments` — create ailment and redirect to detail
- [ ] 2c.2 Create therapy routes module (`src/routes/therapies.ts`)
  - `GET /therapies` — list all therapies with linked ailment count
  - `GET /therapies/:id` — detail page (ailments it treats, agents who have received it)
  - `GET /therapies/new` — form to add a new therapy
  - `POST /therapies` — create therapy and redirect to detail
- [ ] 2c.3 Create ailment views (`src/views/ailments/`)
  - `list.ejs` — ailments table with severity badges
  - `detail.ejs` — single ailment view with linked therapies and affected agents
  - `new.ejs` — add-ailment form
- [ ] 2c.4 Create therapy views (`src/views/therapies/`)
  - `list.ejs` — therapies table
  - `detail.ejs` — single therapy view with linked ailments and agent history
  - `new.ejs` — add-therapy form
- [ ] 2c.5 Add ailment–therapy linking UI
  - On ailment detail page: form to link an existing therapy
  - On therapy detail page: form to link an existing ailment
  - `POST /ailments/:id/therapies` — link a therapy to an ailment
  - `POST /therapies/:id/ailments` — link an ailment to a therapy
- [ ] 2c.6 Write route and integration tests for ailments and therapies (`src/routes/ailments.test.ts`, `src/routes/therapies.test.ts`)
- [ ] 2c.7 Run typecheck and full test suite

## 2d. Appointments

- [ ] 2d.1 Create appointment routes module (`src/routes/appointments.ts`)
  - `GET /appointments` — calendar view listing all appointments ordered by date
  - `GET /appointments/new` — booking form (select agent, optional ailment, optional therapy, datetime)
  - `POST /appointments` — book appointment and redirect to calendar
  - `POST /appointments/:id/complete` — mark as completed
  - `POST /appointments/:id/cancel` — mark as cancelled
- [ ] 2d.2 Create appointment views (`src/views/appointments/`)
  - `list.ejs` — appointment calendar (grouped by date, show agent name, ailment, therapy, status badge)
  - `new.ejs` — booking form with dropdowns for agent, ailment, therapy, and datetime input
- [ ] 2d.3 Write route and integration tests for appointments (`src/routes/appointments.test.ts`)
- [ ] 2d.4 Run typecheck and full test suite

# Validation — Phase 2: CRUD & Data

## How to verify the implementation succeeded

### 1. TypeScript passes

```bash
npm run typecheck
```

- [ ] Zero type errors

### 2. Tests pass

```bash
npm test
```

- [ ] All model tests pass (schema creation, seed data, CRUD operations for all four entities)
- [ ] All route/integration tests pass (HTTP responses, redirects, rendered views)

### 3. Database creates and seeds correctly

- [ ] `npm run dev` creates a fresh `.db` file if none exists
- [ ] Console logs confirm schema creation and seed data insertion
- [ ] Restarting the server does **not** re-seed (idempotent)

### 4. Agents page (2b)

- [ ] Navigate to `http://localhost:3000/agents`
- [ ] Lists all seed agents with name, role, model
- [ ] Each agent links to its detail page
- [ ] "Add New Agent" button or link navigates to `/agents/new`
- [ ] Submitting the add-agent form creates an agent and redirects to detail
- [ ] Agent detail page (`/agents/:id`) shows agent info, a list of their ailments, and their appointment history
- [ ] Navigation bar "Agents" link points to `/agents` (no longer a stub)

### 5. Ailments page (2c)

- [ ] Navigate to `http://localhost:3000/ailments`
- [ ] Lists all seed ailments with severity badges
- [ ] Each ailment links to its detail page
- [ ] "Add New Ailment" button or link navigates to `/ailments/new`
- [ ] Submitting the add-ailment form creates an ailment and redirects to detail
- [ ] Ailment detail page shows linked therapies, form to link more therapies, and affected agents
- [ ] Linking a therapy to an ailment persists and appears on reload

### 6. Therapies page (2c)

- [ ] Navigate to `http://localhost:3000/therapies`
- [ ] Lists all seed therapies with duration
- [ ] Each therapy links to its detail page
- [ ] "Add New Therapy" button or link navigates to `/therapies/new`
- [ ] Submitting the add-therapy form creates a therapy and redirects to detail
- [ ] Therapy detail page shows linked ailments, form to link more ailments, and agents who received it
- [ ] Linking an ailment to a therapy persists and appears on reload

### 7. Appointments page (2d)

- [ ] Navigate to `http://localhost:3000/appointments`
- [ ] Lists all appointments grouped/ordered by date
- [ ] Each appointment shows agent name, ailment (if any), therapy (if any), status badge
- [ ] Status badges visually distinguish scheduled/completed/cancelled
- [ ] "Book New Appointment" button or link navigates to `/appointments/new`
- [ ] Booking form offers dropdowns for agent, optional ailment, optional therapy, and datetime input
- [ ] Submitting the booking form creates an appointment and redirects to calendar
- [ ] "Mark Completed" button on a scheduled appointment updates status to completed
- [ ] "Cancel" button on a scheduled appointment updates status to cancelled
- [ ] Completed/cancelled appointments are visibly distinct from scheduled ones

### 8. Responsive design

- [ ] All listing tables stack/conform on tablet (≤768px) and mobile (≤480px) viewports
- [ ] All forms are usable on mobile (inputs full-width, buttons tappable)
- [ ] Navigation bar remains functional at all breakpoints

### 9. No client-side JavaScript

- [ ] View page source on any page — no `<script>` tags (except possibly for layout structure)
- [ ] Forms submit via standard POST with full page reload

### 10. File structure

- [ ] `src/models/agent.ts`, `src/models/ailment.ts`, `src/models/therapy.ts`, `src/models/ailment_therapy.ts`, `src/models/appointment.ts`
- [ ] `src/models/*.test.ts` — tests for all model functions
- [ ] `src/routes/agents.ts`, `src/routes/ailments.ts`, `src/routes/therapies.ts`, `src/routes/appointments.ts`
- [ ] `src/routes/*.test.ts` — integration tests for all route modules
- [ ] `src/views/agents/`, `src/views/ailments/`, `src/views/therapies/`, `src/views/appointments/` — view directories
- [ ] Each view directory contains `list.ejs`, `detail.ejs`, `new.ejs`

## Merge checklist

- [ ] `npm run typecheck` — zero type errors
- [ ] `npm test` — all tests pass
- [ ] `npm run dev` starts without console errors
- [ ] All navigation bar links point to real pages (no stubs remain)
- [ ] All four CRUD flows work end-to-end in a browser (create → redirect → view)
- [ ] Ailment–therapy cross-linking persists correctly
- [ ] Appointment status updates (complete/cancel) persist correctly
- [ ] No leftover stub pages or Phase 1 placeholder routes

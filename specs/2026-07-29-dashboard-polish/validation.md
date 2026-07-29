# Validation — Phase 3: Dashboard Polish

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

- [ ] All existing model and route tests still pass (no regressions from Phase 1/2)
- [ ] All new dashboard route tests pass
- [ ] All new design system tests pass (if any visual regression or snapshot tests exist)

### 3. Dashboard page (3a)

- [ ] Navigate to `http://localhost:3000/dashboard`
- [ ] Overview stat cards display correct counts for agents, ailments, therapies, appointments
- [ ] Severity distribution section shows a color-coded breakdown of severity levels 1–5 with agent counts per level
- [ ] Appointment stats section shows today's appointments, upcoming count, completed count, cancelled count
- [ ] Most common section shows top 5 ailments (by affected agent count) and top 5 therapies (by appointment count)
- [ ] Recent activity feed displays last 10 appointments in reverse chronological order, each showing agent name, ailment, therapy, status badge, and date
- [ ] Agent wellness summary shows a card per agent with name, role, model, ailment count, total appointments, and last appointment date
- [ ] Navigation bar includes "Dashboard" link pointing to `/dashboard`

### 4. Design system (3b)

- [ ] `src/public/design-system.css` exists and defines CSS custom properties for colors, typography, spacing, border-radius, and shadows
- [ ] Utility classes (`.card`, `.badge`, `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.stat-card`, `.section-title`, `.table-styled`) are defined and functional
- [ ] Design system is applied consistently across all pages — no page uses significantly different styles

### 5. Landing page (3b)

- [ ] Navigate to `http://localhost:3000/`
- [ ] Uses design system tokens (colors, fonts, spacing match other pages)
- [ ] Navigation bar is styled consistently with other pages
- [ ] Header, welcome message, and navigation are visually polished

### 6. Agent pages (3b)

- [ ] Navigate to `http://localhost:3000/agents`
- [ ] Table is styled using design system (`.table-styled` or equivalent)
- [ ] Agent detail page uses card layout pattern
- [ ] Add-agent form uses styled inputs and buttons

### 7. Ailment pages (3b)

- [ ] Navigate to `http://localhost:3000/ailments`
- [ ] Severity badges use distinct design system colors per level (1–5)
- [ ] Table is styled consistently
- [ ] Link-therapy form is styled consistently

### 8. Therapy pages (3b)

- [ ] Navigate to `http://localhost:3000/therapies`
- [ ] Duration badges are styled consistently
- [ ] Table is styled consistently
- [ ] Link-ailment form is styled consistently

### 9. Appointment pages (3b)

- [ ] Navigate to `http://localhost:3000/appointments`
- [ ] Status badges use distinct colors: scheduled, completed, cancelled
- [ ] Calendar list is styled consistently
- [ ] Booking form is styled consistently

### 10. Responsive design (3c)

- [ ] Dashboard stat cards stack on tablet viewport (≤768px) — single row becomes wrapped
- [ ] Agent wellness cards reflow to single column on mobile (≤480px)
- [ ] All tables are scrollable or reflow on mobile — no horizontal overflow
- [ ] All forms are usable on mobile — inputs full-width, buttons tappable
- [ ] Navigation bar remains functional at all breakpoints

### 11. No regressions (3c)

- [ ] All Phase 2 CRUD operations still work (create agent, view detail, link therapy to ailment, book appointment, complete/cancel appointment)
- [ ] Dashboard stats accurately reflect CRUD operations made during the session
- [ ] `npm run dev` starts without console errors or warnings
- [ ] No stale or stub pages remain — every nav link leads to a real page

### 12. No client-side JavaScript

- [ ] View page source on any page — no `<script>` tags
- [ ] All interactions are via standard POST with full page reload
- [ ] Dashboard stats are computed server-side, no JS data fetching

### 13. File structure

- [ ] `src/routes/dashboard.ts` — dashboard route module
- [ ] `src/routes/dashboard.test.ts` — dashboard route tests
- [ ] `src/views/dashboard/index.ejs` — dashboard view
- [ ] `src/public/design-system.css` — design system tokens and utility classes
- [ ] `src/models/` — dashboard query functions (may be in `db.ts` or a new `dashboard.ts` model)

## Merge checklist

- [ ] `npm run typecheck` — zero type errors
- [ ] `npm test` — all tests pass
- [ ] `npm run dev` starts without console errors
- [ ] Dashboard at `/dashboard` shows all six stat sections with accurate data
- [ ] Design system is applied consistently across all pages
- [ ] All navigation bar links work and include Dashboard
- [ ] Full end-to-end walkthrough: create agent → link ailment to therapy → book appointment → complete it → verify dashboard stats updated
- [ ] Responsive design works at ≤768px and ≤480px viewports
- [ ] No leftover stub pages from Phase 1
- [ ] No `<script>` tags anywhere in rendered HTML

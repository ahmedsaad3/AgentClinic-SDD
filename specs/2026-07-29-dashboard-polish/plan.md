# Plan — Phase 3: Dashboard Polish

## 3a. Staff Dashboard Page

- [ ] 3a.1 Create dashboard route module (`src/routes/dashboard.ts`)
  - `GET /dashboard` — renders staff dashboard with all overview stats
- [ ] 3a.2 Build dashboard data queries in models
  - Total counts: agent count, ailment count, therapy count, appointment count
  - Appointment stats: today's appointments, upcoming (future), completed, cancelled ratios
  - Severity distribution: count of agents at each ailment severity level (1–5)
  - Most common ailments: top 5 by number of agents suffering from them
  - Most common therapies: top 5 by number of appointments using them
  - Recent activity: last 10 appointments with agent name, ailment, therapy, status, date
  - Agent wellness scores: per-agent summary (name, role, model, ailment count, total appointments, last appointment date)
- [ ] 3a.3 Create dashboard view (`src/views/dashboard/index.ejs`)
  - Overview stat cards row (total agents, ailments, therapies, appointments)
  - Severity distribution section — color-coded severity breakdown (levels 1–5)
  - Appointment stats section — today, upcoming, completed, cancelled counts
  - Most common section — top 5 ailments and top 5 therapies side by side
  - Recent activity feed — last 10 appointments with status badges
  - Agent wellness summary — per-agent cards grid
- [ ] 3a.4 Register dashboard route in `src/server.ts` and mount at `/dashboard`
- [ ] 3a.5 Write route and integration tests for dashboard (`src/routes/dashboard.test.ts`)
- [ ] 3a.6 Run typecheck and full test suite

## 3b. Custom Design System

- [ ] 3b.1 Create design system CSS file (`src/public/design-system.css`)
  - CSS custom properties for:
    - Color palette: primary, secondary, accent, success, warning, danger, neutral tones, background, text
    - Typography: font family, size scale (sm, base, lg, xl, 2xl, 3xl), weight scale
    - Spacing: 0.25rem–4rem scale as CSS variables
    - Border radius: sm, md, lg tokens
    - Shadow: sm, md, lg tokens
  - Utility classes: `.card`, `.badge`, `.btn`, `.btn-primary`, `.btn-secondary`, `.btn-danger`, `.stat-card`, `.section-title`, `.table-styled`
- [ ] 3b.2 Update layout partials to use design system tokens
  - `src/views/partials/head.ejs` — link to `design-system.css`
  - `src/views/partials/header.ejs` — apply design system colors and typography
  - `src/views/partials/nav.ejs` — add Dashboard link, style with design system
  - `src/views/partials/footer.ejs` — apply design system tokens
- [ ] 3b.3 Apply design system to landing page (`src/views/index.ejs`)
- [ ] 3b.4 Apply design system to agent views (`src/views/agents/*.ejs`)
  - Styled table for agent list, card layout for agent detail, styled form for new agent
- [ ] 3b.5 Apply design system to ailment views (`src/views/ailments/*.ejs`)
  - Severity badges using design system colors, styled table, styled forms
- [ ] 3b.6 Apply design system to therapy views (`src/views/therapies/*.ejs`)
  - Duration badges, styled table, styled forms
- [ ] 3b.7 Apply design system to appointment views (`src/views/appointments/*.ejs`)
  - Status badges (scheduled/completed/cancelled) with distinct colors, calendar list styling
- [ ] 3b.8 Refactor `src/public/style.css` to import or build on design system tokens, removing duplicated style rules
- [ ] 3b.9 Run typecheck and full test suite — confirm all pages still render correctly after restyle

## 3c. Final Polish & Demo-Ready

- [ ] 3c.1 Responsive refinements — ensure dashboard stat cards stack on tablet (≤768px) and mobile (≤480px), agent wellness cards reflow to single column on mobile
- [ ] 3c.2 Audit all pages for consistent spacing, alignment, and visual hierarchy
- [ ] 3c.3 Verify all navigation links work (Home, Agents, Ailments, Therapies, Appointments, Dashboard)
- [ ] 3c.4 Ensure no console errors or warnings on `npm run dev` startup
- [ ] 3c.5 Ensure no stale/stub pages remain from Phase 1 or 2
- [ ] 3c.6 Full end-to-end walkthrough: browse all pages, create a new agent, link ailment to therapy, book an appointment, complete/cancel it, return to dashboard and verify stats reflect changes
- [ ] 3c.7 Run typecheck and full test suite — zero errors

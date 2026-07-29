# Requirements — Phase 3: Dashboard Polish

## Scope

Deliver a polished, demo-ready AgentClinic application. Phase 3 adds a staff dashboard with overview statistics, a custom design system for consistent visual polish across all pages, and the final round of polish needed to present the app at conferences or course demos. The existing landing page (`/`) is preserved as the public-facing welcome hub, while a new `/dashboard` route becomes the staff operations center.

Phase 3 is divided into three sub-iterations:

- **3a**: Staff dashboard page with full overview stats
- **3b**: Custom design system (color palette, typography, spacing, component patterns) applied site-wide
- **3c**: Final polish — responsive refinements, nav updates, demo-ready state

## Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Dashboard location | New `/dashboard` route; keep landing page at `/` | Landing page stays as the clinic's public welcome; `/dashboard` is the staff operations hub |
| Dashboard stats | Total counts, appointment stats, severity distribution, most common ailments/therapies, recent activity feed, agent wellness scores | Comprehensive overview — gives staff a full snapshot of clinic operations in one view |
| Severity distribution | Color-coded bar or section per severity level (1–5) showing agent count at each level | Visual at-a-glance summary of clinic-wide ailment severity |
| Most common lists | Top 5 ailments (by agent count) and top 5 therapies (by appointment count) | Surfaces trends without overwhelming |
| Recent activity feed | Last 10 appointments in reverse chronological order with status badges | Staff can see latest clinic activity at a glance |
| Agent wellness scores | Per-agent summary card: name, role, model, ailment count, total appointments, last appointment date | Quick health check on each agent in the clinic |
| Design system | Custom CSS design system — color palette, typography scale, spacing scale, component patterns | Consistent, attractive visual language across all pages; no CSS framework dependency |
| Styling approach | Vanilla CSS with CSS custom properties (variables) for the design system tokens | Keeps Phase 1/2 conventions (no frameworks), but adds systematic token-based styling |
| Page updates | All existing pages (agents, ailments, therapies, appointments, landing) get design system applied | Consistent look and feel across the entire app |
| Nav bar update | Add "Dashboard" link to main navigation | Dashboard is a first-class section alongside existing nav items |

## Context

- Builds on Phase 2 CRUD & Data: all data models, routes, and views exist and work
- Builds on Phase 1 Scaffold: Express server, EJS templating, CSS foundation
- All pages remain server-rendered via EJS; no client-side JavaScript
- Dashboard stats are computed server-side from the existing SQLite database — no additional data or schema changes needed
- Target audience: course students learning spec-driven development with AI coding agents, and conference demo attendees. Everything works with `npm run dev`.
- The design system tokens should be defined in a shared CSS file (e.g. `src/public/design-system.css`) that all views can reference
- Existing `src/public/style.css` should be refactored (not duplicated) to use design system tokens

## Out of Scope

- Charts, graphs, or data visualization libraries (no Chart.js, D3, etc.) — stats are HTML/CSS-only
- Authentication or user accounts
- API endpoints (JSON responses)
- Editing/updating existing records
- Deleting records
- Client-side JavaScript of any kind (no live refresh, no interactive charts)
- Any new database tables or schema changes
- Dark/light mode toggle (single polished theme only)

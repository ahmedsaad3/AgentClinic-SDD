# Validation — Phase 1: Scaffold

## How to verify the implementation succeeded

### 1. Project boots

```bash
npm install
npm run dev
```

- [ ] Server starts on port 3000 without errors
- [ ] Console logs confirmation message with port number

### 2. Home page renders

- [ ] Navigate to `http://localhost:3000/`
- [ ] Displays clinic name ("AgentClinic") and a tagline in the page header
- [ ] Welcome message describes the clinic's purpose (a wellbeing clinic for AI agents)
- [ ] Site navigation bar is visible with links: Home, Agents, Ailments, Therapies, Appointments
- [ ] Navigation links point to their respective routes (`/`, `/agents`, `/ailments`, `/therapies`, `/appointments`)
- [ ] CSS is served and applied (navigation bar styled, page has visual hierarchy)
- [ ] Layout is responsive — navigation stacks vertically on mobile (≤480px), header/margin/padding shrink on tablet (≤768px) and mobile

### 3. Database creates and seeds

- [ ] On first `npm run dev`, a `.db` file is created in the project directory
- [ ] Console logs confirm schema creation and seed data insertion
- [ ] Restarting the server does **not** re-seed (idempotent)

### 4. TypeScript passes

```bash
npm run typecheck
```

- [ ] Zero type errors

### 5. Tests pass

```bash
npm test
```

- [ ] All tests pass

### 6. File structure matches plan

- [ ] `src/server.ts` — Express app entry
- [ ] `src/routes/` — route modules
- [ ] `src/views/layout.ejs` — main layout component composing three subcomponent files
- [ ] `src/views/partials/header.ejs` — header subcomponent (clinic name and tagline)
- [ ] `src/views/partials/main.ejs` — main content area subcomponent (slots in page content)
- [ ] `src/views/partials/footer.ejs` — footer subcomponent (copyright)
- [ ] `src/views/partials/head.ejs` — meta tags and CSS link
- [ ] `src/views/partials/nav.ejs` — site navigation bar
- [ ] `src/models/` — `db.ts` exporting the database connection
- [ ] `src/public/style.css` — stylesheet for layout, navigation, and content areas
- [ ] `tsconfig.json` — TypeScript configuration
- [ ] `package.json` — dependencies and scripts (including `test` and `test:watch`)
- [ ] `vitest.config.ts` — vitest configuration for TypeScript

## Merge checklist

- [ ] All above items pass
- [ ] No console errors or warnings on startup
- [ ] No leftover boilerplate or generated files from templates (e.g. Create React App artifacts)

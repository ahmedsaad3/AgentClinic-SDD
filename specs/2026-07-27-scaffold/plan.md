# Plan — Phase 1: Scaffold

## 1. Project Initialization

- [ ] 1.1 Initialize npm project and install dependencies
  - `express`, `better-sqlite3`, `ejs`, `typescript`, `tsx`, `@types/express`, `@types/better-sqlite3`, `@types/ejs`
- [ ] 1.2 Create `tsconfig.json` with strict mode, ESM or CommonJS output
- [ ] 1.3 Add npm scripts: `dev` (tsx watch), `build` (tsc), `start` (node), `typecheck` (tsc --noEmit), `test` (vitest run), `test:watch` (vitest)
- [ ] 1.4 Create directory layout: `src/routes/`, `src/views/`, `src/models/`, `src/public/`
- [ ] 1.5 Install vitest and create `vitest.config.ts` for TypeScript support

## 2. Express Server Setup

- [ ] 2.1 Create `src/server.ts` — configure Express app, bind to port
- [ ] 2.2 Enable JSON body parsing and URL-encoded form parsing

## 3. EJS View Engine & Static Files

- [ ] 3.1 Configure EJS as the view engine, with views in `src/views/`
- [ ] 3.2 Serve static files from `src/public/` (CSS, images)
- [x] 3.3 Create layout component (`src/views/layout.ejs`) that composes three subcomponent files: `partials/header.ejs`, `partials/main.ejs`, and `partials/footer.ejs`; plus auxiliary partials (`head.ejs`, `nav.ejs`)

## 4. Routes & Navigation

- [x] 4.1 Create landing route (`GET /`) rendering `src/views/layout.ejs` with `src/views/index.ejs` as content
- [ ] 4.2 Add stub routes for `/agents`, `/ailments`, `/therapies`, `/appointments` (placeholder pages for future phases)
- [ ] 4.3 Build site navigation partial (`src/views/partials/nav.ejs`) with links to all sections

## 5. Minimal AgentClinic Home Page

- [x] 5.1 Create `src/views/index.ejs` as content template — clinic welcome message. Rendered inside `layout.ejs`
- [ ] 5.2 Use layout partials (head.ejs, header.ejs, footer.ejs) from Task 3.3
- [x] 5.3 Add responsive CSS in `src/public/style.css` — uses media queries to adapt layout, header, navigation, main content, and footer for tablet (≤768px) and mobile (≤480px) viewports

## 6. SQLite Database

- [ ] 6.1 Create `src/models/db.ts` exporting a database connection singleton
- [ ] 6.2 On first run (empty DB), auto-create the schema (agents, ailments, therapies, appointments tables)
- [ ] 6.3 Seed demo data automatically on first run
- [ ] 6.4 Verify the database creates correctly and seeds load on startup

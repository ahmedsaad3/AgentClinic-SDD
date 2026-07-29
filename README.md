# AgentClinic

A web application for managing a clinic of AI agents — tracking their ailments, matching them to therapies, and scheduling appointments. Built with Express + TypeScript as a demonstration of **Specification-Driven Development (SDD)** with coding agents.

## Input from stakeholders

- Mary in engineering wants a reliable site with a popular stack based on TypeScript, giving agents and staff a dashboard for easy access.
- Susan in product has a set of features about agents and their ailments, therapies, and booking appointments.
- Steve in marketing wants an attractive site that works well with a modern browser.

## Specification-Driven Development (SDD)

This project follows **SDD** — a workflow where every feature phase is specified before a single line of code is written. A coding agent (like opencode or Claude Code) does the heavy lifting: reading the roadmap, writing specs, and implementing them phase by phase.

```
specs/
├── roadmap.md          ← ordered phases of work
├── mission.md          ← project purpose and constraints
├── tech-stack.md       ← tooling and architectural decisions
├── YYYY-MM-DD-slug/    ← one directory per phase
│   ├── plan.md         ← numbered task breakdown
│   ├── requirements.md ← scope, decisions, out-of-scope
│   └── validation.md   ← test/merge checklist
```

### The workflow in 4 steps

**1. Plan the next phase (`/feature-spec`)**

Tell the coding agent to load the `feature-spec` skill. It reads `specs/roadmap.md`, finds the next unchecked phase, creates a git branch, and asks you 3 clarifying questions about scope, technical decisions, and validation. From your answers it writes `plan.md`, `requirements.md`, and `validation.md` in a dated spec directory.

**2. Implement**

The coding agent follows `plan.md` task-by-task, using `requirements.md` for decisions and context. Each task group is a shippable increment — tests, models, routes, views — consistent with the project's existing conventions and tech stack.

**3. Validate**

Run `validation.md`'s checklist (e.g. `npm run typecheck`, `npm test`, `npm run dev`). The coding agent fixes issues and re-verifies until everything passes. A clean validation means the phase is done.

**4. Merge & update the changelog (`/update-changelog`)**

Load the `update-changelog` skill. The agent examines commits since the last changelog entry and prepends a dated summary to `CHANGELOG.md`. Mark the phase as complete in `specs/roadmap.md` (add a ✅), then merge and delete the branch.

### Why SDD?

- **Specs are the single source of truth.** Stakeholders, reviewers, and agents all read the same documents.
- **Agents stay on rails.** A precise plan prevents wandering — the agent implements what's specified, nothing more.
- **Every phase is mergeable.** Validation gates guarantee the branch is production-ready before it hits main.
- **Handoff is trivial.** The spec directory is a self-contained brief; any agent can pick up the next phase.

## Current phases

| Phase | Status |
|-------|--------|
| Phase 1 — Scaffold | ✅ |
| Phase 2 — CRUD & Data | ✅ |
| Phase 3 — Dashboard Polish | ✅ |
| Phase 4 — Arabic Language Support | ✅ |

## Getting started

```bash
npm install
npm run dev        # starts at http://localhost:3000
npm run typecheck  # verify TypeScript
npm test           # run the test suite
```

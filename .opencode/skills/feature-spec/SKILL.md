---
name: feature-spec
description: Create a feature spec from the roadmap. Finds the next uncompleted phase in specs/roadmap.md, creates a git branch, and asks the user 3 key questions before writing plan.md, requirements.md, and validation.md to a new specs/YYYY-MM-DD-feature-name/ directory.
---

## What I do

I turn the next roadmap phase into a ready-to-implement feature spec. I read `specs/roadmap.md` to find the first phase without a ✅, create a branch for it, then ask you three clarifying questions before writing any files. After you answer, I scaffold the three spec documents under `specs/YYYY-MM-DD-feature-name/`.

## Workflow

### Step 1: Find the next phase

Read `specs/roadmap.md`. Look for the first `## Phase` heading whose content does NOT contain a `✅`. Parse out:
- The phase number and title (e.g. "Phase 4 — Arabic Language Support")
- The bulleted checklist of tasks

### Step 2: Create a branch

Derive a kebab-case slug from the phase title (e.g. `arabic-language-support`). Prepend today's date: `YYYY-MM-DD-slug`. Create and switch to that branch with `git checkout -b`.

### Step 3: Ask the user (grouped)

Use the `AskUserQuestion` tool with **all 3 questions in one call**, grouped together. The questions are:

1. **Scope & boundaries** — What exactly is in scope? Any edges to avoid? Any specific out-of-scope items beyond what the roadmap checklist says?

2. **Technical decisions** — Any constraints on implementation approach? Preferred patterns, libraries, or architectural choices? Any conventions from `specs/mission.md` or `specs/tech-stack.md` that should be emphasized or overridden for this phase?

3. **Validation criteria** — What does "done and mergeable" look like? Specific tests, manual checks, edge cases, or acceptance criteria you want called out?

### Step 4: Write the spec documents

After the user answers, read `specs/mission.md` and `specs/tech-stack.md` for project-wide guidance. Then create:

```
specs/YYYY-MM-DD-slug/
├── plan.md          — numbered task groups with checkboxes
├── requirements.md  — scope, decisions table, context, out of scope
└── validation.md    — checklist of verifications + merge checklist
```

### File templates

#### plan.md

```markdown
# Plan — Phase N: Title

## Na. First task group

- [ ] Na.1 Task description
- [ ] Na.2 Task description

## Nb. Second task group

- [ ] Nb.1 Task description
```

- Use the phase's number/letter scheme consistently (e.g. Phase 4 → 4a, 4b, 4c)
- Break the roadmap checklist into logical sub-iteration groups
- Each group gets a heading and numbered checkboxes
- Include a final "Verification" group for end-to-end checks

#### requirements.md

```markdown
# Requirements — Phase N: Title

## Scope

<2-3 paragraphs summarizing what's being built, broken into sub-iterations>

## Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| ...      | ...    | ...       |

## Context

- Bulleted list of how this phase builds on prior phases
- Target audience, constraints, non-functional requirements

## Out of Scope

- Bulleted list of what's explicitly NOT included
```

- The Decisions table is the most important part — capture every architectural, pattern, and library choice
- Context should reference prior phases and explain the starting state

#### validation.md

```markdown
# Validation — Phase N: Title

## How to verify the implementation succeeded

### 1. Section name

```bash
command
```

- [ ] Checkbox criteria

### 2. Section name

...

## Merge checklist

- [ ] npm run typecheck — zero type errors
- [ ] npm test — all tests pass
- [ ] npm run dev starts without console errors
- [ ] <additional merge criteria>
```

- Group verifications by concern (tests, UI, API, performance, etc.)
- Include exact commands the reviewer should run
- The merge checklist is a final gate — it must cover everything needed before merging

## Important rules

- **Ask before writing.** Never skip Step 3. Group all 3 questions in one `AskUserQuestion` call.
- **Read the guidance files.** Always read `specs/mission.md` and `specs/tech-stack.md` before generating the documents.
- **Derive from the roadmap.** Phase title, task list, and numbering come from `specs/roadmap.md`. Don't invent new tasks unless the user adds them in Step 3.
- **Set today's date.** The directory prefix should be the current date in `YYYY-MM-DD` format.
- **Match existing style.** Look at previous spec directories for tone and level of detail. Be as thorough as Phase 4's spec.

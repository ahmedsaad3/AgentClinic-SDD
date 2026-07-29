---
name: update-changelog
description: Update CHANGELOG.md by examining git commits since the last recorded date, grouping them by date, and prepending new entries. Invoke manually before merging a feature branch.
---

## What I do

I keep `CHANGELOG.md` in sync with the git history. I find commits since the last recorded date, group them by date, and prepend new dated headings and bullet points. If no changelog exists yet, I build one from scratch from the full commit history.

## Workflow

### Step 1: Determine the cutoff date

Read `CHANGELOG.md` and find the most recent `## YYYY-MM-DD` heading. This is the last recorded date.

If `CHANGELOG.md` does not exist, use the date of the first commit in the repo:
```bash
git log --reverse --format="%ad" --date=short | head -1
```

### Step 2: Get commits since the cutoff

```bash
git log --format="%ad %s" --date=short --after="<CUTOFF_DATE>" --reverse
```

The `--after` date should be the day **before** the last recorded date so new commits on that same date are also picked up.

If commits from the last recorded date already appear in the changelog, use `--after="<CUTOFF_DATE>"` to exclude them. If you find duplicate entries are possible, use `--after="<CUTOFF_DATE> 23:59:59"` to be safe.

### Step 3: Group commits by date and rewording

Group the commits by date. For each date:
- Strip conventional commit prefixes: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`, `style:`, `perf:`, `ci:`, `build:`
- Capitalize the first letter of the remaining message
- Reword for clarity: turn imperative technical messages into concise past-tense change descriptions. Example: `feat: add responsive CSS with media queries` → `Add responsive CSS with media queries`

### Step 4: Write changelog entries

If `CHANGELOG.md` exists:
- If the most recent date heading matches a new entry's date, insert the new bullets under that existing heading (above any existing bullets for that date).
- If a date heading is new, insert a new `## YYYY-MM-DD` section at the top (after `# Changelog` and a blank line).
- Preserve all existing content below the section being inserted into.

If `CHANGELOG.md` does not exist:
- Create it with `# Changelog` as the first line, followed by a blank line, then dated sections for all commits.

### Step 5: Final format

Ensure the file follows this exact format:

```markdown
# Changelog

## YYYY-MM-DD

- Entry one
- Entry two

## YYYY-MM-DD

- Older entry
```

- One blank line between the `# Changelog` heading and the first date section
- One blank line between date sections
- No trailing blank lines

## Rules

- **Strip git prefixes** — `feat:` and similar prefixes must be removed from bullet text.
- **Capitalize bullets** — Each bullet starts with a capital letter.
- **Past tense** — Write bullets in the imperative/add style matching the existing changelog: "Add X", "Fix Y", "Implement Z".
- **No duplicates** — Check that a bullet for a commit isn't already in the changelog before adding it.
- **Respect existing content** — Never modify or remove existing bullets or date sections. Only prepend or insert new content at the top.

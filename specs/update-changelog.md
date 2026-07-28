# Skill: Update Changelog

## Purpose

Keep `CHANGELOG.md` up to date by examining git commits since the last entry and grouping them by date.

## When to invoke

Run this skill before merging a feature branch to ensure the changelog reflects all work.

## Instructions

1. Read `CHANGELOG.md` to find the most recent date heading (e.g. `## 2026-07-28`).
2. Extract the newest date already recorded. If no changelog exists, use the date of the first commit in the repo.
3. Run `git log --format="%ad %s" --date=short --after="<LAST_RECORDED_DATE>" --reverse` to get commits since that date, inclusive.
4. Group commits by date. For each date, add a `## YYYY-MM-DD` heading (if not already present) followed by bullet points — one per commit, using the commit subject line.
5. Review and reword bullet points to be clear, concise change descriptions. Remove git prefixes like `feat:`, `fix:` etc.
6. If the latest date heading already exists in the changelog, prepend new bullets under it rather than creating a duplicate heading.
7. Insert new entries at the top of the file, after the `# Changelog` heading.

## Example

Given these commits since 2026-07-27:
```
2026-07-28 feat: add responsive CSS with media queries
2026-07-28 fix: correct nav link on mobile
```

The changelog would be updated to:
```
# Changelog

## 2026-07-28

- Add responsive CSS with media queries
- Correct nav link on mobile

## 2026-07-27

- ...
```

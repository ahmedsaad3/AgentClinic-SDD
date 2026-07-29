# Requirements — Phase 4: Arabic Language Support

## Scope

Deliver full Arabic language support across the entire AgentClinic application. Phase 4 adds a lightweight internationalization (i18n) system so all server-rendered pages can be viewed in Arabic (العربية), with proper right-to-left (RTL) layout, Arabic typography, and mirrored UI direction. English remains the default and fallback language.

Phase 4 is divided into three sub-iterations:

- **4a**: i18n infrastructure — translation file structure, locale detection middleware, `t()` helper for EJS templates
- **4b**: Arabic translations — translate every user-facing string in all pages (landing, agents, ailments, therapies, appointments, dashboard, nav, footer, labels, buttons, form placeholders, statuses, severity labels, date formatting)
- **4c**: RTL & Arabic styling — semantic RTL direction, Arabic-friendly typography, RTL-aware CSS utilities, mirrored layout for all components

## Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Locale detection | Query parameter `?lang=ar` with cookie persistence | Simplest server-rendered approach — no URL restructuring needed; cookie remembers the choice across visits |
| Default language | English (en) | Existing codebase is English; English is the fallback when no `lang` param is set |
| Translation storage | JSON key-value files per locale (`locales/en.json`, `locales/ar.json`) | Simple, readable, easy to edit without a database or third-party service |
| Translation key naming | Flat dot-notation keys grouped by page (e.g., `nav.dashboard`, `agents.list.title`) | Organised and scannable — mirrors the view file structure |
| Template helper | `t(key, locale)` function passed to all EJS render calls via `res.locals` | Minimal API surface — every template gets access to translations without import boilerplate |
| RTL approach | `dir="rtl"` on `<html>` + CSS logical properties where needed | Native HTML `dir` handles text direction, list markers, table column order; CSS logical properties (e.g. `margin-inline-start`, `padding-inline-end`) handle spacing reversal |
| Arabic font | System font stack with a prominent Arabic typeface (`'Noto Naskh Arabic', 'Scheherazade New', 'Traditional Arabic', sans-serif`) | No external font dependency — system fonts are fast and available on most devices |
| Date formatting | `Intl.DateTimeFormat('ar-SA', ...)` for Arabic locale dates | Native JS API for Hijri-compatible and Gregorian Arabic date display |
| Number formatting | `Intl.NumberFormat` for Arabic-Indic numerals where appropriate | Native JS API — consistent with the locale |
| Layout mirroring | CSS `[dir="rtl"]` selectors in `design-system.css` to flip flex/grid directions, margins, paddings | Clean separation from the translation layer — RTL styling is purely CSS |
| Out-of-scope | No `Accept-Language` header parsing, no URL path prefix routing (`/ar/...`), no language-specific database content (seeds remain English), no RTL-aware custom components beyond what CSS logical properties handle | Keep it simple and demo-friendly |

## Context

- Builds on Phase 3 Dashboard Polish: all pages are styled, the design system exists in `src/public/design-system.css`
- Builds on Phase 2 CRUD & Data: all data models, routes, and views exist and work
- Builds on Phase 1 Scaffold: Express server, EJS templating, CSS foundation
- All pages remain server-rendered via EJS; no client-side JavaScript
- Database schema and seed data are unchanged — Arabic support is presentation-layer only
- The i18n system must not break existing English pages or tests
- Target audience: Arabic-speaking course students and conference demo attendees in MENA region
- Language toggle should appear in the site header/nav so users can switch at any time
- All existing tests should pass with English as the default; new tests cover Arabic rendering

## Out of Scope

- RTL for database-stored content (seed data and user-entered data remain in English)
- URL-path-based locale routing (e.g., `/ar/agents`)
- `Accept-Language` header negotiation
- Locale-specific number/date inputs in forms (forms stay Gregorian/English numerals)
- Translation of dynamically-generated content (status messages, error texts — these are covered by translation keys)
- Third-party i18n libraries (e.g., i18next) — keep it zero-dependency
- Multi-language SEO (hreflang tags, sitemaps)
- Language-specific database content or schema changes

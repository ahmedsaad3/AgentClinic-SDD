# Plan — Phase 4: Arabic Language Support

## 4a. i18n Infrastructure

- [ ] 4a.1 Create locale directory and translation files
  - `src/locales/en.json` — English translation keys (extracted from current hardcoded strings)
  - `src/locales/ar.json` — Arabic translation keys (placeholder Arabic text to be filled in 4b)
  - Key structure mirrors the view hierarchy: `nav.*`, `landing.*`, `agents.*`, `ailments.*`, `therapies.*`, `appointments.*`, `dashboard.*`, `common.*`
- [ ] 4a.2 Create i18n utility module (`src/i18n.ts`)
  - `t(key: string, locale: string): string` — lookup translation from locale JSON, fall back to English if key missing
  - `loadLocale(locale: string): Record<string, string>` — loads and caches the JSON file
  - `getLocale(req: Request): string` — reads `?lang=` query param, then cookie, falls back to `'en'`
  - `setLocaleCookie(res: Response, locale: string): void` — sets a `lang` cookie for persistence
- [ ] 4a.3 Create locale middleware (`src/middleware/i18n.ts`)
  - Runs on every request: detects locale, makes `t()` available as `res.locals.t(key)`, makes `locale` available as `res.locals.locale`
  - Middleware is applied in `server.ts` before routes
- [ ] 4a.4 Create cookie-parser middleware
  - Express v5 has no built-in cookie parsing — add a lightweight `parseCookies(req)` utility in `src/middleware/i18n.ts`
  - Or use `res.cookie()` (Express v5 has `res.cookie()` built in)
- [ ] 4a.5 Register middleware in `src/server.ts`
  - Mount locale middleware after body parsers, before routes
- [ ] 4a.6 Write tests for i18n utility (`src/i18n.test.ts`)
  - `t()` returns correct English key
  - `t()` returns correct Arabic key when locale is `'ar'`
  - `t()` falls back to English for missing Arabic keys
  - `getLocale()` returns `'ar'` when `?lang=ar` is present
  - `getLocale()` returns `'en'` when no lang specified
- [ ] 4a.7 Run typecheck and full test suite — confirm nothing is broken by new middleware

## 4b. Arabic Translations

- [ ] 4b.1 Populate `src/locales/en.json` — extract every hardcoded English string from all EJS templates
  - Navigation: Home, Dashboard, Agents, Ailments, Therapies, Appointments, Language
  - Landing page: page title, welcome heading, description text
  - Agents: page titles, table headers (Name, Role, Model, Ailments, Next Appointment), form labels, submit buttons, "No agents found"
  - Agent detail: section labels (Info, Ailments, Appointment History), status text
  - Ailments: page titles, table headers (Name, Description, Severity, Linked Therapies), severity labels (Mild/Moderate/Severe/Critical/Extreme), form labels, buttons
  - Therapies: page titles, table headers (Name, Description, Duration, Linked Ailments), form labels, buttons
  - Appointments: page titles, table headers, status labels (Scheduled/Completed/Cancelled), form labels, "No appointments"
  - Dashboard: stat card labels, section titles, table headers, "today", "upcoming", "no data"
  - Common: site title "AgentClinic", tagline, "Add New", "Back", "Created", dates, "minutes"
- [ ] 4b.2 Populate `src/locales/ar.json` with professional Arabic translations for every key
  - Clinic → عيادة
  - Agent → وكيل
  - Ailment → علة
  - Therapy → علاج
  - Appointment → موعد
  - Dashboard → لوحة التحكم
  - And all remaining keys with accurate, natural Arabic
- [ ] 4b.3 Replace hardcoded English strings in all EJS templates with `<%= t('key') %>`
  - Update `src/views/partials/header.ejs`
  - Update `src/views/partials/nav.ejs`
  - Update `src/views/partials/footer.ejs`
  - Update `src/views/index.ejs`
  - Update `src/views/agents/list.ejs`
  - Update `src/views/agents/new.ejs`
  - Update `src/views/agents/detail.ejs`
  - Update `src/views/ailments/list.ejs`
  - Update `src/views/ailments/new.ejs`
  - Update `src/views/ailments/detail.ejs`
  - Update `src/views/therapies/list.ejs`
  - Update `src/views/therapies/new.ejs`
  - Update `src/views/therapies/detail.ejs`
  - Update `src/views/appointments/list.ejs`
  - Update `src/views/appointments/new.ejs`
  - Update `src/views/dashboard/index.ejs`
  - Update `src/views/layout.ejs` — set `<html lang="<%= locale %>" dir="<%= locale === 'ar' ? 'rtl' : 'ltr' %>">`
- [ ] 4b.4 Update route handlers to pass locale-aware date/number formatting to views
  - All routes pass `locale` to EJS render calls (via `res.locals`, already handled by middleware)
  - Date formatting in templates uses `Intl.DateTimeFormat(locale)` for appointment dates
  - Number formatting for severity, counts etc. uses `Intl.NumberFormat(locale)` where needed
- [ ] 4b.5 Add language toggle to header/nav
  - Add a language switch link/button in the nav bar that toggles `?lang=ar` / `?lang=en`
  - Shows "العربية" when in English mode, "English" when in Arabic mode
  - Preserves current path (links to current URL with toggled `lang` param)
- [ ] 4b.6 Write integration tests for Arabic-rendered pages (`src/routes/index.test.ts`, updated)
  - Assert that `?lang=ar` renders `<html lang="ar" dir="rtl">`
  - Assert that Arabic page content contains expected Arabic strings
  - Assert that English page content is unchanged
  - Assert that cookie is set when `?lang=ar` is requested
- [ ] 4b.7 Run typecheck and full test suite — zero errors, all existing tests still pass

## 4c. RTL & Arabic Styling

- [ ] 4c.1 Define Arabic font stack in `src/public/design-system.css`
  - Add `--font-arabic: 'Noto Naskh Arabic', 'Scheherazade New', 'Traditional Arabic', sans-serif;`
  - Add `[lang="ar"] { font-family: var(--font-arabic); }` rule
- [ ] 4c.2 Add RTL direction overrides in `src/public/design-system.css`
  - `[dir="rtl"]` selectors to flip flex direction, text alignment, margins, paddings where needed
  - Use CSS logical properties (e.g. `margin-inline-start: auto` instead of `margin-left: auto`)
  - Review existing components: `.card`, `.badge`, `.btn`, `.stat-card`, `.table-styled`, `.section-title` — ensure they work in RTL
- [ ] 4c.3 Add RTL styles to `src/public/style.css`
  - Page-level RTL adjustments for:
    - Severity badges alignment
    - Dashboard stat cards layout
    - Form labels and inputs (labels should be right-aligned in RTL)
    - Nav bar direction
    - Footer alignment
    - Appointment list layout
    - Agent detail card layout
    - Disease/therapy linking forms
- [ ] 4c.4 Apply logical properties throughout design-system.css
  - Replace `margin-left` / `margin-right` with `margin-inline-start` / `margin-inline-end`
  - Replace `padding-left` / `padding-right` with `padding-inline-start` / `padding-inline-end`
  - Replace `border-left` / `border-right` with `border-inline-start` / `border-inline-end`
  - Replace `text-align: left` / `right` with `text-align: start` / `end`
  - Replace `float: left` / `right` with `float: inline-start` / `inline-end`
  - This makes the existing design system direction-aware automatically
- [ ] 4c.5 Style the language toggle
  - Position in the nav bar (far end)
  - Subtle styling that doesn't distract from primary navigation
  - Consistent appearance in both LTR and RTL modes
- [ ] 4c.6 Responsive RTL — verify all existing responsive breakpoints work in RTL
  - Tablet (≤768px): card stacks, nav behaviour
  - Mobile (≤480px): single-column, full-width inputs
- [ ] 4c.7 Run typecheck and full test suite — zero errors

## 4d. Final Verification

- [ ] 4d.1 Full Arabic walkthrough: start at `/?lang=ar`, navigate to every page, verify Arabic text and RTL layout
- [ ] 4d.2 Full English walkthrough: start at `/`, navigate to every page, verify no regressions
- [ ] 4d.3 Toggle language on same page — verify it switches and preserves the current route
- [ ] 4d.4 Verify cookie persistence — switch to Arabic, close tab, reopen at `/`, verify Arabic loads (cookie preserved)
- [ ] 4d.5 Run typecheck and full test suite — zero errors, all tests pass in both locales

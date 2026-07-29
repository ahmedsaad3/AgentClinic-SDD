# Validation — Phase 4: Arabic Language Support

## How to verify the implementation succeeded

### 1. TypeScript passes

```bash
npm run typecheck
```

- [ ] Zero type errors

### 2. Tests pass

```bash
npm test
```

- [ ] All existing model and route tests still pass (no regressions from Phase 1/2/3)
- [ ] All new i18n utility tests pass
- [ ] Arabic integration tests pass (RTL markup, translated content, cookie persistence)

### 3. i18n infrastructure (4a)

- [ ] `src/locales/en.json` exists with all translation keys
- [ ] `src/locales/ar.json` exists with all Arabic translations
- [ ] `src/i18n.ts` exports `t()`, `getLocale()`, `setLocaleCookie()`
- [ ] `src/middleware/i18n.ts` applies locale detection and `res.locals.t` / `res.locals.locale` on every request
- [ ] `t('unknown.key')` returns `'unknown.key'` (graceful fallback for missing keys)
- [ ] `t('some.key', 'ar')` falls back to English if the Arabic key is missing

### 4. English pages unchanged (4b)

- [ ] Navigate to `http://localhost:3000/` — landing page shows English content
- [ ] Navigate to `http://localhost:3000/agents` — agents list shows English
- [ ] Navigate to `http://localhost:3000/ailments` — ailments list shows English
- [ ] Navigate to `http://localhost:3000/therapies` — therapies list shows English
- [ ] Navigate to `http://localhost:3000/appointments` — appointments list shows English
- [ ] Navigate to `http://localhost:3000/dashboard` — dashboard shows English
- [ ] All forms, buttons, labels, badges, statuses display in English
- [ ] `<html lang="en" dir="ltr">` is set on all English pages

### 5. Arabic pages (4b)

- [ ] Navigate to `http://localhost:3000/?lang=ar` — landing page shows Arabic content
- [ ] Navigate to `http://localhost:3000/agents?lang=ar` — agents list shows Arabic headers and labels
- [ ] Navigate to `http://localhost:3000/ailments?lang=ar` — ailments list shows Arabic
- [ ] Navigate to `http://localhost:3000/therapies?lang=ar` — therapies list shows Arabic
- [ ] Navigate to `http://localhost:3000/appointments?lang=ar` — appointments list shows Arabic
- [ ] Navigate to `http://localhost:3000/dashboard?lang=ar` — dashboard shows Arabic
- [ ] Site title "AgentClinic" becomes Arabic equivalent in the header
- [ ] Navigation links are in Arabic (الرئيسية, لوحة التحكم, الوكلاء, العلل, العلاجات, المواعيد)
- [ ] All form labels, buttons, and placeholders are in Arabic
- [ ] Status badges show Arabic status labels
- [ ] Severity labels (1–5) show Arabic equivalents
- [ ] `<html lang="ar" dir="rtl">` is set on all Arabic pages
- [ ] `lang` cookie is set to `ar` after visiting an Arabic page

### 6. Language toggle (4b)

- [ ] When viewing in English, nav bar shows "العربية" toggle link
- [ ] When viewing in Arabic, nav bar shows "English" toggle link
- [ ] Clicking the toggle switches language and preserves the current route
- [ ] Toggle works from every page (landing, agents, ailments, therapies, appointments, dashboard)

### 7. Cookie persistence (4b)

- [ ] Visit `http://localhost:3000/?lang=ar` — page shows in Arabic, cookie is set
- [ ] Close the tab/browser, reopen `http://localhost:3000/` — page loads in Arabic (cookie read)
- [ ] Visit `http://localhost:3000/?lang=en` — switches back to English, cookie updates to `en`

### 8. RTL layout (4c)

- [ ] On Arabic pages, text is right-aligned by default
- [ ] Navigation bar items flow right-to-left (Dashboard is rightmost, Home is leftmost)
- [ ] Table columns are mirrored (first column becomes rightmost)
- [ ] Form labels are right-aligned
- [ ] Cards and stat cards maintain their visual layout but text is right-aligned
- [ ] Footer is right-aligned
- [ ] Severity badges align correctly in RTL
- [ ] Status badges align correctly in RTL
- [ ] Arabic text renders with proper joining (cursive ligatures work correctly)

### 9. Arabic typography (4c)

- [ ] Arabic text uses a readable Arabic font, not the default Latin font
- [ ] Arabic text is sized appropriately (not too small, reads comfortably)
- [ ] Line height accommodates Arabic script (taller ascenders/descenders)

### 10. Responsive RTL (4c)

- [ ] Dashboard stat cards stack correctly in RTL at ≤768px
- [ ] Agent wellness cards flow to single column in RTL at ≤480px
- [ ] Tables are scrollable in RTL on mobile — horizontal overflow starts from the right
- [ ] All forms are usable in RTL on mobile — inputs full-width, buttons tappable
- [ ] Navigation bar remains functional at all breakpoints in RTL

### 11. No regressions (4d)

- [ ] All Phase 2 CRUD operations still work in both English and Arabic
- [ ] All Phase 3 dashboard stats display correctly in both English and Arabic
- [ ] Creating an agent, booking an appointment, completing it — all work in both languages
- [ ] `npm run dev` starts without console errors or warnings
- [ ] No `<script>` tags anywhere in rendered HTML for either language

### 12. File structure

- [ ] `src/locales/en.json` — English translation keys
- [ ] `src/locales/ar.json` — Arabic translation keys
- [ ] `src/i18n.ts` — i18n utility functions
- [ ] `src/i18n.test.ts` — i18n utility tests
- [ ] `src/middleware/i18n.ts` — locale detection middleware

## Merge checklist

- [ ] `npm run typecheck` — zero type errors
- [ ] `npm test` — all tests pass (existing + new)
- [ ] `npm run dev` starts without console errors
- [ ] All pages render correctly in English (no regressions)
- [ ] All pages render correctly in Arabic with RTL layout
- [ ] Language toggle works on every page and preserves the current route
- [ ] Cookie persistence works across page loads
- [ ] RTL layout mirrors correctly — navigation, tables, forms, cards, footer
- [ ] Arabic typography is readable and uses appropriate fonts
- [ ] Responsive design works in RTL at ≤768px and ≤480px
- [ ] No `<script>` tags anywhere in rendered HTML for either language
- [ ] Full end-to-end walkthrough in English: create agent → link ailment to therapy → book appointment → complete it → verify dashboard
- [ ] Full end-to-end walkthrough in Arabic: same flow as above but entirely in Arabic with RTL

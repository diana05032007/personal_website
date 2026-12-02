# AGENTS.md — guidance for AI assistants working on this project

## Scope

Single-page static portfolio for Diana Ryskulbekova (KBTU, Information
Systems). Runs on any shared PHP/static host by uploading files. No build
step, no server-side code.

## Hard conventions

1. **No frameworks, no npm dependencies.** Pure semantic HTML5, one CSS file
   (`css/styles.css`), vanilla JavaScript (`js/app.js`). Do not add React,
   Vite, jQuery, Tailwind, package.json scripts or any other tooling.
2. **All visible text lives in the i18n JSON files.** Every user-facing
   string (headings, paragraphs, buttons, aria-labels) must come from
   `i18n/kk.json`, `i18n/ru.json`, `i18n/en.json` through
   `data-i18n` / `data-i18n-aria` attributes. Default content in
   `index.html` is Russian and must match `ru.json`. Never hardcode strings
   in HTML/CSS/JS.
3. **Keep the three language files in sync.** Any new key must be added to
   all three files, with natural, simple Kazakh (the owner is a native
   speaker and proofreads), Russian and English. Keep terminology
   consistent.
4. **No external requests** except none at all: no CDNs, web fonts, analytics
   or trackers. No secrets, API keys or phone numbers anywhere.
5. **No invented facts.** Use only the content provided by the owner. No
   lorem ipsum or placeholder copy beyond the agreed contact placeholders
   (email `your.email@example.com`, Telegram link).
6. **Accessibility is a requirement, not a nice-to-have:** skip link, visible
   focus, aria-labels on icon-only buttons, contrast >= 4.5:1, keyboard
   operability, `prefers-reduced-motion` support.
7. **Responsive from 360px.** No horizontal scroll; burger menu below 768px.
8. Comment the JavaScript so a student can explain every function.

## Commands

There is no build. To check locally:

```
python3 -m http.server 8000
# open http://localhost:8000
```

Validate the translation files with Node:

```
node -e "['kk','ru','en'].forEach(l=>JSON.parse(require('fs').readFileSync('i18n/'+l+'.json')))"
```

## Acceptance criteria

- [ ] Language switch (KZ/RU/EN) updates every section, `<html lang>`, the
      `<title>`/meta description, and persists across reload via localStorage.
- [ ] Theme toggle (light/dark) persists, respects `prefers-color-scheme` on
      first visit.
- [ ] Sticky header with anchor links; burger menu works below 768px.
- [ ] All sections present: about, education, experience (vertical timeline),
      skills, achievements, plans, contact (with privacy statement).
- [ ] Fade-in on scroll works and is disabled under `prefers-reduced-motion`.
- [ ] Page is usable at 360px width with no horizontal scroll.
- [ ] No external secrets, no lorem ipsum, no unused dependencies or code.

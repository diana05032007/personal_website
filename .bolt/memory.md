# Project memory

## Product intent & audience

- Personal single-page portfolio for Diana Ryskulbekova, 3rd-year Information Systems student at KBTU (Almaty).
- Theme: "From volunteer to analyst" — combining people skills with data/analytics capability.
- Audience: recruiters, internship managers, teachers. University assignment context.
- Contact info intentionally limited: placeholder email + Telegram link only; no phone, no address, no grades.
- Profile beyond academics: works as a mathematics tutor for school students; builds software/data projects.

## Brand personality & voice

- Clean, minimal, not a generic template look.
- Factual and humble; content must stay limited to provided facts — no invention of achievements or details.
- Translations must sound natural and use simple, consistent terminology; user is a native Kazakh speaker and will proofread `kk.json` (especially terms like "НВП" and the privacy note).

## Visual design & UX direction

- Deep blue primary with a warm accent (amber).
- Light/dark theme; respects `prefers-color-scheme` on first visit, then persists via localStorage.
- Sticky header with anchor links; KZ/RU/EN switcher visible on mobile; burger menu below 768px.
- Seven sections: #about, #education, #experience (vertical timeline), #skills, #achievements, #plans, #contact (with short privacy statement).
- Skills section: card/grid layout with 5 university-level cards — Web & Frontend Development, Programming & Algorithms, Data Analytics & Business Systems, Networks & Cybersecurity, Higher Mathematics & Tutoring.
- Fade-in on scroll via IntersectionObserver; disabled when `prefers-reduced-motion`.
- Responsive from 360px; no horizontal scroll.
- Accessibility: skip link, visible focus, alt text, contrast ≥ 4.5:1, keyboard nav, aria-labels on icon buttons.
- All visible text, button labels, aria-labels, `<title>`, and meta description sourced from i18n JSON via `data-i18n`; default HTML content is Russian; `<html lang>` updates on switch.

## Decisions, constraints & rationale

- Pure static site: semantic HTML5, one CSS file, vanilla JS — must run by uploading to shared PHP/static host.
- NO React, Vite, backend, database, or npm dependencies. Unused Node starter files were removed to match required structure.
- Required file structure: `index.html`, `css/styles.css`, `js/app.js`, `i18n/{kk,ru,en}.json`, `assets/`, `README.md`, `AGENTS.md`.
- Language and theme choices persist in localStorage; language restores on reload.
- JavaScript is clearly commented so the student can explain every function; no unused packages or code.
- README covers purpose, structure, local run, static deploy, license. AGENTS documents scope, conventions, commands, acceptance criteria (language switch across all sections, responsive at 360px, no external secrets, no lorem ipsum).
- Three translation JSON files validated for syntax and full key parity.
- Skills cards use exact user-supplied wording in en/ru/kk (verified character-for-character); UTF-8 integrity of Kazakh letters (Ә, Ғ, Қ, Ң, Ө, Ұ, Ү, Һ, І) explicitly required and verified. Skill-card strings live in the i18n JSONs (previous ambiguity resolved).
- Skills scope guardrail: do not touch `js/app.js` logic, styles, navigation, theme toggle, language switcher, or other sections when editing skills content.
- Leftover "school activities" chips (debate club, НВП competitions) still exist in #skills below the cards; offered removal/rewording — user hasn't responded yet.

## Open questions & assumptions

- Contact details remain placeholders (`your.email@example.com`, Telegram link) until user supplies real values.
- Kazakh wording is a starting draft pending user proofread (including skill cards).
- No image assets currently in `assets/`; assume user will add any photos/logos later.
- A #gallery section was referenced in the user's constraint list but does not appear in the seven known sections — clarify whether it exists or is planned.
- Pending user decision: remove or reword the school-activities chips in #skills to match the university-level framing.
- Live KZ/RU/EN switching couldn't be run in preview; user should verify no console/network errors.
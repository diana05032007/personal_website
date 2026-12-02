# Diana Ryskulbekova — Personal Portfolio

A single-page personal portfolio for **Diana Ryskulbekova**, 3rd-year
Information Systems student at KBTU (Almaty). Theme: *"From volunteer to
analyst"* — people skills plus data. Built as a university assignment and
aimed at recruiters, internship managers and teachers.

## Purpose

A pure static website that presents education, experience, skills,
achievements and plans in three languages (Kazakh, Russian, English) with a
light/dark theme, without any frameworks, build step or backend.

## Structure

```
index.html          Single page, semantic HTML5, Russian default content
css/styles.css      All styling: theme tokens, layout, responsive rules
js/app.js           Vanilla JS: i18n loader, theme, burger menu, scroll reveal
i18n/kk.json        Kazakh texts
i18n/ru.json        Russian texts
i18n/en.json        English texts
assets/             Images and other static files
AGENTS.md           Scope, conventions and acceptance criteria for assistants
```

## Run locally

The site is plain static files. Either:

- open `index.html` directly in a browser, or
- serve the folder (needed in some browsers for the translation files to
  load): `python3 -m http.server 8000`, then open http://localhost:8000.

No `npm install`, no build step.

## Deploy to static hosting

Upload everything (`index.html`, `css/`, `js/`, `i18n/`, `assets/`) to any
static or PHP-capable shared host via FTP or the hosting file manager,
keeping the folder structure. The site works from any subdirectory; no
server configuration is required.

## Language switch behaviour

KZ / RU / EN buttons in the sticky header switch all visible text, button
labels, aria-labels and the page language. The choice is saved in
`localStorage` and restored on reload.

## Accessibility

Skip link, visible focus outlines, aria-labels on icon buttons, keyboard
navigation, alt-text discipline, contrast >= 4.5:1, and scroll animations
disabled under `prefers-reduced-motion`.

## License

© 2026 Diana Ryskulbekova. Created for a university assignment. All rights
reserved. Reuse of the content requires permission; the code structure may
be reused for educational purposes.

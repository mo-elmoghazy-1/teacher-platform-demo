# Changelog

## 0.3.0 — 2026-12-17 (Client demo)
- Every screen built with fake data from `src/demo/data.ts`: student home, course (month tabs, lock states), lesson with moving watermark, redeem code, pay by transfer, interactive timed quiz + result, results with chart, profile/devices/parent link; parent report; teacher overview, courses, lesson editor, codes, payments queue (approve/reject), students + detail, quizzes list + builder, announcements, audit log, settings; privacy and reset pages.
- Demo bar on top of every page to switch between student, teacher and parent views. Login opens the student area without a backend.
- `npm run build:pages`: builds for GitHub Pages (base path, 404.html fallback, .nojekyll).

## 0.2.0 — 2026-12-17 (Phase 2: skeleton)
- React Router 8 data router: public, student (bottom tabs), focus (quiz) and teacher (sidebar) layouts; teacher area and /ui lazy-loaded.
- Landing page driven by `config/teacher.json`; login and sign-up forms with zod validation (Egyptian mobile format, parent consent). No backend yet.
- Placeholder pages for every planned route, 404 page.
- Cloudflare Workers static-assets config (`wrangler.jsonc`, SPA fallback) and `public/_headers` (HSTS, CSP, Referrer-Policy, Permissions-Policy, immutable cache for /assets).
- `scripts/serve-dist.mjs`: serves the build locally with the same headers (wrangler's local runtime fails on this machine with SQLITE_CANTOPEN).
- Note: main bundle is 141 kB gzip; revisit in phase 9 (Lighthouse).

## 0.1.0 — 2026-12-17 (Phase 0–1)
- PLAN.md, DESIGN.md, placeholder `config/teacher.json`.
- 23 static mockups in `design/mockups/` (13 student mobile, 10 teacher desktop). Stitch dropped: generation kept timing out.
- Vite 8 + React 19 + TypeScript 7 + Tailwind 4 project.
- Runtime theme system: base colors as CSS variables, derived shades via `color-mix()`, 5 presets in `src/theme/themes.ts`.
- UI components: Button, Input, Select, Card, Badge, Modal, Table, EmptyState, Skeleton, Toast.
- Component gallery with a theme playground (presets, color pickers, radius, font, WCAG contrast check, copy theme).

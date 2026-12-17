# Changelog

## 0.1.0 — 2026-12-17 (Phase 0–1)
- PLAN.md, DESIGN.md, placeholder `config/teacher.json`.
- 23 static mockups in `design/mockups/` (13 student mobile, 10 teacher desktop). Stitch dropped: generation kept timing out.
- Vite 8 + React 19 + TypeScript 7 + Tailwind 4 project.
- Runtime theme system: base colors as CSS variables, derived shades via `color-mix()`, 5 presets in `src/theme/themes.ts`.
- UI components: Button, Input, Select, Card, Badge, Modal, Table, EmptyState, Skeleton, Toast.
- Component gallery with a theme playground (presets, color pickers, radius, font, WCAG contrast check, copy theme).

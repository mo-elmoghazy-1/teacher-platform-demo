# DESIGN.md — Thanaweya teacher platform

Arabic, right-to-left (`dir="rtl"`), mobile-first for students, desktop for the teacher dashboard.

## Personality
Calm, serious, trustworthy — like a well-printed Egyptian study booklet, not a startup landing page.
Clear hierarchy, strong typography, generous whitespace, ONE accent color.

## Color
| Token | Hex | Use |
| --- | --- | --- |
| brand-700 (primary) | `#0B6E4F` | primary buttons, active tab, links, progress |
| brand-800 | `#085A40` | pressed / hover |
| brand-50 | `#E8F3EE` | selected row, soft badges, highlight panels |
| ink | `#1C1A17` | headings and body text |
| ink-muted | `#6B675F` | secondary text, captions |
| line | `#E7E5DF` | borders, dividers |
| surface | `#FFFFFF` | cards, inputs |
| canvas | `#FAFAF7` | page background (warm off-white) |
| success | `#15803D` | passed, approved |
| warning | `#B45309` | pending, expiring soon |
| danger | `#B91C1C` | rejected, blocked, wrong answer |

Status colors only for status. The brand green is the only decorative color.
**Forbidden:** purple or blue gradients, glassmorphism, neon, 3D blobs, emoji used as icons, stock "AI" illustrations, everything-centered hero.

## Typography
- Family: **IBM Plex Sans Arabic** (Google Fonts), weights 400 / 500 / 600 / 700. Fallback: `Tahoma, sans-serif`.
- Numbers: Arabic-Indic digits are NOT used; show Western digits (0-9) for prices, scores and phone numbers — that is what students type and read on receipts.
- Scale (mobile): display 32/40 700, h1 24/32 700, h2 20/28 600, h3 17/26 600, body 16/26 400, small 14/22 400, caption 12/18 500.
- Line height for Arabic is generous (1.6+ for body).

## Spacing & layout
- 4px base. Scale: 4, 8, 12, 16, 24, 32, 48, 64.
- Mobile page padding 16, card padding 16, section gap 24–32.
- Desktop teacher dashboard: right-side sidebar (RTL) 260px, content max-width 1200px, 12-column grid.

## Shape & depth
- Radius: 8px for inputs/buttons, 12px for cards, full for avatars and pills.
- Borders over shadows: 1px `line` border; shadow only on modals and sticky bars (`0 1px 2px rgba(0,0,0,.06)`).

## Components
- Buttons: primary (brand fill, white text), secondary (white, line border, ink text), ghost, danger. Min height 48px on mobile (touch target).
- Inputs: 48px tall, label above, helper/error text below, phone fields LTR inside RTL layout.
- Cards: white, 1px border, 12px radius, no gradient.
- Badges/pills: soft background + strong text (e.g., brand-50 + brand-700).
- Lesson rows: number, title, duration, status icon (play / lock / check).
- Tables (teacher): zebra-free, row dividers, sticky header, right-aligned text.
- Bottom tab bar on student mobile: الرئيسية، كورساتي، نتايجي، حسابي.
- Icons: **Lucide** only, 20–24px, 1.75 stroke.

## Imagery
Real teacher photo in the hero (placeholder: neutral grey portrait box). No illustrations of robots, rockets or floating 3D shapes.

## Copy tone
Egyptian-friendly Modern Standard Arabic, short and direct. Example: "ادخل الكود" not "يرجى التكرم بإدخال الكود".

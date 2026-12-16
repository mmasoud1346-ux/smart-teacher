# Menvio — Design & implementation specification

## Product boundary
This is a Persian-first interactive design reference, not a connected SaaS service. No authentication, model API, database, email, checkout, subscription, enrollment or booking is active. Never display a success message for a nonexistent integration. Tool outputs are visibly labeled local templates, not model-generated answers. Library data lives in React state across workspace navigation and is cleared on reload. Download produces a real UTF-8 TXT file.

## Design audit and resolution

> **Update — redesign v2.** توکن‌های این بخش اولیه‌اند و از بازطراحی v2 به بعد پالت تیره‌محور و مقیاس تایپوگرافی بزرگ‌تر جایگزین آن‌ها شده است. مقدار فعلی هر توکن و لایه‌های صفحه‌ها را در `DESIGN_SYSTEM.md` ببینید. اصول محصول (مرز راستی‌آزمایی، عدم ادعای اتصال، دانلود واقعی TXT) بدون تغییر باقی است.

- Replaced duplicated dashboard/section headers with one nested-route workspace.
- Moved the left-side navigation to the right, matching the Persian reading direction.
- Replaced the earlier violet identity and competing blue gradients with the approved Menvio palette: electric blue `#087BFF` for identity, deep navy `#101B35` for dark sections, light white `#F5F7FA` for the canvas, deep black `#080A0F` reserved for one floating surface, and electric red `#FF1738` for small accents only. Full reference: `DESIGN_SYSTEM.md`.
- Removed unsubstantiated user counts, satisfaction claims, course availability, enrollment, video playback and payment-success simulations.
- Replaced toast-only tool, article and download actions with real navigation, editable local outputs, full article bodies and downloadable text templates.
- Added session library, activity list, destructive-action confirmation, no-results states, loading, disabled controls, and explicit integration limitations.
- Kept the uploaded `/images/arsha-poster.png` unchanged in the public introduction.

## Identity
Promise: “تدریس تو، یک قدم هوشمندانه‌تر.”
Tone: warm, clear, professional; informal encouragement on the dashboard, precise labels and limitations in workflows.
Mark: offset blue tile (`--brand`) with Lucide Sparkles in `--brand-line`; avoid robot and brain imagery. Wordmark sits in `--ink`, never in violet.

## Tokens
The single source of truth is the `:root` block in `src/index.css`; every value below is a token there and nowhere re-declared. The complete list with roles lives in `DESIGN_SYSTEM.md`.

| Token | Value | Role |
|---|---|---|
| `--brand` | `#087bff` | Identity mark, icons, decoration (not text: 3.97:1) |
| `--brand-strong` | `#0067d1` | Blue text, filled buttons, active links (5.44:1) |
| `--brand-hover` | `#004f9e` | Hover and pressed blue |
| `--brand-soft` | `#edf4ff` | Selected and supporting surfaces |
| `--brand-line` | `#dceaff` | Blue borders and separators |
| `--surface` | `#ffffff` | Cards and dialogs |
| `--canvas` | `#f5f7fa` | Workspace background |
| `--navy` | `#101b35` | Dark sections and product preview |
| `--navy-deep` | `#080a0f` | Deep black detail, floating toast only |
| `--ink` | `#0d1526` | Core headings |
| `--text` | `#24334f` | Body text |
| `--text-muted` | `#4a5872` | Supporting text |
| `--text-subtle` | `#5d6b85` | Lowest-contrast text allowed (AA floor) |
| `--line` / `--line-strong` | `#e4e9f1` / `#d2dae6` | Neutral and input borders |
| `--success` | `#0b6b4a` | Positive state |
| `--danger` | `#c40d26` | Destructive/error state |
| `--warning` | `#8a5a00` | Caution |
| `--info` | `var(--brand-strong)` | Informational state |
| `--accent` | `#ff1738` | Electric red, small accents only |

Typography: Vazirmatn, loaded from `public/fonts` in `src/index.css`, weights 300–900. One scale for every screen: `--fs-2xs` 10px through `--fs-3xl` 27px, with `--lh-tight` 1.6 for headings, `--lh-body` 1.9 for UI copy and `--lh-relaxed` 2.2 for article reading. Hero headlines move between two points with `clamp(30px, 3vw, 43px)`. No caption ships below 10px. Latin labels use the same family; brand and identifiers isolate LTR direction. All dynamic counts use `Intl.NumberFormat('fa-IR')`.

Spacing scale: `--space-1`…`--space-8` (4, 8, 12, 16, 20, 24, 32, 40px). Radii `--radius-xs` 5px to `--radius-lg` 18px; controls use `--radius-sm`, panels `--radius`, dialogs `--radius-lg`. Default 1px borders; shadows restrained to primary action, floating illustration labels and modal.

## Shared components
- `Workspace`: fixed RTL sidebar, shared header, page outlet, footer, search and notifications.
- `Brand`, `SectionHeading`, `ToolCard`, `CourseCard`: reused across dashboard and index pages.
- `Modal`: native `<dialog>` with `showModal()`, focus containment, Escape dismissal, labeled heading and backdrop dismissal.
- `.button.primary`, `.button.secondary`, `.icon-button`, `.badge`, `.panel`, `.search-field`, `.form-grid`: shared component styling.
- `useWorkspace`: temporary session library and live success/error messages.
- FAQ / syllabus: semantic `<details>` with keyboard-operable `<summary>`.
- Native selects replace unnecessary custom dropdowns. Avoid tooltips on essential information; icon-only controls have accessible names.

## Routes
| Route | Screen |
|---|---|
| `/` | Personal dashboard |
| `/welcome` | Public product introduction, capabilities, workflow, trust, FAQ, CTA |
| `/login`, `/signup`, `/forgot-password` | Labeled, validated authentication-form references; no real auth or email |
| `/tools` | Searchable, filterable tool catalog |
| `/tools/:toolId` | Topic → settings → local template → edit → session save / download |
| `/courses` | Learning paths |
| `/courses/:courseId` | Syllabus, practice suggestions, real syllabus download |
| `/resources` | Text templates and session content; preview / download / delete |
| `/history` | Session content history |
| `/blog` | Filterable, searchable editorial index |
| `/blog/:slug` | Full article, contents, takeaway, related articles |
| `/settings` | Clearly labeled nonpersistent profile/preferences form |
| `/pricing` | Proposed Starter, Pro and consulting structure; no checkout |
| `/help` | Usage, safety and limitations |
| `*` | 404 with return action |

Three original editorial guides are maintained in `src/data/articles.ts`. Dates and author refer to static editorial material, not an active publishing backend.

## Interaction states
Inputs: labeled, focus rings, required and length constraints. Tool flow: native validation → 650ms local preparation indicator → editable result. The loading label must never imply an external AI call. Save updates the current React session and reports its temporary nature. Clipboard operations report success only after the promise resolves; permission failures show actionable guidance. Delete requires confirmation. Empty collections and search results explain the next step. Unavailable purchases are disabled and explicitly labeled.

## Responsive behavior
- Above 1180px: 244px right sidebar, four dashboard tools and statistics, two-column learning/activity region.
- 760–1180px: 218px sidebar, adaptive two-column catalog and stacked lower panels where needed.
- Below 760px: modal side drawer, sticky compact header, no persistent sidebar offset.
- Below 520px: stacked hero with dedicated illustration area; two-column compact tool cards and statistics; single-column article and course catalogs; stacked settings and output panels; compact mobile content rows replace wide table layout.
- Large screens: content is capped at 1460px.
- Logical inline properties preserve RTL positioning. Reduced-motion preference disables animated transitions and spinner rotation.

## Graphics
`public/images/learning-book.png` (+ WebP): generated, self-hosted illustration of an open book and an orbital path, recoloured from its earlier lilac palette to the brand blue ramp so the hero belongs to the approved identity. No expiring URL used at runtime. Course covers are coordinated CSS/Lucide compositions on the brand/sky/navy tones; the uploaded poster is preserved unchanged, and course photographs are retained for course-detail contextual covers.

## Future implementation requirements
Before introducing real auth, persistence, model generation, managed articles or commerce, connect a backend and define ownership/access rules. Add request cancellation, rate limits, server-side validation, provider-specific errors, durable status, quota metering and user consent. Proposed pricing is not a binding offer. Do not add fabricated testimonials, supported-model logos or guaranteed outcomes.

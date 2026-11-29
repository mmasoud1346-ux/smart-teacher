# SmartTeacherAI — Design & implementation specification

## Product boundary
This is a Persian-first interactive design reference, not a connected SaaS service. No authentication, model API, database, email, checkout, subscription, enrollment or booking is active. Never display a success message for a nonexistent integration. Tool outputs are visibly labeled local templates, not model-generated answers. Library data lives in React state across workspace navigation and is cleared on reload. Download produces a real UTF-8 TXT file.

## Design audit and resolution
- Replaced duplicated dashboard/section headers with one nested-route workspace.
- Moved the left-side navigation to the right, matching the Persian reading direction.
- Replaced competing blue gradients, heavy shadows and inconsistent typography with a calm violet identity and white/neutral surfaces.
- Removed unsubstantiated user counts, satisfaction claims, course availability, enrollment, video playback and payment-success simulations.
- Replaced toast-only tool, article and download actions with real navigation, editable local outputs, full article bodies and downloadable text templates.
- Added session library, activity list, destructive-action confirmation, no-results states, loading, disabled controls, and explicit integration limitations.
- Kept the uploaded `/images/arsha-poster.png` unchanged in the public introduction.

## Identity
Promise: “تدریس تو، یک قدم هوشمندانه‌تر.”
Tone: warm, clear, professional; informal encouragement on the dashboard, precise labels and limitations in workflows.
Mark: offset violet tile with Lucide Sparkles; avoid robot and brain imagery.

## Tokens
| Token | Value | Role |
|---|---|---|
| `--brand` | `#7956b5` | Primary actions, active navigation |
| `--brand-dark` | `#65449d` | Hover and emphasis |
| `--brand-soft` | `#f0eafa` | Selected and supporting surfaces |
| `--surface` | `#ffffff` | Cards and dialogs |
| `--canvas` | `#f8f9fb` | Workspace background |
| `--ink` | `#282635` | Core text |
| `--muted` | `#888691` | Supporting text |
| `--line` | `#eeedf2` | Neutral borders |
| `--success` | `#428c75` | Positive state |
| `--danger` | `#be495b` | Destructive/error state |
| `--warning` | `#b77b32` | Caution |
| `--info` | `#527da9` | Informational state |

Typography: Vazirmatn, loaded in `src/index.css`, weights 300–900. UI headings 18–27px, hero 31–47px, reading headings 20–21px, article body 14px/2.35–2.4. Supporting captions 8–11px, body 11–14px. Latin labels use the same coordinated family; brand and identifiers isolate LTR direction. All dynamic counts use `Intl.NumberFormat('fa-IR')`.

Spacing scale: 4, 8, 12, 16, 20, 24, 32, 40px. Cards 10–16px radius, controls 7–9px, dialogs 18px. Default 1px borders; shadows restrained to primary action, floating illustration labels and modal.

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
`public/images/learning-book.png`: generated, self-hosted illustration of a frosted lilac book and an orbital path. No expiring URL used at runtime. Course covers are coordinated CSS/Lucide compositions, while the existing uploaded poster is preserved. Existing course photographs are retained for course-detail contextual covers.

## Future implementation requirements
Before introducing real auth, persistence, model generation, managed articles or commerce, connect a backend and define ownership/access rules. Add request cancellation, rate limits, server-side validation, provider-specific errors, durable status, quota metering and user consent. Proposed pricing is not a binding offer. Do not add fabricated testimonials, supported-model logos or guaranteed outcomes.

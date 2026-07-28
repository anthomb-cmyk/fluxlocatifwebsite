# FluxLocatif Design System

FluxLocatif is a Quebec-based **outsourced leasing service** for active property owners, investors, and property management companies. The service centralizes incoming rental requests, pre-qualifies candidates against the owner's criteria, and structures the application pipeline so owners can focus on the final decision — not on sorting messages.

Tagline: **"On répond, on trie, on structure."** ("We respond, we sort, we structure.")

Value prop: a human execution layer that removes the repetitive front-office work of leasing (inbound handling, triage, pre-qualification, pipeline hygiene) while preserving the owner's full control over final arbitration. The service is positioned as ~50% cheaper than a traditional leasing agency.

---

## Sources

- **Repository:** `anthomb-cmyk/fluxlocatifwebsite` (GitHub, default branch `main`)
  - Next.js 15 + React 19, TailwindCSS, shadcn/ui (Radix primitives + class-variance-authority)
  - Typography: Geist Sans (headline), Inter (body), Geist Mono
  - Icons: `lucide-react`
  - Locale: French-Canadian (fr_CA), with English fallback via `useLang()` and `t(fr, en)`
- **Related repos (not imported):** `anthomb-cmyk/fluxlocatif-ai`, `anthomb-cmyk/proforma-` (same owner; may share brand)

## Products in scope

The repository contains **two distinct surfaces** under one brand:

1. **Marketing website** (`src/app/page.tsx`, `src/app/about`, `src/app/pricing`, `src/app/services`, `src/app/faq`, `src/app/contact`) — public site positioning the service. Glass-morphic, premium, airy, lots of soft blue gradients, scroll-reveal animations, dashboard mockup as hero visual.
2. **CRM / Sales workspace** (`src/app/(crm)/*` and `src/app/crm/*`) — internal app surface used by the FluxLocatif team (and potentially clients) to manage candidates, clients, properties, pipeline, communications, tasks, reports, calendar. Dense, neutral, data-driven — the working tool behind the brand promise.

Both share the same color system and type stack, but visually they diverge: the marketing site is soft/expansive, the CRM is compact/utilitarian.

---

## Index

- `README.md` — this file (product + content + visual foundations + iconography)
- `SKILL.md` — skill manifest for Claude Code / Agent Skills compatibility
- `colors_and_type.css` — CSS variables for the base palette, type ramp, radii, shadows
- `fonts/` — (to be added — currently using Google Fonts CDN: Geist, Inter, Geist Mono)
- `assets/` — logo lockups, brand mark, copied illustrations (if any)
- `preview/` — design-system card HTML files registered into the Design System tab
- `ui_kits/`
  - `_shared/FL.jsx` — shared primitives (Mark, Button, IconChip, Capsule, Eyebrow)
  - `website/` — marketing site recreation (hero, features, stats, CTA, footer)
  - `crm/` — internal pipeline dashboard (sidebar, KPIs, kanban)

**Substitutions flagged:** Geist, Inter, and Geist Mono are loaded from Google Fonts CDN rather than self-hosted TTFs. If you need a fully offline bundle, drop self-hosted font files into `fonts/` and wire up `@font-face` in `colors_and_type.css`.

---

## Index — this folder

- `README.md` — this file (context, content fundamentals, visual foundations, iconography)
- `SKILL.md` — Claude Skill frontmatter for cross-tool use
- `colors_and_type.css` — CSS variables for color + typography (mirrors `tailwind.config.ts` + `globals.css`)
- `fonts/` — webfonts (Geist Sans, Geist Mono, Inter — linked via Google Fonts/CDN)
- `assets/` — logos, favicons, illustrations, placeholder imagery
- `preview/` — HTML cards registered to the Design System tab
- `ui_kits/`
  - `website/` — marketing site UI kit (Navbar, Hero, Cards, FAQ, Footer, CTA)
  - `crm/` — internal CRM UI kit (Sidebar, Topbar, Metrics, Tables, Pipeline, Badges)

---

## CONTENT FUNDAMENTALS

**Primary language: French (Quebec).** English is a secondary fallback used via `t(fr, en)`. Copy is written first in French; translations are deliberate, not auto.

**Voice & tone**
- Calm, operational, precise. No hype. No exclamation marks. No emoji.
- **"We" (nous) / "You" (vous).** Formal `vous` throughout (not `tu`). The service speaks as a team ("Nous prenons en charge…", "Nous appliquons vos critères…"). The reader is addressed as a professional ("vos locations", "vos critères").
- **Decision-oriented.** Verbs are active and structural: *structurer, trier, qualifier, prioriser, cadrer, alléger, préqualifier*. The promise is always clarity and control, never automation magic.
- **Tension → resolution framing.** Sections often open by naming friction ("Ce qui alourdit le plus les locations.") before presenting the fix.

**Casing**
- **Titles (h1/h2):** sentence case with a terminal period. `"On répond, on trie, on structure."` `"Ce que vous gagnez concrètement."` The period is part of the voice — it signals finality/confidence.
- **Eyebrows (section kickers):** ALL CAPS, wide letter-spacing (`tracking-[0.16em]–[0.22em]`), preceded by a blue dot. `• LES FRICTIONS QUE NOUS ENLEVONS` / `• COMMENT ÇA FONCTIONNE` / `• POURQUOI FLUXLOCATIF`.
- **Buttons:** sentence case, no period. `"Démarrer le service"`, `"Réserver un appel"`.
- **Plan names / labels:** Title Case single words. `Démarrage`, `Croissance`, `Échelle`.

**Length**
- Headlines are short and declarative: 4–9 words, frequently with a period.
- Sub-copy is one or two sentences, 15–25 words. Paragraphs are rare outside the About page.
- Bullet lists use noun phrases, not full sentences. 3–5 bullets per card.

**Specific examples (from the site)**
- Hero H1: *On répond, on trie, on structure.*
- Hero subhead: *Moins de temps perdu sur les messages et plus de clarté dans le traitement des dossiers.*
- Eyebrow: *SERVICE LOCATIF EXTERNALISÉ*
- Pricing eyebrow: *Tarification claire*
- Pricing badge: *Le plus choisi*
- CTA headline: *Prêt à structurer vos locations ?*
- Pain-point titles: *Trop de demandes à traiter.* / *Un suivi difficile à garder clair.* / *Des dossiers difficiles à prioriser.*
- Benefit eyebrows: *Charge*, *Préparation*, *Visibilité*, *Décision*, *Coût* — single abstract nouns.

**What it is NOT**
- No emoji anywhere. Ever.
- No aggressive marketing adjectives ("revolutionary", "game-changing", "AI-powered").
- No feature-listing jargon. "Dossier" (file) is preferred to "lead" in customer-facing copy.
- No second-person imperatives that feel pushy ("Agissez maintenant!" — never).

---

## VISUAL FOUNDATIONS

### Color
- **Primary blue:** `hsl(221 83% 53%)` = `#3B82F6` (Tailwind `blue-500`). Used for the logo mark, primary CTAs, eyebrow dots, icon chip fills, the focus ring.
- **Blue gradient on CTAs:** `bg-gradient-to-r from-blue-500 to-blue-600` with a soft blue glow shadow `0 12–18px 28–40px rgba(59,130,246,0.2–0.3)`.
- **Neutrals:** `slate-950 / slate-900` for text; `slate-500` for secondary copy; `slate-200 / slate-100` for borders; `slate-50 / #fbfcff / #f8fbff` for section tints. Pure white (`#ffffff`) for cards.
- **Semantic:** emerald (`emerald-500/600`) for success / matched, amber (`amber-300/500`) for in-progress, red / destructive at `hsl(0 84% 60%)`.
- **Dark surface** (CTA footer, CRM sales-shell): `slate-900 / slate-950` with subtle blue highlight lines.

### Typography
- **Display / Headlines:** Geist Sans. Weight **500 (medium)**, tight tracking `-0.03em` to `-0.045em`, leading `1.08–1.15`. H1 ranges 2rem mobile → 4rem desktop. `text-balance` used on headlines. `font-headline` class.
- **Body:** Inter. Weight 400/500. Base 15–16px, leading 1.6–1.7. `font-body` class.
- **Mono:** Geist Mono — reserved for CRM timestamps, IDs, numeric columns in tables.
- **Eyebrows:** Inter, weight 600 (semibold), 11–13px, `uppercase`, `tracking-[0.16em]` to `[0.22em]`, color primary blue.

### Spacing
- **Section vertical padding:** `py-24 md:py-36` (marketing) / `py-10–24` (CRM denser).
- **Container:** `max-w-[1240px]` for nav, `max-w-6xl` typical content, `max-w-3xl/4xl` for centered hero copy.
- **Grid gutters:** `gap-2.5` (mobile) → `gap-5` (desktop).
- **Card inner padding:** `p-6 md:p-8` for most, `p-3 md:p-6` for compact benefit cards.
- **Radius scale:** `--radius: 0.75rem` root; in practice pill shapes (`rounded-full`) on buttons/chips, **large radii `rounded-[24px]` / `[28px]` / `[32px]` / `[36px]`** on cards and hero surfaces. The system trends toward **generous rounding**.

### Backgrounds
- **No full-bleed hero photos, no illustrations.** Instead: layered light gradients + subtle grid + soft radial glows.
  - Body base: `linear-gradient(180deg, rgba(248,250,252,0.55) 0%, rgba(255,255,255,0.92) 24%, rgba(248,251,255,0.78) 100%)`.
  - Sections alternate `bg-white` and `bg-[#fbfcff]` / `bg-[#f8fbff]`.
  - `.section-grid`: `linear-gradient` 1px lines at `rgba(148,163,184,0.08)`, 44px grid, masked by `.section-fade` radial fade.
  - `.premium-grid`: same idea at 40px with bluer lines.
  - Blue radial glows: `radial-gradient(circle at top, rgba(59,130,246,0.05–0.08), transparent 30–40%)`.
  - Big blurred blue blobs (`h-[30rem] w-[30rem] rounded-full bg-blue-200/22 blur-[130px]`) placed at the corners of the hero.

### Animation
- **Scroll reveals** are a core motif. Everything above the fold is still; everything below enters on scroll via `ScrollRevealHandler`.
  - Variants: `scroll-fade-up` (translateY 22px), `scroll-scale-in` (scale 0.93), `scroll-from-left` / `scroll-from-right` (translateX 28px), `scroll-blur-in` (blur 8px), `scroll-clip-reveal` (clip-path), `scroll-tilt-in` (perspective rotateX 10deg), `scroll-line-draw` (horizontal bar draw-in).
  - Duration: **0.9–1.1s** — slow, cinematic.
  - Easing: `cubic-bezier(0.16, 1, 0.3, 1)` (expo-out, very soft landing). The 0.72s reveals use `(0.22, 1, 0.36, 1)`.
  - Stagger: `.scroll-delay-1/2/3/4` at 160/320/480/640 ms.
- **Hover tilt:** `.hover-tilt` — `perspective(1000px) rotateX(-2deg) rotateY(2deg) translateY(-3px)`, 0.4s transition. Applied to cards.
- **Float loop** for small ornaments: 6s ease-in-out infinite, ±8px Y.
- **Ticker** for trust logos: 28s linear infinite translateX, pauses on hover.
- **Accordion**: 0.2s ease-out height.

### Hover / press states
- **Buttons:** `hover:scale-[1.01]` + deeper blue shadow. Outline buttons go `hover:bg-white` + heavier shadow. Never opacity-based.
- **Cards:** `hover:-translate-y-1` + stronger shadow (`0_28px_85px_rgba(15,23,42,0.08)`). Sometimes `hover-tilt`.
- **Nav links:** underline draw-in via `after:` pseudo-element, `after:w-0 → after:w-full`, 0.3s.
- **Press:** no explicit shrink on press; relies on browser defaults.

### Borders
- Near-universal `border-slate-100 / -200 / -200/70` — very light, 1px.
- On glass surfaces: `border-white/85 to /90` with translucent white background.
- Radii: buttons/chips = full pill; cards = 24–36px; icon chips = `rounded-xl` / `rounded-2xl`.

### Shadows (outer)
Layered, soft, slate-tinted. Recurring values:
- **xs / resting:** `0 10px 26px rgba(15,23,42,0.05)`
- **sm card:** `0 18px 50px rgba(15,23,42,0.05)` (`.premium-surface`)
- **md card:** `0 20px 60px rgba(15,23,42,0.04–0.05)`
- **lg hover:** `0 28px 85px rgba(15,23,42,0.08)` or `0 26px 80px rgba(15,23,42,0.07)`
- **hero card:** `0 28px 70px rgba(15,23,42,0.10)`
- **blue-glow CTA:** `0 16px 40px rgba(59,130,246,0.24)` / `0 12px 30px rgba(59,130,246,0.24)`

### Inner shadows
- Illustration wells: `shadow-inner` on `rounded-[16–20px]` mini-mockups.
- Glass cards: `shadow-[0_8px_32px_rgba(0,0,0,0.04)]` combined with `backdrop-blur-xl`.

### Transparency and blur
- **Glass navbar:** `bg-white/72 backdrop-blur-3xl` with a white-to-translucent inner gradient; becomes more shadowed on scroll.
- **Glass card:** `.glass-card` = `bg-white/40 backdrop-blur-xl border border-white/40`.
- **Premium surface:** `bg-white/88 + border-white/80 + backdrop-blur-md` — used sparingly on floating elements.
- Blur is a **structural** device (navbar, floating chips, hero card frame), not decorative.

### Capsules vs protection gradients
- Small labels/badges are **capsules** (`rounded-full`, small horizontal padding, thin colored border + tinted fill). Examples: `border-emerald-100 bg-emerald-50 text-emerald-600`, `border-blue-100 bg-blue-50 text-primary`.
- Eyebrows sit on the page directly (no capsule) — just a blue dot + uppercase text.
- Hero's "SERVICE LOCATIF EXTERNALISÉ" IS capsule-wrapped because it floats over a busy background.

### Layout rules
- **Fixed glass navbar** top, with mobile-menu panel that expands below it.
- **Sticky CRM topbar** (`position: sticky; top: 0`) over a 248px fixed sidebar.
- Marketing sections use **asymmetric two-column intro**: eyebrow + title on the left, supporting paragraph on the right, end-aligned.
- Cards sit on tinted section backgrounds (`#fbfcff`) more often than on pure white, to let white surfaces pop.

### Imagery color vibe
There is essentially no photography in the codebase. Mock dashboards and tiny UI illustrations are rendered in CSS using the brand palette: **cool, pale, white + slate + blue-50**, never warm. If placeholder imagery is needed, the brief is: *cool, bright, Scandi-minimal, lots of whitespace, no grain.*

### Corner radii summary
- Buttons, chips, capsules → `rounded-full`
- Icon tiles → `rounded-xl` (12px) or `rounded-2xl` (16px)
- Cards → `rounded-[24px]` to `rounded-[32px]`
- Hero front frame → `rounded-[36px]`
- Input / form field → `rounded-md` (calc(0.75rem - 2px))

### Card anatomy
1. Optional illustration well (tiny dashboard vignette, `rounded-[16–24px]` + inner shadow).
2. Icon chip — `h-9 w-9` to `h-11 w-11`, `border-blue-100 bg-blue-50 text-primary shadow-sm`, `rounded-xl` or `rounded-2xl`.
3. Optional eyebrow caps-label.
4. Title in Geist Sans, medium weight.
5. Description in Inter, slate-500.
6. Optional bullet list with blue dots or blue-50 check chips.

---

## ICONOGRAPHY

- **Library:** [`lucide-react`](https://lucide.dev/) v0.475. It is the ONLY icon system in the codebase. Used consistently at **`h-5 w-5`** inside `h-10 w-10` / `h-11 w-11` icon chips; smaller at `h-3.5 w-3.5` inside chips/capsules; larger at `h-10 w-10` inside `w-20 h-20` About-page tiles.
- **Stroke style:** Lucide default — 2px stroke, outline, rounded linecaps/joins, squared proportions. No filled icons. No mixed sets.
- **Color:** almost always `text-primary` (blue-500) when inside a blue-tinted chip, or `text-slate-400/500` when inline in text.
- **Typical usage:** `Sparkles`, `ArrowRight`, `BadgeCheck`, `Building2`, `Layers3`, `MessageSquareMore`, `ShieldCheck`, `Users2`, `ClipboardCheck`, `Inbox`, `Route`, `CheckCircle2`, `Target`, `TrendingUp`, `CircleDollarSign`, `ScanSearch`, `MessagesSquare`, `Menu`, `X`, `Filter`, `Users`. For CRM: dashboard, pipeline, calendar, search, bell, settings.
- **No emoji.** Not in copy, not in UI. This is enforced by the operational, formal tone.
- **No unicode symbols as icons** (except the occasional `✓` or `—` in micro-illustrations — the code uses a literal `✓` string in one Benefits card, rendered in emerald).
- **No custom SVG icons** beyond the favicon (`FL` wordmark on a blue-500 rounded square, see `assets/favicon.svg`).
- **No icon font.** No sprite sheet.
- **Logo:** `FL` white semibold on a blue-500→600 linear gradient rounded square (`rounded-xl`, 34×34 in nav / 32×32 in footer). Paired with the wordmark "FluxLocatif" in semibold 18px slate-900.

**This design system loads Lucide from CDN** (`https://cdn.jsdelivr.net/npm/lucide@latest/dist/umd/lucide.js`) for parity with the codebase. Do not substitute another icon set.

---

## Caveats / pending work

- **Fonts:** Geist Sans & Geist Mono are served via Google Fonts CDN (`@fontsource`/Google) — the production site uses the `geist` npm package's bundled files. If pixel-perfect metrics matter, replace with the actual `.woff2` from `node_modules/geist`.
- **No Figma** was provided; all design context is lifted from the codebase.
- **CRM data** comes from mock files (`src/lib/crm/data.ts`, `src/lib/sales/mock-data.ts`) — the UI kit uses a small, typed subset.

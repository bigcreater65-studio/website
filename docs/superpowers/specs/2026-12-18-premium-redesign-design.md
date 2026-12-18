# Premium Dynamic Redesign — Phase 1 (Design System + Home Page)

Status: draft, pending approval
Owner: naina2002rathore@gmail.com (Bigcreater65)
Repo: `website/` (React 19 + TypeScript + Vite + Tailwind v4 + React Three Fiber/Drei + Motion + GSAP)

## 1. Intent & why

The current site (white background, blue/cyan brand gradient, Space Grotesk/Inter, a soft 3D blob behind a "BUILD. INNOVATE. GROW." headline, simple fade-up entrances) is clean but reads as a generic SaaS template. The business wants it to feel **premium and dynamic** instead — closer to the feel of Linear, Stripe, and Apple's product pages: dark/high-contrast canvas, confident oversized typography, scroll-driven storytelling rather than static sections, and motion that explains or reveals rather than decorates.

This matters because the site is the company's own portfolio piece — it's selling software + design capability, so it needs to visibly demonstrate that capability.

## 2. Goals

- A new dark, editorial visual identity (color tokens, type scale, spacing) that reads as premium, not templated.
- A reimagined Home page where the Hero is a scroll-choreographed centerpiece (Three.js/R3F scene driven by GSAP ScrollTrigger), and the sections below it (Services, Process, Portfolio preview, FAQ, final CTA) are restyled to match.
- Reusable design tokens/components so Phase 2 (remaining pages) can adopt them without re-deriving decisions.
- Keep Lighthouse performance/accessibility where it is today or better (current site is a static SPA; LCP/CLS discipline already exists in `Hero3D.tsx`'s deferred-mount pattern — preserve that discipline).

## 3. Non-goals (this phase)

- Rewriting About, Portfolio, ServicesHub/ServiceDetail, Contact, BlogIndex/BlogPost, Privacy/Terms, JaipurLanding, NotFound. These inherit the new design tokens in Phase 2 but are not redesigned now.
- Activating `Testimonials.tsx` (still no real client testimonials — stays out of scope per the site's own README).
- Changing routing, SEO/JSON-LD logic, the blog content/cluster data, or the GitHub Pages deploy pipeline.
- Content/copy rewrite — headline/section copy may be lightly adjusted to fit new layout rhythm, but messaging strategy is unchanged.

## 4. Anti-goals (would be a failure even if "done")

- Motion that's decorative rather than meaningful (bouncy/elastic easing, parallax with no purpose) — references all use restrained, physically-plausible motion.
- Breaking `prefers-reduced-motion` support — every GSAP/R3F/Motion addition must respect it (existing `Hero3D.tsx` and `useScrollReveal.ts` already do this; new code follows the same pattern).
- Regressing performance: no blocking 3D on first paint, no uncapped particle/geometry counts, no CLS from late-loading hero content.
- Losing brand recognition entirely — this should still read as *Bigcreater65* (blue/cyan lineage carried into the dark palette), not a generic "dark SaaS" reskin.

## 4a. Resolved during builder check

A review pass before implementation surfaced three architectural forks. Resolved as follows:

1. **Theme scope: Home-only, not global.** The dark tokens apply only on the Home route (via a theme-scoping wrapper/data-attribute around Home's tree), not by flipping `index.css`'s `@theme` block globally. Every other page (About, Portfolio, Contact, Blog, etc. — all non-goals for this phase) keeps rendering with today's light tokens untouched until its own Phase 2 pass. This avoids shipping a site where light-authored pages suddenly sit on a dark-navy background with broken contrast.
2. **Header/Footer: theme-aware, not globally dark.** `Header.tsx`/`Footer.tsx` render on every route, so they get a dark *variant* that activates only while on Home (same component, same API, style driven by the active theme context from #1) — not a permanent global dark redesign. Leaving Home for an unredesigned page shouldn't jolt between a dark nav and a light page.
3. **Hero scroll-pin/scrub: desktop/tablet only.** The pinned, scroll-scrubbed Hero (R3F camera + headline tied to `scrub: 1`) runs above a mobile breakpoint only. Below it, the Hero renders as a simpler load-triggered reveal (fade/slide, no pin) — GSAP ScrollTrigger pinning is fragile on mobile Safari/Chrome (address-bar resize causes jumpy recalculation), and most marketing-site traffic is mobile.

These change the implementation shape (theme scoping + a breakpoint-aware Hero variant are new, non-trivial pieces not just "restyle in place") but keep the phase's scope and goals unchanged.

4. **One new dependency added: Kokonut UI.** A shadcn-style copy-paste component library (buttons, cards, inputs, text effects) built on Tailwind + `motion` — it layers onto the `motion` dependency already in the project rather than adding a new animation engine. Installed via the shadcn CLI per-component (source copied into the repo, not a compiled package dependency). **Anime.js and "Backlit UI" are explicitly dropped** — confirmed not needed; GSAP + Motion + Kokonut UI cover all motion/animation needs for this phase, keeping to one animation engine (GSAP for scroll choreography, Motion for micro-interactions, which Kokonut UI's components already use internally).

## 5. Constraints

- Must stay inside the current stack: React 19, Tailwind v4 (CSS `@theme` tokens, not a JS config), React Three Fiber + Drei, `motion` (the renamed Framer Motion package), GSAP + ScrollTrigger (already a dependency), React Router, react-helmet-async, plus **Kokonut UI** components (installed per-component via shadcn CLI, source lives in-repo).
- Must preserve the deferred/idle-mounted 3D pattern (`Hero3D.tsx`) so the 3D scene never blocks LCP.
- Must preserve existing component contracts where reasonably possible (`Container`, `Button`, `SectionHeading`, `Card`, `Badge` in `src/components/ui.tsx`) — restyle in place rather than fork, so Phase 2 pages keep working against the same primitives.
- Single-maintainer project — favor fewer, well-understood dependencies over adding new animation/UI libraries. No new packages planned beyond what's already installed.

## 6. Approaches considered (recap)

1. **Refinement pass** — keep light theme & structure, polish only. Rejected: wouldn't shed the "SaaS template" feel, which is the actual complaint.
2. **Full re-platform, all pages at once** — rebuild every route's visuals simultaneously. Rejected for this phase: highest risk, delays feedback, touches content-heavy blog pages unnecessarily.
3. **Phased — design system + Home page first, then roll out** — **chosen.** Delivers the biggest visible/emotional change fast, lets the direction be validated on the page that matters most before committing site-wide, and defers work on the 13 blog-cluster files and other routes to a second pass once the system is proven.

## 7. Design system (Phase 1 decisions)

Derived via the `ui-ux-pro-max` design-intelligence skill (dark/editorial/tech-premium query), then adapted to keep brand continuity — not a raw unmodified database match, called out here as my own synthesis:

### Color tokens (dark mode, new defaults)

| Token | Value | Use |
|---|---|---|
| `--color-bg` | `#060814` | page background (near-black navy, not pure black) |
| `--color-bg-secondary` | `#0A0D1C` | alternating section background |
| `--color-card` | `#10142A` | card/surface |
| `--color-ink` | `#F4F6FB` | primary text on dark |
| `--color-muted` | `#8891AC` | secondary text |
| `--color-border` | `#1E2440` | hairline borders |
| `--color-blue` | `#3B6CFF` | primary brand accent (brightened from `#2563EB` for dark-bg contrast) |
| `--color-cyan` | `#22D3EE` | secondary accent / gradient partner, glow effects |

Rationale: this follows the "dark developer tool / API portal" color pattern (near-black bg, `#0F172A`-family surfaces) the design-intelligence search returned, but swaps its green accent for Bigcreater65's existing blue→cyan pair so brand recognition carries over. Light mode is dropped as the default for Phase 1 (this is a from-scratch visual direction, not a dark-mode toggle feature) — **if a light/dark toggle is wanted, that's a separate decision to raise, not assumed here.**

### Typography

Keep the existing pairing — **Space Grotesk** (display/headings) + **Inter** (body/UI) — rather than switching to a generic Inter-everywhere system. It's already distinctive and already brand-established; the gap is scale and treatment, not font choice. Changes:
- Increase the display scale materially (hero headline grows from `text-4xl/5xl/6xl` to something closer to `text-6xl/7xl/8xl` on desktop, tighter tracking) so it reads as confident/editorial like Apple product pages.
- Add a technical label system for eyebrows/mono accents: `Inter` 500, uppercase, `+0.08em` tracking, small-caps feel — already partly present in `Eyebrow`, extend it site-wide for a consistent "precision" signature (this is the detail the Inter-system search called out as the thing that reads as premium/technical).

### Motion

Tiered per the GSAP guidance pulled above:
- **Hero**: scroll-scrubbed — `ScrollTrigger` with `scrub: 1` (not `onEnter`) driving both the R3F camera/scene and headline reveal, pinned for one viewport height max (never more than one pin on the page, per the "don't pin more than 1-2 sections" guidance — Home gets exactly one: the Hero).
- **Headline**: `SplitText` char-stagger reveal on load (`expo.out`, ~0.6s, stagger 0.015), with `split.revert()` on unmount and a plain-fade fallback if `SplitText` licensing is a blocker (fallback: existing `power2.out` fade-up).
- **Section reveals**: keep `useScrollReveal.ts` as-is (`power2.out`, stagger 0.08–0.12, `toggleActions: play none none reverse` semantics already correct) — extend its usage to the restyled Services/Process/Portfolio sections rather than rewriting it.
- **Micro-interactions** (buttons, cards, nav): `motion` (Framer Motion) for hover/tap states — magnetic-feeling button press (scale 0.97 on tap, spring), card hover lift tied to existing `Card` component.
- Every new ScrollTrigger/SplitText addition must include the `prefers-reduced-motion` branch, matching the existing pattern in `Hero3D.tsx` / `useScrollReveal.ts`.

### Hero 3D scene

Upgrade `Hero3DScene.tsx` from a static blob/gradient to something with more craft — exact look is an implementation decision for the builder within this budget: GPU-light (segment-count tiers per the Three.js guidance: hero object 32–64 segments, background/particle elements 6–16), no new shadow-casting lights, continues to mount only after idle/first-paint via the existing `Hero3D.tsx` deferred pattern, and ties into the scroll-scrub above (camera position or material uniform driven by scroll progress, not just autoplay).

### Kokonut UI setup

This project isn't currently a shadcn/ui project (no `components.json`, no `cn()` utility). Kokonut UI's CLI install path expects that scaffolding. The builder has two options, left to their judgment: (a) do the minimal shadcn init (`components.json` + `cn()` helper via `clsx`/`tailwind-merge`, both already dependencies) so components can be pulled with `npx shadcn@latest add @kokonutui/...`, or (b) copy the specific component source manually from the Kokonut UI docs site without the CLI, for a lighter footprint. Either way, only pull the specific components actually used for Phase 1 (e.g. a particle/animated button, text-effect component for the Hero headline, animated cards) — not the whole library.

### Components affected (restyle in place, same API)

`Container`, `Eyebrow`, `Button`, `SectionHeading`, `Card`, `Badge` in `src/components/ui.tsx`; `index.css` `@theme` tokens; `Hero.tsx`, `Hero3DScene.tsx`, `ServicesSection.tsx`, `ProcessSection` (confirm file name), `FaqSection.tsx`, `FinalCta.tsx`, `ValueProp.tsx`, `PortfolioPreview.tsx`, `Header.tsx`/`Footer.tsx`, `IndustriesSection.tsx`, `QuickCtaStrip.tsx`, `WhyChooseUs.tsx`.

## 8. What's left to the builder

- Exact Hero3D scene concept (shader/particle/geometry choice) within the performance budget above.
- Exact spacing scale values and responsive breakpoints for the new type scale (follow existing Tailwind v4 `@theme` convention in `index.css`).
- Whether `SplitText` is available under the project's GSAP license/version; if not, use the documented fallback.
- Section-by-section layout decisions for Services/Process/Portfolio within the "scroll storytelling, one pin max" direction.
- Confirm exact file name for the Process section (referenced as `src/sections/Process.tsx` in the README but verify before editing).
- Exact mechanism for Home-scoped theming (e.g. a `data-theme="dark"` wrapper div + CSS custom-property overrides scoped under it, vs. a React context) — pick whichever fits Tailwind v4's `@theme` model most cleanly.
- Exact breakpoint for the mobile Hero fallback (e.g. Tailwind `md`/768px) and the simplified reveal's easing/duration, consistent with `useScrollReveal.ts`'s existing values.

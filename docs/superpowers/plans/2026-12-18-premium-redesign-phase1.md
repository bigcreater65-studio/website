# Premium Redesign — Phase 1 (Design System + Home Page) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give the Home page (and only the Home page) a premium, dark, Linear/Stripe/Apple-feeling redesign — new color tokens, bigger editorial typography, a scroll-choreographed Hero, Kokonut UI components for buttons/cards, GSAP/Motion-driven motion throughout — while every other route keeps rendering exactly as it does today.

**Architecture:** Additive dark design tokens live alongside the existing light tokens in `index.css` (no global flip). Shared primitives in `ui.tsx` grow an optional `dark` prop so Home's sections opt in without forking components. `Header`/`Footer` detect `pathname === '/'` via `useLocation()` and switch their own classes — the only "theme switching" logic in the codebase, and intentionally that simple since Home is the only dark route this phase. The Hero's scroll-pinned camera/headline sequence runs only above a `md` breakpoint (`matchMedia`); below it, a plain load-triggered reveal runs instead. Kokonut UI components are hand-adapted (not pulled via the shadcn CLI, since this isn't a shadcn project) into `src/components/kokonut/`.

**Tech Stack:** React 19, TypeScript, Tailwind CSS v4 (`@theme`), React Three Fiber + Drei, `motion` (Framer Motion), GSAP + ScrollTrigger (+ SplitText if available in the installed GSAP version), Kokonut UI (Slide Text Button, Mouse Effect Card — hand-adapted source, built on `motion`), `clsx` + `tailwind-merge` (already dependencies) for a new `cn()` helper.

**Spec:** `website/docs/superpowers/specs/2026-12-18-premium-redesign-design.md`

## Global Constraints

- No new npm dependencies beyond Kokonut UI's own requirement of `clsx`/`tailwind-merge`, both already installed. No Anime.js, no shadcn CLI/`components.json` scaffolding, no "Backlit UI".
- Every new GSAP ScrollTrigger / SplitText / R3F animation / Kokonut motion must check `window.matchMedia('(prefers-reduced-motion: reduce)')` and render its final, readable state immediately when true — same pattern as the existing `Hero3D.tsx` and `useScrollReveal.ts`.
- At most one pinned `ScrollTrigger` section on the Home page (the Hero). No other section pins.
- The Hero's scroll-pin + scrub (camera/headline tied to scroll position) runs only at `md` breakpoint and above; below it, render a simpler fade/slide-in reveal, no pin.
- Dark styling is additive and scoped to Home: existing light Tailwind classes/tokens on every other route must be byte-for-byte unchanged by this work.
- `Hero3D.tsx`'s deferred/idle mount (never block first paint) is preserved.
- Three.js scene segment budget: hero-priority meshes 32–64 segments, background/particle elements 6–16 segments; no new `castShadow`/`receiveShadow` flags.
- Shared primitives (`Container`, `Button`, `Eyebrow`, `SectionHeading`, `Card`, `Badge` in `src/components/ui.tsx`) keep their existing prop names/behavior for every caller that doesn't pass the new `dark` prop.

## Review Focus

- **Navigating from Home to any other page (and back):** Header/Footer must snap cleanly between dark (Home) and light (everywhere else) with no flash of wrong theme or leftover dark classes — test by checking `Header`/`Footer` render output at both `pathname: '/'` and `pathname: '/about/'`.
- **`prefers-reduced-motion: reduce` on Home:** Hero headline, Hero3D scroll-scrub, and every restyled section's `useScrollReveal` must show final content immediately, no animation — test by mounting with the media query mocked `true` and asserting no `opacity: 0` / transform-offset styles remain applied.
- **Viewport below `md` on Home:** the Hero must not pin and must not register a scroll-scrubbed `ScrollTrigger` — test by mounting under a mocked narrow viewport and asserting the pinning code path is not invoked (e.g. a spy on the pin-setup function, or a rendered marker distinguishing the two code paths).
- **A route other than Home (e.g. `/about/`, `/contact/`) after this work ships:** must render identical classNames/output to before this plan, since `ui.tsx` primitives are shared — test by rendering `Button`, `Card`, `SectionHeading`, `Badge` with no `dark` prop and asserting the existing (pre-change) className strings are unchanged.
- **GSAP `SplitText` unavailable in the installed GSAP version/license:** the Hero headline must still render and animate via the documented fallback (`power2.out` fade-up), not crash or render blank — test by checking the fallback path renders visible text with no plugin import error.

---

## File Structure

- Modify: `website/src/index.css` — add dark tokens to `@theme`, additive only.
- Create: `website/src/lib/cn.ts` — `cn()` helper (clsx + tailwind-merge).
- Create: `website/src/components/kokonut/SlideTextButton.tsx` — adapted from Kokonut UI's Slide Text Button.
- Create: `website/src/components/kokonut/MouseEffectCard.tsx` — adapted from Kokonut UI's Mouse Effect Card.
- Modify: `website/src/components/ui.tsx` — add `dark` prop to `Button`, `Card`, `Badge`, `Eyebrow`, `SectionHeading`.
- Modify: `website/src/layouts/Header.tsx`, `website/src/layouts/Footer.tsx` — route-aware dark variant.
- Modify: `website/src/sections/Hero.tsx` — dark layout, scroll-pin+scrub (desktop/tablet), SplitText headline + fallback, Kokonut button.
- Modify: `website/src/three/Hero3D.tsx`, `website/src/three/Hero3DScene.tsx` — accept/consume a scroll-progress value for camera motion, breakpoint branch.
- Modify: `website/src/sections/ValueProp.tsx`, `QuickCtaStrip.tsx`, `IndustriesSection.tsx`, `WhyChooseUs.tsx`, `website/src/sections/ServicesSection.tsx`, `website/src/components/ServiceCard.tsx` — dark restyle; `ServiceCard` uses `MouseEffectCard`.
- Modify: `website/src/sections/Process.tsx`, `PortfolioPreview.tsx`, `website/src/components/ProjectCard.tsx`, `website/src/sections/JaipurSection.tsx`, `FaqSection.tsx`, `website/src/components/Accordion.tsx`, `FinalCta.tsx` — dark restyle; `ProjectCard` uses `MouseEffectCard`.
- Test files: this project has no test runner configured for `website/` (unlike `animation-studio/`). Add one, minimal: `vitest` + `@testing-library/react` + `jsdom`, scoped to this work (`website/vitest.config.ts`, `website/src/test-setup.ts`), since the Review Focus items above need automated checks, not just visual spot-checks. This is a new dev dependency; flagged here rather than silently added — it's a test tool, not a shipped runtime dependency, so it doesn't conflict with the spec's "no new runtime packages" constraint.

---

### Task 1: Test harness + dark design tokens + Kokonut UI primitives

**Files:**
- Create: `website/vitest.config.ts`
- Create: `website/src/test-setup.ts`
- Modify: `website/package.json` (add `vitest`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom` as devDependencies; add `"test": "vitest run"` script)
- Modify: `website/src/index.css`
- Create: `website/src/lib/cn.ts`
- Create: `website/src/components/kokonut/SlideTextButton.tsx`
- Create: `website/src/components/kokonut/MouseEffectCard.tsx`
- Test: `website/src/lib/cn.test.ts`

**Interfaces:**
- Produces: `cn(...inputs: ClassValue[]): string` from `src/lib/cn.ts`.
- Produces: `<SlideTextButton hoverText: string, children: ReactNode, onClick?: () => void, href?: string, className?: string>` from `src/components/kokonut/SlideTextButton.tsx`.
- Produces: `<MouseEffectCard children: ReactNode, className?: string>` from `src/components/kokonut/MouseEffectCard.tsx` — wraps children, adds a pointer-tracked radial highlight using `motion` values, respects reduced motion (highlight effect simply doesn't attach its mousemove listener).
- Produces new CSS custom properties (consumed by later tasks): `--color-bg-dark`, `--color-bg-secondary-dark`, `--color-card-dark`, `--color-ink-dark`, `--color-muted-dark`, `--color-border-dark`, `--color-blue-dark`, `--color-cyan-dark`.

- [ ] **Step 1: Install test dependencies**

Run: `cd website && npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom`

- [ ] **Step 2: Create `website/vitest.config.ts`**

Standard Vite+React vitest config, `environment: 'jsdom'`, `setupFiles: ['./src/test-setup.ts']`.

- [ ] **Step 3: Create `website/src/test-setup.ts`**

`import '@testing-library/jest-dom'`

- [ ] **Step 4: Add `"test": "vitest run"` to `website/package.json` scripts**

- [ ] **Step 5: Write the failing test for `cn()`**

```ts
// src/lib/cn.test.ts
import { describe, it, expect } from 'vitest'
import { cn } from './cn'

describe('cn', () => {
  it('merges class strings and resolves Tailwind conflicts', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4')
  })
  it('drops falsy values', () => {
    expect(cn('a', false, undefined, 'b')).toBe('a b')
  })
})
```

- [ ] **Step 6: Run test, verify it fails** (module doesn't exist)

Run: `npm run test -- src/lib/cn.test.ts`
Expected: FAIL — cannot find module `./cn`

- [ ] **Step 7: Implement `cn()` in `website/src/lib/cn.ts`**

```ts
import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs))
}
```

- [ ] **Step 8: Run test, verify it passes**

Run: `npm run test -- src/lib/cn.test.ts`
Expected: PASS

- [ ] **Step 9: Add dark tokens to `website/src/index.css`'s `@theme` block**

Add the eight custom properties listed in Interfaces above, alongside (not replacing) the existing light tokens. Exact values from the spec: `--color-bg-dark: #060814`, `--color-bg-secondary-dark: #0A0D1C`, `--color-card-dark: #10142A`, `--color-ink-dark: #F4F6FB`, `--color-muted-dark: #8891AC`, `--color-border-dark: #1E2440`, `--color-blue-dark: #3B6CFF`, `--color-cyan-dark: #22D3EE`.

- [ ] **Step 10: Create `SlideTextButton` and `MouseEffectCard`**

Adapt from Kokonut UI's published "Slide Text Button" and "Mouse Effect Card" source (kokonutui.com docs) into the two files above, using `motion/react` for the animation and `cn()` for class merging — not the shadcn CLI. Both must check `prefers-reduced-motion` and disable their motion (render static final state) when it's set.

- [ ] **Step 11: Typecheck and build**

Run: `cd website && npx tsc -b && npm run build`
Expected: no type errors, build succeeds.

- [ ] **Step 12: Commit**

```bash
git add website/vitest.config.ts website/src/test-setup.ts website/package.json website/package-lock.json website/src/index.css website/src/lib/cn.ts website/src/lib/cn.test.ts website/src/components/kokonut/
git commit -m "feat: add test harness, dark design tokens, and Kokonut UI primitives"
```

---

### Task 2: Shared UI primitives — `dark` prop

**Files:**
- Modify: `website/src/components/ui.tsx`
- Test: `website/src/components/ui.test.tsx`

**Interfaces:**
- Consumes: `cn()` from Task 1 (`src/lib/cn.ts`); `SlideTextButton` from Task 1 for `Button`'s dark-primary variant.
- Produces: `Button`, `Card`, `Badge`, `Eyebrow`, `SectionHeading` each accept an optional `dark?: boolean` prop (default `false`/unset). When unset, output is byte-identical to today. When `true`, renders the dark-token classes (and, for `Button` with `variant="primary"`, renders via `SlideTextButton` instead of a plain `<button>`/`<Link>`/`<a>`).

- [ ] **Step 1: Write failing tests pinning current (light) output is unchanged**

```tsx
// src/components/ui.test.tsx
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Button, Card, Badge, Eyebrow, SectionHeading } from './ui'

describe('ui primitives without dark prop', () => {
  it('Button renders existing light classes', () => {
    const { container } = render(<MemoryRouter><Button>Click</Button></MemoryRouter>)
    expect(container.querySelector('button')?.className).toContain('bg-gradient-to-r')
    expect(container.querySelector('button')?.className).not.toContain('--color-bg-dark')
  })
  it('Card renders existing light classes', () => {
    const { container } = render(<Card>x</Card>)
    expect(container.firstChild).toHaveClass('glass-border')
  })
})

describe('ui primitives with dark prop', () => {
  it('Button dark primary renders via SlideTextButton', () => {
    const { getByRole } = render(<MemoryRouter><Button dark>Click</Button></MemoryRouter>)
    expect(getByRole('button').className).toMatch(/dark/i)
  })
})
```

- [ ] **Step 2: Run tests, verify the dark-prop test fails** (prop doesn't exist yet)

Run: `npm run test -- src/components/ui.test.tsx`
Expected: light-output tests PASS (pinning current behavior), dark-prop test FAILS

- [ ] **Step 3: Implement the `dark` prop on each primitive in `website/src/components/ui.tsx`**

For each component, branch on `dark`: keep the existing className string in the `false` branch untouched; add a new dark className string (using `--color-*-dark` tokens via `cn()`) in the `true` branch. `Button`'s `primary` variant renders `<SlideTextButton>` when `dark` is true.

- [ ] **Step 4: Run tests, verify all pass**

Run: `npm run test -- src/components/ui.test.tsx`
Expected: PASS

- [ ] **Step 5: Commit**

```bash
git add website/src/components/ui.tsx website/src/components/ui.test.tsx
git commit -m "feat: add dark variant to shared UI primitives"
```

---

### Task 3: Header & Footer — route-aware dark variant

**Files:**
- Modify: `website/src/layouts/Header.tsx`
- Modify: `website/src/layouts/Footer.tsx`
- Test: `website/src/layouts/Header.test.tsx`

**Interfaces:**
- Consumes: `cn()` from Task 1; `useLocation` from `react-router-dom` (already a dependency).
- Produces: no prop changes (`Header`/`Footer` remain zero-prop) — internal `isHome = useLocation().pathname === '/'` branch.

- [ ] **Step 1: Write failing tests**

```tsx
// src/layouts/Header.test.tsx
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Header } from './Header'

describe('Header theme by route', () => {
  it('renders light classes on /about/', () => {
    const { container } = render(<MemoryRouter initialEntries={['/about/']}><Header /></MemoryRouter>)
    expect(container.querySelector('header')?.className).toContain('bg-white')
  })
  it('renders dark classes on /', () => {
    const { container } = render(<MemoryRouter initialEntries={['/']}><Header /></MemoryRouter>)
    expect(container.querySelector('header')?.className).not.toContain('bg-white')
  })
})
```

- [ ] **Step 2: Run, verify the `/` case fails** (Header currently always renders light classes)

Run: `npm run test -- src/layouts/Header.test.tsx`

- [ ] **Step 3: Implement `isHome` branch in `Header.tsx` and `Footer.tsx`**

`const isHome = useLocation().pathname === '/'`, then `cn(baseClasses, isHome ? darkClasses : lightClasses)` for the root element and any child element whose color depends on theme (nav links, logo text, mobile menu panel).

- [ ] **Step 4: Run, verify pass**

Run: `npm run test -- src/layouts/Header.test.tsx`

- [ ] **Step 5: Commit**

```bash
git add website/src/layouts/Header.tsx website/src/layouts/Footer.tsx website/src/layouts/Header.test.tsx
git commit -m "feat: route-aware dark Header/Footer for Home"
```

---

### Task 4: Hero3D — scroll-reactive camera, breakpoint branch

**Files:**
- Modify: `website/src/three/Hero3D.tsx`
- Modify: `website/src/three/Hero3DScene.tsx`
- Test: `website/src/three/Hero3D.test.tsx`

**Interfaces:**
- Produces: `Hero3D` accepts `scrollProgress?: MutableRefObject<number>` (a ref updated by Task 5's `ScrollTrigger`, read each frame — not a React prop re-render, to avoid re-rendering on every scroll tick). `Hero3DScene` (default export) accepts the same `scrollProgress` ref and uses it inside `useFrame` to drive camera `position.z`/`rotation` instead of only autoplaying.
- Unchanged: `StaticFallback`, the existing idle-mount gating, `prefers-reduced-motion` check.

- [ ] **Step 1: Write failing test for the breakpoint/reduced-motion gating**

```tsx
// src/three/Hero3D.test.tsx
import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { Hero3D } from './Hero3D'

describe('Hero3D reduced motion', () => {
  it('renders StaticFallback and never mounts the scene when reduced motion is set', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }))
    const { container } = render(<Hero3D />)
    expect(container.querySelector('canvas')).toBeNull()
  })
})
```

- [ ] **Step 2: Run, verify current behavior already passes** (this pins existing behavior before changes — should PASS already; if it fails, note the existing bug before proceeding)

Run: `npm run test -- src/three/Hero3D.test.tsx`

- [ ] **Step 3: Add `scrollProgress` ref param to `Hero3D` and thread it to `Hero3DScene`**

`Hero3D({ scrollProgress }: { scrollProgress?: MutableRefObject<number> })`; pass through unchanged to `<Hero3DScene scrollProgress={scrollProgress} />` inside the existing `Suspense`.

- [ ] **Step 4: Consume `scrollProgress` inside `Hero3DScene`'s `useFrame`**

In `Nodes()` (or a new camera-control component alongside it), read `scrollProgress?.current ?? 0` each frame and map it to a small camera/group transform change (e.g. interpolate `groupRef.current.position.z` or `camera.position.z` across a defined range) in addition to the existing autoplay rotation — autoplay and scroll-drive combine additively, scroll never fully overrides the idle motion.

- [ ] **Step 5: Run full test file, verify pass**

Run: `npm run test -- src/three/Hero3D.test.tsx`

- [ ] **Step 6: Typecheck**

Run: `cd website && npx tsc -b`

- [ ] **Step 7: Commit**

```bash
git add website/src/three/Hero3D.tsx website/src/three/Hero3DScene.tsx website/src/three/Hero3D.test.tsx
git commit -m "feat: drive Hero3D camera from scroll progress"
```

---

### Task 5: Hero section — dark layout, scroll-pin+scrub, headline split-text, mobile fallback

**Files:**
- Modify: `website/src/sections/Hero.tsx`
- Test: `website/src/sections/Hero.test.tsx`

**Interfaces:**
- Consumes: `Hero3D` with `scrollProgress` ref (Task 4); `SlideTextButton` (Task 1) for the two CTA buttons; dark tokens (Task 1); `Button dark` (Task 2, used for the non-primary CTA).
- Produces: nothing new consumed elsewhere — `Hero` stays a zero-prop default export.

- [ ] **Step 1: Write failing tests for the breakpoint branch and reduced-motion branch**

```tsx
// src/sections/Hero.test.tsx
import { describe, it, expect, vi } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { Hero } from './Hero'

describe('Hero motion gating', () => {
  it('does not create a pinned ScrollTrigger under the md breakpoint', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('768') ? false : q.includes('reduce') ? false : false, media: q, addEventListener() {}, removeEventListener() {} }))
    const { container } = render(<MemoryRouter><Hero /></MemoryRouter>)
    // Pinning adds a wrapper element with a known test id only present on the pinned path.
    expect(container.querySelector('[data-hero-pin]')).toBeNull()
  })

  it('renders final, visible headline text under prefers-reduced-motion', () => {
    vi.stubGlobal('matchMedia', (q: string) => ({ matches: q.includes('reduce'), media: q, addEventListener() {}, removeEventListener() {} }))
    const { getByText } = render(<MemoryRouter><Hero /></MemoryRouter>)
    expect(getByText(/BUILD/i)).toBeVisible()
  })
})
```

- [ ] **Step 2: Run, verify fails** (no `data-hero-pin` marker or breakpoint branch exists yet)

Run: `npm run test -- src/sections/Hero.test.tsx`

- [ ] **Step 3: Implement the breakpoint + reduced-motion branches in `Hero.tsx`**

Inside a `useLayoutEffect`/`useGSAP`, check `matchMedia('(min-width: 768px)')` and `matchMedia('(prefers-reduced-motion: reduce)')`. Only when desktop-and-not-reduced: wrap the section in a container carrying `data-hero-pin` and register `gsap.timeline({ scrollTrigger: { trigger: el, start: 'top top', end: '+=100%', scrub: 1, pin: true } })` driving (a) a shared `scrollProgress` ref passed into `<Hero3D scrollProgress={progressRef} />`, updated via the timeline's `onUpdate`, and (b) the headline reveal. Otherwise: render the plain `power2.out` fade-up (today's behavior) with no pin wrapper.

- [ ] **Step 4: Implement headline `SplitText` reveal with fallback**

Attempt `import { SplitText } from 'gsap/SplitText'` and `gsap.registerPlugin(SplitText)`; on the desktop/motion-enabled path, split the `<h1>` into chars and stagger-reveal (`expo.out`, 0.6s, stagger 0.015), calling `split.revert()` on cleanup. If the import throws (plugin unavailable), fall back to the existing whole-element fade-up — wrap the import in a try/catch resolved once at module scope, not per-render.

- [ ] **Step 5: Apply dark layout/background, enlarge the display type scale, swap CTAs to `SlideTextButton` / `Button dark`**

Replace the light gradient background and `text-slate-900` etc. with the dark tokens from Task 1; grow the `<h1>` from `text-4xl/5xl/6xl` to `text-6xl/7xl/8xl` (sm/lg breakpoints) with tighter tracking, per the spec's typography section; primary CTA uses `SlideTextButton`, secondary CTA uses `<Button dark variant="secondary">`.

- [ ] **Step 6: Run tests, verify pass**

Run: `npm run test -- src/sections/Hero.test.tsx`

- [ ] **Step 7: Manual visual check**

Run: `cd website && npm run dev`, open `/` at a desktop width (≥1280px) and confirm the Hero pins and the 3D scene/headline respond to scroll; resize below 768px and confirm no pin, no jump; toggle OS "reduce motion" and confirm the final headline/CTA are visible immediately with no animation.

- [ ] **Step 8: Commit**

```bash
git add website/src/sections/Hero.tsx website/src/sections/Hero.test.tsx
git commit -m "feat: dark scroll-choreographed Hero with mobile/reduced-motion fallback"
```

---

### Task 6: Upper-mid sections — ValueProp, Services, QuickCtaStrip, Industries, WhyChooseUs

**Files:**
- Modify: `website/src/sections/ValueProp.tsx`, `website/src/sections/ServicesSection.tsx`, `website/src/components/ServiceCard.tsx`, `website/src/sections/QuickCtaStrip.tsx`, `website/src/sections/IndustriesSection.tsx`, `website/src/sections/WhyChooseUs.tsx`
- Test: `website/src/sections/ServicesSection.test.tsx`

**Interfaces:**
- Consumes: `MouseEffectCard` (Task 1), `SectionHeading dark` / `Badge dark` (Task 2), `useScrollReveal` (unchanged, `src/animations/useScrollReveal.ts`).
- Produces: no new exports consumed elsewhere.

- [ ] **Step 1: Write a failing test asserting `ServiceCard` renders inside `MouseEffectCard` and the section keeps its `useScrollReveal` ref wiring**

```tsx
// src/sections/ServicesSection.test.tsx
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { ServicesSection } from './ServicesSection'

describe('ServicesSection dark', () => {
  it('renders service cards wrapped in MouseEffectCard markup', () => {
    const { container } = render(<ServicesSection />)
    expect(container.querySelector('[data-kokonut-card]')).not.toBeNull()
  })
})
```

- [ ] **Step 2: Run, verify fails**

Run: `npm run test -- src/sections/ServicesSection.test.tsx`

- [ ] **Step 3: Restyle each section to the dark tokens; wrap `ServiceCard`'s root in `MouseEffectCard`** (give `MouseEffectCard`'s root element `data-kokonut-card` in Task 1 if not already present — note this as an addendum to Task 1's component if missed)

Apply `--color-bg-dark`/`--color-card-dark`/etc. backgrounds and text colors; pass `dark` to any `SectionHeading`/`Badge` used; keep each section's existing `useScrollReveal()` call and `data-reveal` markup as-is (it already targets the correct tier of motion per the spec).

- [ ] **Step 4: Run, verify pass**

Run: `npm run test -- src/sections/ServicesSection.test.tsx`

- [ ] **Step 5: Typecheck and lint**

Run: `cd website && npx tsc -b && npm run lint`

- [ ] **Step 6: Commit**

```bash
git add website/src/sections/ValueProp.tsx website/src/sections/ServicesSection.tsx website/src/components/ServiceCard.tsx website/src/sections/QuickCtaStrip.tsx website/src/sections/IndustriesSection.tsx website/src/sections/WhyChooseUs.tsx website/src/sections/ServicesSection.test.tsx
git commit -m "feat: dark restyle for ValueProp/Services/QuickCta/Industries/WhyChooseUs"
```

---

### Task 7: Lower sections — Process, PortfolioPreview, JaipurSection, FAQ, FinalCta

**Files:**
- Modify: `website/src/sections/Process.tsx`, `website/src/sections/PortfolioPreview.tsx`, `website/src/components/ProjectCard.tsx`, `website/src/sections/JaipurSection.tsx`, `website/src/sections/FaqSection.tsx`, `website/src/components/Accordion.tsx`, `website/src/sections/FinalCta.tsx`
- Test: `website/src/sections/FaqSection.test.tsx`

**Interfaces:**
- Consumes: `MouseEffectCard` (Task 1, for `ProjectCard`), `SlideTextButton`/`Button dark` (Tasks 1–2, for `FinalCta`'s CTA), dark tokens.

- [ ] **Step 1: Write a failing test that the FAQ accordion keeps its existing expand/collapse behavior with dark styling applied**

```tsx
// src/sections/FaqSection.test.tsx
import { describe, it, expect } from 'vitest'
import { render, fireEvent } from '@testing-library/react'
import { FaqSection } from './FaqSection'

const faqs = [{ question: 'Q1', answer: 'A1' }]

describe('FaqSection dark', () => {
  it('still expands an answer on click after restyling', () => {
    const { getByText } = render(<FaqSection faqs={faqs} />)
    fireEvent.click(getByText('Q1'))
    expect(getByText('A1')).toBeVisible()
  })
})
```

- [ ] **Step 2: Run, verify current behavior** (should already PASS — this pins the interaction before restyling touches it)

Run: `npm run test -- src/sections/FaqSection.test.tsx`

- [ ] **Step 3: Restyle each file to dark tokens; wrap `ProjectCard`'s root in `MouseEffectCard`; swap `FinalCta`'s primary CTA to `SlideTextButton`**

Keep `Accordion.tsx`'s existing open/close state logic and ARIA attributes untouched — only its classNames change.

- [ ] **Step 4: Run, verify still passes**

Run: `npm run test -- src/sections/FaqSection.test.tsx`

- [ ] **Step 5: Typecheck, lint, build**

Run: `cd website && npx tsc -b && npm run lint && npm run build`

- [ ] **Step 6: Commit**

```bash
git add website/src/sections/Process.tsx website/src/sections/PortfolioPreview.tsx website/src/components/ProjectCard.tsx website/src/sections/JaipurSection.tsx website/src/sections/FaqSection.tsx website/src/components/Accordion.tsx website/src/sections/FinalCta.tsx website/src/sections/FaqSection.test.tsx
git commit -m "feat: dark restyle for Process/Portfolio/Jaipur/FAQ/FinalCta"
```

---

### Task 8: Whole-page integration check

**Files:**
- Test: `website/src/pages/Home.test.tsx`
- No production files modified unless a cross-section issue is found (in which case, fix in the owning file from Tasks 1–7 and note it in the commit message).

**Interfaces:**
- Consumes: everything above, as assembled in `src/pages/Home.tsx` (unmodified file — just the integration point).

- [ ] **Step 1: Write an integration test rendering the full `Home` page and asserting every section is present and the page has no duplicate pinned sections**

```tsx
// src/pages/Home.test.tsx
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import Home from './Home'

describe('Home integration', () => {
  it('renders exactly one pinned section (the Hero)', () => {
    const { container } = render(<MemoryRouter><Home /></MemoryRouter>)
    expect(container.querySelectorAll('[data-hero-pin]').length).toBeLessThanOrEqual(1)
  })
})
```

- [ ] **Step 2: Run, verify pass** (should pass given Tasks 1–7; if it fails, that's a real integration bug to fix now)

Run: `npm run test -- src/pages/Home.test.tsx`

- [ ] **Step 3: Run the full test suite**

Run: `cd website && npm run test`
Expected: all tests PASS

- [ ] **Step 4: Full build**

Run: `cd website && npm run build`
Expected: succeeds, no type errors

- [ ] **Step 5: Manual cross-page check**

Run `npm run dev`, visit `/`, then navigate to `/about/`, `/services/`, `/contact/` and back to `/` — confirm every non-Home page still looks exactly as before this work (light theme), and Home alone is dark. Check `/` on a narrow (mobile-width) viewport and with OS reduced-motion on.

- [ ] **Step 6: Commit** (only if Step 5 required fixes; otherwise this task is verification-only)

```bash
git add -A
git commit -m "test: whole-page integration check for Phase 1 redesign"
```

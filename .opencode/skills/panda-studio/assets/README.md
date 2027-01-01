# Kit assets — assembly notes

This folder is a ready-to-copy starter kit. The full copy table lives in
`../references/stack-setup.md §2`; this file explains how the pieces fit.

## Import graph

```text
app/layout.tsx
  ├─ fonts (Fontsource, local) + app/globals.css
  └─ SmoothScroll ── lib/gsap.ts, lib/smooth.ts, lenis, gsap, next/navigation
     RevealEngine ── (no deps)
     SiteHeader ── ui/navigation-menu, ui/sheet, Logo, GitHubButton,
                   lib/site-config, lib/smooth, hooks/useActiveSection, motion, lucide
     <page> (Intro on home only)
     SiteFooter ── Logo, lib/site-config, lucide, next/link, next/navigation
     Dock ── ui/tooltip, GithubIcon, hooks/useActiveSection, lib/smooth,
             lib/site-config, motion, lucide

components/Intro.tsx ── lib/site-config
components/Logo.tsx ── lib/site-config, lib/utils
components/GitHubButton.tsx ── GithubIcon, lib/site-config, lib/utils, lucide

components/ui/*        ── @radix-ui/*, lucide, lib/utils, tokens.css theme map
components/reactbits/*
  ScrollReveal ── lib/gsap (gsap + ScrollTrigger), lib/utils
  others       ── motion/react, lib/utils
```

## CSS import order (`app/globals.css`)

```css
@import "tailwindcss";
@import "./styles/tokens.css";   /* tokens, base, typography, reveal, grain */
@import "./styles/rb.css";       /* brand, glare, gh-btn, spotlight, velocity, threads, sheet, tooltip */
@import "./styles/header.css";   /* site header + two-cluster nav + mobile sheet links */
@import "./styles/dock.css";     /* floating dock */
@import "./styles/footer.css";   /* site footer */
@import "./styles/intro.css";    /* brand intro title card */
/* your per-section CSS files next */
```

`tokens.css` must come first: every other file consumes its variables
(`--bg`, `--ivory`, `--line-2`, `--ease-out`, `--font-display`, …).

## What is generic vs brand-specific

- **Generic**: everything in `styles/`, `core/`, `reactbits/`, `ui/`, `qa/`.
  `Threads.tsx` and `intro.css` carry default accent colours — change them in
  one place when remapping the palette.
- **Config-driven**: `chrome/*` reads `lib/site-config.ts` (copy of
  `chrome/site-config.ts`). The example values are Panda's — replace them.
- **Content**: no section components are shipped (they are always
  product-specific). Build them from `../references/section-blueprints.md`.
- **Events/keys to keep aligned**:
  - `introSeen` sessionStorage key — boot script (stack-setup §4).
  - `intro:exit` window event — dispatched by `Intro.tsx`, listened to by
    `SmoothScroll.tsx` (starts Lenis, unlocks scroll).
  - `html.intro-on` class — boot script + `Intro.tsx` + `tokens.css`.
  - `.intro-gate` class — hero entrance elements paused while intro plays.
  - `[data-anchor="flush"]` — anchors that should sit at viewport top
    (hero and pinned/full-screen sections); everything else gets 84px offset.

## Dependencies required by the kit

`next`, `react`, `react-dom`, `typescript`, `tailwindcss`,
`@tailwindcss/postcss`, `motion`, `gsap`, `lenis`, `lucide-react`, `clsx`,
`tailwind-merge`, `class-variance-authority`,
`@radix-ui/react-{accordion,dialog,navigation-menu,separator,slot,tabs,tooltip}`,
`@fontsource-variable/{bricolage-grotesque,instrument-sans,jetbrains-mono}`,
`@fontsource/instrument-serif`.

QA scripts additionally need `playwright-core`, `axe-core` (and `sharp` for
preview composites) installed in a scratch folder — not in the app.

## QA scripts

- `qa/qa-smoke.mjs` — viewport matrix screenshots, horizontal overflow and
  console-error check. It seeds `sessionStorage.introSeen` — keep that key
  aligned with the boot script.
- `qa/qa-axe.mjs` — WCAG 2 A/AA + best-practice audit with axe-core.

See `../references/qa-and-pitfalls.md` for commands and what "pass" means.

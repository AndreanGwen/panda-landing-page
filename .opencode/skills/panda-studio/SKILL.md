---
name: Panda Studio — Dark Editorial Web
description: Design and build premium dark-mode websites (landing pages, product showcases, portfolios, multi-page marketing sites) with the Panda Studio art direction — ink-black canvas, ivory editorial typography, functional accent colour, cinematic intro, React Bits-style motion components, shadcn/ui, GSAP ScrollTrigger, Lenis and Motion on Next.js App Router + Tailwind v4. Use this skill whenever the user wants a new website, landing page, redesign, visual enhancement, or a dark/premium/immersive/awwwards-style web experience, or asks to use the "Panda Studio" look.
---

# Panda Studio — Dark Editorial Web

A complete playbook + starter kit extracted from the Panda landing page project. It turns "make it premium, immersive, memorable" into a repeatable process: art direction → tokens → shared chrome → distinct section blueprints → signature motion → browser QA.

Use it to build a **new website from scratch** or to **re-design an existing one**. Keep the system; rewrite the brand.

> **Paths**: `assets/…`, `references/…` are relative to the skill's base directory (shown when this skill loads). Copy kit files with the table in `references/stack-setup.md §2`.

## Non-negotiables

1. **Dark mode is the design, not a filter.** Near-black canvas (`#06070a`), layered surfaces, warm ivory text, hairlines, 5% grain, restrained accent glows. No neon overload, no glass on whole cards, no rainbow gradients.
2. **One idea per section.** Every section gets a distinct composition, background level, accent colour and motion signature. Never repeat a 3-card row or the same fade-in.
3. **Typography is the brand.** Bricolage Grotesque display + Instrument Sans UI + Instrument Serif italic accents + JetBrains Mono meta. Huge tight display, quiet body, one italic accent phrase per heading.
4. **Colour is functional.** One dominant accent per view mapped to a product concept (primary, positive, attention, premium, reward, alert). Tints at 5–14%, borders at 20–36%.
5. **Motion must have a job** (orient, reveal, explain, reward). Masked line rises, scrub word reveals, velocity marquees, pinned horizontal stories, interactive state machines, flip numbers, spotlight/tilt hovers — chosen per section, never one global fade.
6. **Real interactions, real facts.** Demos and consoles must reflect actual product rules; labels like "Simulasi · data contoh" are mandatory. Never invent stats, testimonials or repo metrics.
7. **SSR-safe & accessible.** Content is readable without JS, `prefers-reduced-motion` is a first-class mode, axe = 0 violations, keyboard operable controls, proper labels.
8. **Ship after browser review, not after first compile.** Screenshot every section at desktop, tablet and mobile; refine at least one full pass; run production build QA.

## Workflow

### Phase 0 — Discover (before any code)
- Read the repository/docs/product source. Fill the content inventory in `references/copywriting.md §8`: brand, pages, verifiable facts, assets, interactive truths.
- Define scope: single landing page vs landing + sub-pages; existing codebase vs new project.
- If redesigning: audit the current site (layout, typography, motion, weaknesses) and list what to keep.

### Phase 1 — Art direction brief (write it down)
- One paragraph: "Midnight editorial X: ink canvas, ivory type, {accent} for {concept}, {signature idea 1}, {signature idea 2}."
- Choose 4 accent hues + alert colour, font pairing (default kit stack), radius personality, glass budget, 2–3 **signature ideas**.
- Sketch the page rhythm (table like `references/section-blueprints.md`): band → background → layout → motion signature. Adjacent bands must differ in all four.

### Phase 2 — Scaffold & design system
- Follow `references/stack-setup.md §1–§4`: create Next.js + Tailwind v4 app, install deps, copy kit files, edit `lib/site-config.ts`, wire `app/globals.css` import block, `next.config.mjs` (`output: "export"`, `trailingSlash: true`), root layout with fonts, boot script, shared chrome (`SmoothScroll`, `RevealEngine`, `SiteHeader`, `SiteFooter`, `Dock`).
- Read `references/design-system.md` before styling anything. Adjust tokens to the brand (keep semantic names).
- Set up a scratch QA folder with `playwright-core`, `axe-core`, `sharp` and copy `assets/qa/*.mjs` (`references/qa-and-pitfalls.md §1`).

### Phase 3 — Shared chrome
- `SiteHeader` (two clusters: `SECTION` + `HALAMAN`, default from config), `Dock` (path-aware sections + route shortcuts), `SiteFooter`, `Intro` (home only) + boot script, `SmoothScroll` (Lenis + GSAP + route/hash handling), `RevealEngine`.
- Run the app, check header/dock/footer at 1440 and 390 before building sections.

### Phase 4 — Compose sections (blueprints, not templates)
- Choose from `references/section-blueprints.md` to fit the product; adapt composition and copy — never clone Panda text.
- Default landing rhythm: Intro → Hero (3A or 3B) → Ticker → Manifesto → Interactive Bento → Interactive Demo → Pinned Horizontal Story → Showcase Stage → Ledger + FAQ → GitHub CTA → Closing Band → Footer (+ Dock).
- Sub-page rhythm: condensed hero with console → ticker → 1–2 unique interactive sections (mixer, sticky guide) → ledger/FAQ → compact CTA. See blueprint §16.
- Each section: start from its blueprint, build static layout, add motion, then screenshot and refine before moving on.

### Phase 5 — Motion & React Bits kit
- Read `references/motion-and-interactions.md`. Use 4–7 components from `assets/reactbits/`: `SpotlightCard`, `TiltedCard`, `Threads`, `ScrollVelocity`, `ScrollReveal`, `CountUp`, `AnimatedList`, `InteractiveDotGrid`, `FlipValue`.
- Customise colours/intensity/duration/easing to the section accent; no default demo styling.
- CSS entrance for heroes (paused during intro via `.intro-gate`), reveal engine for below-the-fold, GSAP for scrub/pin, Motion for interactive springs, rAF/canvas for ambient backgrounds. Layers: parallax wrapper → entrance wrapper → float wrapper.

### Phase 6 — Multi-page patterns
- Home path vs sub-pages: section links `#id` on home, `/#id` elsewhere; page links are `Link` pills; logo links home.
- Shared chrome lives in `app/layout.tsx`; `Intro` only on the home page and gated by `location.pathname === homePath` in the boot script.
- `SmoothScroll` handles route changes, deep links (`/#section`, `/sub/#anchor`), history back and re-mount of GSAP pins; `trailingSlash: true`; canonical/sitemap end with `/`.
- Each sub-page has its own metadata, JSON-LD (WebPage + BreadcrumbList + FAQPage when relevant), and an `id="atas"` flush anchor for back-to-top.

### Phase 7 — QA loop (mandatory)
Run gates G2–G11 from `references/qa-and-pitfalls.md`:
- Screenshot every section (desktop 1440), fix visual issues; then 320/390/820/1024/1280/1920 matrix, overflow + console error checks.
- Script interaction tests: every slider, toggle, tab, accordion, demo state machine, copy button, sheet, nav/dock anchor and cross-page link.
- Production: `npm run build`, serve `out/`, axe = 0, deep-link/back/dock tests, canonical/meta check; reduced-motion + no-JS passes.
- Design review: check `section-blueprints.md §17`; list weak sections and refine (spacing, hierarchy, composition, empty areas).
- Regenerate `preview/*.jpg` composites, update README, final `eslint` + `tsc --noEmit` + build, stop servers.

### Phase 8 — Handoff
- Report: direction, pages/sections built, interactions, QA results, commands (`dev`, `build`, `lint`, `typecheck`), env var (`NEXT_PUBLIC_SITE_URL`), where assets/previews live.

## Kit map

| Location | What it gives you |
| --- | --- |
| `references/design-system.md` | Tokens, palette roles, typography scale, surfaces, borders, glow budget, UI patterns, data-viz ring rules, brand adaptation, anti-patterns |
| `references/motion-and-interactions.md` | Easing/duration tokens, intro timeline, hero choreography, scroll patterns, micro-interactions, React Bits map, reduced motion, performance |
| `references/section-blueprints.md` | 17 blueprints: intro, two-cluster header, heroes (device split / console), ticker, manifesto, bento, demo, horizontal pin, theme stage, sticky guide, ledger+FAQ, GitHub CTA, closing, footer+dock, preview card, sub-page, rhythm & avoid-sameness checklist |
| `references/stack-setup.md` | Create app, deps, file copy table, configs, layout + boot script, core wiring, SEO/static export, asset pipeline, QA setup, Next 16 notes |
| `references/qa-and-pitfalls.md` | QA gates, Playwright/axe recipes, 27 hard-won pitfalls with fixes, sign-off checklist |
| `references/copywriting.md` | Voice, headline formulas, labels, CTA microcopy, factual integrity, content inventory template |
| `assets/styles/` | `tokens.css` (tokens+base+reveal+utilities), `rb.css`, `header.css`, `dock.css`, `footer.css`, `intro.css` |
| `assets/core/` | `RevealEngine.tsx`, `SmoothScroll.tsx`, `smooth.ts`, `gsap.ts`, `utils.ts`, `useActiveSection.ts` |
| `assets/reactbits/` | SpotlightCard, TiltedCard, Threads, ScrollVelocity, ScrollReveal, CountUp, AnimatedList, InteractiveDotGrid, FlipValue |
| `assets/ui/` | Customised shadcn/ui: accordion, badge, button, card, navigation-menu, separator, sheet, tabs, tooltip |
| `assets/chrome/` | `site-config.ts` (edit first), Logo, GitHubButton, GithubIcon, Intro, SiteHeader, Dock, SiteFooter |
| `assets/qa/` | `qa-smoke.mjs` (viewport matrix, overflow, console errors, screenshots), `qa-axe.mjs` (WCAG 2 A/AA + best practice) |

## Fast start checklist

```sh
# 1. scaffold + deps (see references/stack-setup.md §1)
# 2. copy kit files per §2 table; edit lib/site-config.ts
# 3. app/globals.css imports tokens → rb → header → dock → footer → intro → your sections
# 4. root layout: fonts + boot script + data-scroll-behavior="smooth" + chrome
# 5. home page: <Intro/> + <main id="konten"> sections
# 6. dev server → screenshots per section → iterate
# 7. npm run lint && npm run typecheck && npm run build → QA on out/ → previews + README
```

## Design DNA cheat sheet

- **Canvas**: `#06070a` / bands `#080a0e` / deep `#040507`; cards `#0d1016 → #090b10`; borders ivory 9–15%; radii 20–28 cards, 13–18 panels, pill buttons.
- **Type**: hero `clamp(3.15rem, 6.9vw, 7rem)` weight 640 lh .92 tracking −.052em; section `clamp(2.7rem, 5.4vw, 5.4rem)` 600 lh .96; italic serif accent `1.1em`; lead 16–19px/1.62 `--text-2`; mono labels 11px uppercase .16em tracking with 18px rule.
- **Accents**: blue `#7f99ff` (data/primary), mint `#69e8c7` (positive), coral `#ff987c` (attention), violet `#b9a4ff` (premium), gold `#f3c867` (reward), alert `#ff7a6e`.
- **Signature motion**: intro card → masked hero lines → velocity ticker → scrub statement → spotlight bento → state-machine demo → pinned horizontal story → theme crossfade → sticky dial guide → sheen CTA + terminal → marquee closing.
- **Craft details**: grain 5%, hairlines everywhere, live dots, orbit rings, corner brackets, mono indexes `01 —`, serif italic accents, underline scribble, 3D phones with floating glass chips, keyboard hints, scroll progress bar.
- **QA hard rules**: axe 0; no console errors; `scrollWidth === innerWidth` at 320–1920; reduced motion + no-JS readable; production build tested.

## Adapting to a new brand

1. Keep semantic token names; remap accent hues + fonts in `tokens.css` and layout imports.
2. Fill `lib/site-config.ts` (brand, sections, pages, dock, footer, intro copy).
3. Replace brand assets (logo tile, illustrations) with optimised WebP; regenerate `public/og.png`; favicon/apple-icon.
4. Write original copy with `references/copywriting.md`; never reuse Panda strings, mascots, numbers, or repo links.
5. Pick 2–3 signature ideas from the blueprints that fit the product; adapt rather than transplant.
6. Grep for leftovers before finishing: `Panda|panda|budget|AndreanGwen|lorem|TODO`.

## Definition of done

- A visitor remembers the intro, the hero visual, at least two interactive moments, and the closing.
- Every section earns its place; nothing is generic or repeated; every claim is true.
- Works on phone, tablet, desktop; keyboard and screen reader friendly; reduced-motion and no-JS respected.
- Clean `lint`, `typecheck`, static `build`; production QA passed; README + previews updated.

# Motion & Interactions

Motion is choreography, not decoration. Every animation must do one of four jobs: **orient** (where am I), **reveal** (what matters here), **explain** (how it works), or **reward** (delight on interaction). If it does none, remove it.

## 1. Tokens & budgets

| Token | Value | Use |
| --- | --- | --- |
| `--ease-out` | `cubic-bezier(0.16, 1, 0.3, 1)` | entrances, reveals, hovers, transforms |
| `--ease-soft` | `cubic-bezier(0.25, 0.8, 0.25, 1)` | dissolves, scroll cues |
| `--ease-spring` | `cubic-bezier(0.34, 1.42, 0.64, 1)` | chips, arrows, icon pops |
| `--ease-out` (CSS `linear(…)` or Motion spring) | `stiffness 140–220, damping 15–24, mass .5–.7` | pointer tilt, dock magnification, number flips |
| Durations | 180–280ms micro · 450–750ms state change · 900–1250ms section entrance · 6–9s ambient loops | |

Rules:

- Animate only `transform`, `opacity`, `clip-path`, `filter` (blur) — never layout properties.
- One entrance language per section; don't repeat the same fade-up on every child. Vary: masked line rise, word illumination, scale-in console, stagger list, horizontal slide.
- Staggers: 60–90ms per item; total entrance ≤ 1.4s.
- Ambient loops (float, orbit, pulse, marquee, threads) run 6–30s, pause off-screen, and must never fight readability.
- `prefers-reduced-motion` is a first-class mode (see §7).

## 2. Intro / brand title card

Sequence (total ≈ 1.9s content + 0.74s dissolve):

| t | Event |
| --- | --- |
| 0.04s | ivory logo coin scales in from 0.55 + blur 14px; ring stroke draws (1.75s) with rotating tick + dashed orbit |
| 0.50s+ | wordmark letters rise from behind an overflow mask, stagger 55ms |
| 1.00s | mono tagline fades up; footer meta + rotating feature words (0.56s each, stagger 0.4s) + 1px gradient progress bar (1.8s) |
| 1.92s | exit begins (aligned via `performance.now()`): remove `html.intro-on`, add `.intro-exit`; overlay dissolves (`opacity 1→0`, `scale 1.05`, `blur 10px`, 0.74s) while coin scales to 2.35× + wordmark lifts; hero `intro-gate` animations (paused during intro) start in the same frame |
| +0.78s | overlay unmounts; dispatch `intro:complete` |

Gating:

- Inline boot script in `<head>` before paint: add `js` class; only add `intro-on` + `sessionStorage.introSeen` when `location.pathname === homePath` **and** no hash **and** no `introSeen` **and** not reduced motion. Safety timeout removes the overlay after 6.5s if React never hydrates.
- Skip: click / pointerdown anywhere or Escape/Enter/Space → fast exit (0.44s). Overlay is `aria-hidden`, cursor pointer, `z-index: 10000`.
- While `html.intro-on`: `overflow: hidden`; `.intro-gate, .intro-gate * { animation-play-state: paused !important }`. Remove the class to start hero entrance.
- The intro component, CSS and boot script live in `assets/chrome/Intro.tsx`, `assets/styles/intro.css`; the boot script is printed in `stack-setup.md`.

## 3. Hero entrance choreography (CSS-only, SSR-safe)

Hero elements use CSS keyframes with `animation-fill-mode: both` and a `--d` delay variable. This avoids hydration issues and keeps the headline readable without JS.

- Badge: fade-down 0.8s at 0.05s.
- Headline lines: each line wrapped in `overflow: hidden`; inner span rises `translateY(114%) rotate(3–4deg)` → none, 1.0s, stagger 85ms. Italic accent line gets a mask wrapper that leaves room for descenders (`padding-bottom: .2em`) plus an SVG scribble underline (`pathLength=1`, stroke-dashoffset 1→0 at +0.72s).
- Lead: rise 22px + blur 6px → 0, 0.95s at 0.46s.
- CTA row: 0.58s; meta chips: 0.70s.
- Console/visual: `budIn` 1.1s at 0.24s — rise 34px, rotate 1.6deg, scale .955, blur 8px.
- Floating chips: spring pop 0.95s, stagger 120ms, then continuous 6.8s float (outer wrapper floats, inner wrapper handles entrance so transforms never collide).
- Never put entrance transforms on an element that also receives Motion-driven transforms (scroll parallax) — wrap them in separate elements.

## 4. Scroll patterns

### 4.1 Reveal engine (`assets/core/RevealEngine.tsx`)

Add `data-reveal="up|down|left|right|scale|blur|mask"` + optional `style={{ "--rd": "120ms" }}` to any element. A single IntersectionObserver adds `.is-in` and `data-revealed="true"`. CSS hides unrevealed elements only under `.js`, so content is readable without JS.

- `data-revealed` is set imperatively and **survives React className rewrites** — never rely on `.is-in` alone for elements whose className changes on state (theme stages, tabs).
- Use `--rd` to stagger siblings (60–120ms), max 5 children.
- Below-the-fold sections only; hero uses §3.

### 4.2 Scroll-scrubbed word reveal (`assets/reactbits/ScrollReveal.tsx`)

Manifesto statements: split into words, dim to opacity .16 + blur 6px + y 18%, scrub to full via GSAP ScrollTrigger (`start: "top 84%"`, `end: "bottom 60%"`, `scrub: 0.55`, `stagger: 0.32`). Highlight key phrase with `.about-hl` (mint marker underline). Use once per page (2 max).

### 4.3 Velocity marquee (`assets/reactbits/ScrollVelocity.tsx`)

Base drift + scroll velocity boost (`useScroll` → `useVelocity` → `useSpring` → factor 0–3.2), direction flips with scroll direction, wrap by measured copy width, 4 copies, pause when off-screen. Tilt the band `rotate(-1.5deg)` with `width: 104%` for energy. Use for a full-bleed ticker after the hero and/or behind closing bands. Two rows: bold display items alternating solid/outlined (`-webkit-text-stroke: 1px rgba(244,241,234,.42)`) + mono sub-row, or a single row with opposite velocity.

### 4.4 Pinned horizontal story (GSAP ScrollTrigger + Lenis)

- Track: `display: flex; width: max-content`; opener panel `56vw`, each chapter `100vw`, `height: 100svh`.
- `gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: "none", scrollTrigger: { trigger: wrap, start: "top top", end: () => "+=" + (track.scrollWidth - innerWidth), pin: true, scrub: 0.75, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: progress bar } })`.
- Wrap in `gsap.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", …)`; revert on unmount; vertical stacked panels by default CSS for mobile/reduced motion/no-JS (`<noscript>` overrides).
- Progress HUD hairline inside viewport; giant outlined ghost time (`-webkit-text-stroke: 1px rgba(244,241,234,.11)`); alternating panels (`.is-flipped` uses `order: -1` on the visual).
- No `containerAnimation` triggers needed inside panels — panel CSS float + scrub movement is enough.

### 4.5 Sticky step guide

- Two columns `.82fr / 1.18fr`; left column `position: sticky; top: 112px` with heading, lead, progress dial (SVG circle `pathLength=100`, dashoffset = 100 − progress%) and CTA; right column 3 tall steps.
- IntersectionObserver with `rootMargin: "-42% 0px -42% 0px"`, `threshold: 0`: step crossing viewport centre sets active index → dial progress, step number colour, line gradient fill (`scaleX 0→1`), title brightness (`html.js .bud-step:not(.is-active) h3 { color: rgba(...,.72) }`).
- Each step ships a mini visual card (mock UI, stacked bar, month compare) animated by `data-reveal` + child transitions.

### 4.6 Parallax & pointer

- Scroll parallax (Motion): `useScroll({ target: section, offset: ["start start", "end start"] })` → `useTransform` to `y`/`rotateZ` on a dedicated wrapper. Disable with `useReducedMotion()` (`style={reduce ? undefined : { y }}`).
- Pointer tilt (`assets/reactbits/TiltedCard.tsx`): max ±4–6°, two springs (`stiffness 140, damping 18, mass .6`), reset on leave, ignored on touch.
- Mouse spotlight (`assets/reactbits/SpotlightCard.tsx`): direct CSS variable updates (`--sx/--sy/--so`) on pointer move — no React state.
- Backgrounds: `Threads` 2D canvas (30fps cap, DPR ≤ 1.5, `lighter` composite, pauses off-screen, single still frame for reduced motion), `InteractiveDotGrid` (two CSS layers; brighter layer masked to a 260px circle at pointer), ambient CSS radial glows.

### 4.7 Counters & flips

- `CountUp`: in-view only, 1.5s `easeOutExpo`, SSR renders final value, no setState before intersection.
- `FlipValue`: `AnimatePresence mode="popLayout"` keyed by formatted value; enter from y .7em + blur 4px, exit to −.7em, 340ms `--ease-out`; use for money readouts, percentages, step numbers. Apply `suppressHydrationWarning` to range inputs (extensions inject `caret-color`).

## 5. Micro-interaction recipes

| Interaction | Recipe |
| --- | --- |
| Glare sheen (`GlareHover` idea) | absolutely positioned 46%-wide skewed white gradient inside `overflow:hidden`; `translateX(-180%)` → `330%` over .95s `--ease-out` on hover/focus-visible |
| GitHub button | sheen + mark rotates −10° & scales 1.1 + two stacked arrows swap (outgoing flies 140%, incoming lands) + translateY(−2px) |
| Nav active | quiet pill bg, mint 4px dot under active section; page pill inverts to mint fill |
| Card hover | spotlight follows pointer + border glow follows pointer (no scale jump) |
| Link arrow | arrow `translate(2px,-2px)` on hover, border-bottom fades in |
| Live dot | mint dot + pulsing ring `scale(.7→2.1)` opacity 1→0, 2.6s |
| Scroll cue | 46px hairline with inner accent segment translating −101%→101%, 2.6s |
| Floating chips | outer wrapper floats ±9px / 6.8s / −1.2°; entrance on inner wrapper |
| Stat separators | hairline top/bottom rows; hover row lightens divider only |
| Accordion icon | 32px circle, plus rotates 45° into filled ivory circle when open |
| Toggle switch | 34×20 track, 14px knob translates 14px with spring |

## 6. React Bits kit map (`assets/reactbits/`)

| File | Role | Customize |
| --- | --- | --- |
| `SpotlightCard.tsx` | pointer spotlight + glow border for tiles, consoles, preview cards | `color` = section accent, `intensity` .14–.16 |
| `TiltedCard.tsx` | pointer 3D tilt wrapper (phone hero, mixer card) | `max` 4–6°; keep children free of entrance transforms |
| `Threads.tsx` | canvas silk/thread field background | colors array, lines 50–70, opacity .45–.65, spread .65–.75 |
| `ScrollVelocity.tsx` | velocity marquee rows | baseVelocity ~30–60 px/s, copies 4, flip sign for opposite rows |
| `ScrollReveal.tsx` | GSAP scrub word illumination | segments with `className` for `.serif-it`/highlight; end `"bottom 60–68%"` |
| `CountUp.tsx` | in-view number count-up | value, suffix ("%") |
| `AnimatedList.tsx` | staggered list wrapper via reveal engine | step 70–90ms, baseDelay |
| `InteractiveDotGrid.tsx` | cursor-lit dot field | expects wrapper sizing class (absolute inset 0) from page CSS |
| `FlipValue.tsx` | animated number/text flip | formatted strings via `Intl.NumberFormat("id-ID")` or custom |

Selection rule: use **4–7** of these per site, each in a different context. Never place two spotlight grids back-to-back or three tilted cards on one page.

## 7. Reduced motion & progressive enhancement

- Global CSS: under `prefers-reduced-motion: reduce`, animations run at 0.001ms/1 iteration; `[data-reveal]` forced visible; Threads draws one static frame; TiltedCard/Dock magnification disable; GSAP matchMedia blocks don't mount; Lenis is not initialised (native scroll); intro boot script skips.
- Dialogs/accordions/tabs remain functional without animation.
- No-JS: `.js`-gated hiding means all copy is visible; the horizontal story stacks vertically via `<noscript><style>`; hero uses CSS animations so it is still visible (no transform initial state in CSS base).
- Content must never depend on JS to be readable; JS only enhances.

## 8. Performance rules

- Pause canvases/rAF loops when off-screen (`IntersectionObserver`) and on `visibilitychange`.
- Cap canvas FPS (30) and DPR (1.5); avoid per-frame allocations inside loops (reuse gradients).
- Throttle pointer listeners with rAF; write CSS variables directly instead of setState.
- `useMotionValue`/`useTransform` for follow effects; avoid scroll listeners that set React state except coarse flags (`scrolled`, `shown`).
- Prefer CSS transitions/keyframes for entrances; keep Motion for interactive springs; GSAP for scrubbed/pinned timelines.
- One `ScrollTrigger.refresh()` after `document.fonts.ready` and after route changes.

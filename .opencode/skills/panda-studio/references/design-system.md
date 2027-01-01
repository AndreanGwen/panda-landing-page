# Design System — Ink, Ivory & Colour

The look is **dark editorial futurism**: a near-black stage, warm ivory type, hairline craft, and colour used like data. It should read as a designed system, never as "light theme inverted" or "black background + neon".

## 1. Principles

1. **Dark by design.** Surfaces go from `#06070a` canvas → `#080a0e` raised bands → `#0c0f14` cards → `#11151c`/`#171c25` controls. Depth comes from layered surfaces, hairlines and ambient light — not from heavy glow.
2. **One idea per section.** Each section has a single visual proposition (a console, a bento, a pinned story, a ledger). Never repeat the same card grid or fade-in in consecutive sections.
3. **Editorial tension.** Oversized grotesque display + italic serif accent words + tiny mono meta labels. Big type is tight (`-0.035em` to `-0.055em`), body copy is quiet.
4. **Restraint is premium.** Max 1–2 large ambient glows per view, accent tints at 5–14% opacity, radii 14–28px on cards and full pills for buttons. Never neon edges, rainbow gradients, glass on whole cards, or glow on everything.
5. **Colour is functional.** Each accent maps to a product concept and stays consistent across the site (see §2). Raw decorative colour is not allowed.
6. **Craft in the small things.** Film grain (5%), hairlines, corner brackets, orbit rings, live dots, scroll progress, custom dock, keyboard hints, `·` separators.

## 2. Tokens (starting palette)

Canonical variables live in `assets/styles/tokens.css` (`:root` + Tailwind v4 `@theme inline` + shadcn mapping). Keep the **semantic names** when adapting a brand; change the values.

| Role | Token | Value |
| --- | --- | --- |
| Canvas | `--bg` / `--bg-deep` / `--bg-raised` | `#06070a` / `#040507` / `#080a0e` |
| Surfaces | `--surface-1/2/3` | `#0c0f14` / `#11151c` / `#171c25` |
| Ink text | `--ivory` / `--text` / `--text-2` / `--text-3` | `#f4f1ea` / `#f4f1ea` / `#a9a9ad` / `#7f838d` |
| Hairlines | `--line` / `--line-2` / `--line-3` | ivory at 9% / 15% / 26% |
| Primary accent (data, links, primary gradient) | `--blue` / `--blue-2` / `--blue-deep` | `#7f99ff` / `#4d6cff` / `#1f3399` |
| Positive / "add" / budget-safe | `--mint` (+ `--mint-deep`) | `#69e8c7` (`#0d8a70`) |
| Expense / "reduce" / coral sections | `--coral` (+ `--coral-deep`) | `#ff987c` (`#c2483f`) |
| Goal / adjust / premium feature | `--violet` (+ `--violet-deep`) | `#b9a4ff` (`#6a48c4`) |
| Reward / achievement | `--gold` | `#f3c867` |
| Alert / over-limit (rare) | inline `#ff7a6e` or `--destructive` | `#ff7a6e` |

Rules:

- Assign **one dominant accent per section** (blue = home/accounts, coral = Riwayat & Panda Tap, mint = privacy/budget-safe, violet = Goal/theme). Adjacent sections should differ.
- Accent tints: `color-mix(in srgb, var(--accent) 6–12%, transparent)` backgrounds with `22–36%` borders.
- Text on canvas: body copy uses `--text-2` (≥ 7:1), meta/mono uses `--text-3` (≥ 4.5:1 — `#7f838d` is 5.3:1 on `#06070a`). Never place `--text-3` on accent surfaces.
- Light islands (e.g. a "light mode" stage) use warm paper `#f8f0e7 → #edf0fa → #dfe7fb`, ink `#111a35`, muted `#4d5873` (6:1+), and the same accent hues.

## 3. Typography

| Role | Font | Notes |
| --- | --- | --- |
| Display | **Bricolage Grotesque Variable** (620–700) | headlines, section titles, big numbers, card titles |
| UI & body | **Instrument Sans Variable** (400–650) | paragraphs, nav, buttons, forms, captions |
| Accent | **Instrument Serif** italic (400) | one emotional phrase per heading; `.serif-it` |
| Meta | **JetBrains Mono Variable** (500) | eyebrows, tags, data readouts, terminal, numbers in labels |

Import locally via Fontsource in `app/layout.tsx`:

```ts
import "@fontsource-variable/bricolage-grotesque/index.css";
import "@fontsource-variable/instrument-sans/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
```

Scale (desktop, fluid):

| Utility / role | Size | Details |
| --- | --- | --- |
| `.display-1` hero | `clamp(3.15rem, 6.9vw, 7rem)` | weight 640, line-height .92, tracking `-0.052em`, 3–4 masked lines |
| `.h-section` | `clamp(2.7rem, 5.4vw, 5.4rem)` | weight 600, line-height .96, tracking `-0.048em`, 1 normal line + 1 italic serif line |
| Page/sub hero | `clamp(3.05rem, 6.85vw, 6.9rem)` | same as display-1 on sub-pages |
| Statement (scroll reveal) | `clamp(1.35rem, 2.15vw, 2.1rem)` | weight 500, line-height 1.22, tracking `-0.03em`, max-width ~22em |
| Card title | `clamp(1.5rem, 2.1vw, 2rem)` | weight 560, line-height 1.08, tracking `-0.035em` |
| `.lead` | `clamp(1rem, 0.55vw + 0.88rem, 1.18rem)` | line-height 1.62, color `--text-2`, max-width 40–54ch, `text-wrap: pretty` |
| Body/UI copy | 14–16px | line-height 1.5–1.65 |
| `.label-mono` | 11px | uppercase, tracking .16em, `::before` 18px hairline |
| Micro-meta | 9.5–10.5px mono | uppercase, tracking .1–.16em, `--text-3` |
| `.serif-it` | `1.1em` of parent | italic serif, line-height .86, tracking `-0.012em`, `padding-right: .045em` |

Rules:

- Heading pattern: `<br/>` between lines, accent phrase wrapped in `<em className="serif-it tone-{accent}">`. Hero may add an SVG underline scribble drawn on entrance.
- Eyebrow pattern: `.label-mono` text `01 — Tentang` / `02 — Fitur`; numbering is consistent across the page.
- No more than two type families visible in one block; mono is seasoning, ≤ 15% of text area.
- Body copy never centred beyond 2–3 lines; headings `text-wrap: balance`.

## 4. Layout, spacing, rhythm

- `.container-x`: `width: min(100% - 2 * var(--gutter), 1400px)`, `--gutter: clamp(20px, 4.2vw, 64px)`.
- `.section`: `padding-block: clamp(88px, 10.5vw, 168px)`.
- Fixed header height ~60px; anchors use `scroll-margin-top: 84px`; full-bleed/pinned sections use `scroll-margin-top: 0`.
- Split ratios: hero `1.02–1.06fr / 0.94–0.98fr`; text+visual splits `.92fr / 1.08fr` (alternate with `.is-flipped`); guides `.82fr / 1.18fr`.
- Rhythm inside a copy block: badge/eyebrow → 18–22 → heading → 22–26 → lead → 28–34 → action row → 26–30 → meta row.
- Breakpoints used in the kit: 1280 (hide nav group labels), 1160 (compact nav), 1080 (nav→sheet, hero 2→1 col), 1024 (dock off, pinned story → vertical), 980/900 (bento & guides to 1 col), 760 (mobile centred hero, reduced type), 640, 350 (tiny).
- Alternate contained sections with **full-bleed bands** (ticker, pinned story, CTA) to give the page a pulse.
- `overflow-x: clip` on `body` (not `hidden`) so sticky/pinned layouts keep working.

## 5. Surfaces, borders, depth

- **Standard card**: `linear-gradient(180deg, #0d1016, #090b10)`, `1px solid var(--line)`, `border-radius: 22–26px`, `box-shadow: 0 30px 60px -46px rgba(0,0,0,.9)` + `inset 0 1px 0 rgba(255,255,255,.05)`. Interactive cards add `SpotlightCard` (accent spotlight 14–16% + border glow) instead of a static gradient border.
- **Tinted card**: radial accent tint top-left 6–10%, accent border 20–30% — reserved for status/active/highlight cards.
- **Inset panels** inside cards: `rgba(255,255,255,.025–.035)` + hairline; radius 13–18px.
- **Hairlines**: 1px `--line` between rows; `--line-2` for section rules and card frames; dashed `--line-2` for guide/draft notes; never thick borders except active rings (2px).
- **Ambient light**: 1–2 large radial glows per viewport (`radial-gradient(circle, rgba(accent, .12–.32), transparent 62–70%)`, blur 20–30px) + optional `Threads` canvas at 40–60% opacity + dot grid masked by radial gradients.
- **Glass**: only on floating functional layers (sticky header pill, dock, chips, sheet, tabs over stage). Always blur 8–20px + translucent dark bg + hairline.
- **Radius personality**: cards 20–28px, inner panels 13–18px, chips 999px, phone frame `16.6cqw`. Avoid every element being a rounded card; use hairlines, full-bleed compositions and editorial type blocks as counterweight.
- **Grain**: one fixed `body::after` layer, SVG turbulence, opacity .05, z-index 90. Do not stack extra noise per card.

## 6. Core UI patterns

- **Primary CTA**: ivory pill, 52–58px, dark text, subtle shadow `0 18px 42px -16px rgba(244,241,234,.5)`; hero variant adds a 40px dark circular icon chip + mono "interaktif" tag. Hover: `translateY(-2px)`, background pure white, icon bounces.
- **Secondary CTA**: hairline outline pill, glass-tinted bg, hairline hover `rgba(244,241,234,.36)`.
- **GitHub button**: `.gh-btn--ivory | --outline | --ghost | --icon` with sheen sweep + mark tilt + arrow swap (`assets/chrome/GitHubButton.tsx`).
- **Nav**: two clusters (`SECTION` / `HALAMAN`) separated by a 1px divider; section links are quiet pills with a mint dot on the active item; page links are mint-tinted pills with an optional "Baru" badge, filled mint when active.
- **Badge**: mono uppercase 10.5px pill with optional live dot (mint halo pulse).
- **Slider**: 4–5px track with accent progress gradient, 18px ivory thumb with 3px dark border, accent glow ring on focus; `aria-valuetext` formatted as currency.
- **Accordion**: numbered hairline rows (`privacy-accordion`), title `clamp(1.15rem, 1.35rem)`, plus icon in a 32px circle that rotates 45° and fills ivory when open.
- **Tabs**: pill list inside a hairline glass container; active trigger filled ivory (dark ink) or stage-aware colors. Always render matching `TabsContent` (even `sr-only`) so `aria-controls` is valid.
- **Tooltip**: ivory bubble, dark text, 12px semibold, radius 9px, 220ms scale/fade.
- **Dock**: 38px tiles (54px max magnified), 20px radius glass panel, mint active dot, idle opacity .78, `inert` when hidden, fades out near the footer.
- **Phone mockup**: `container-type: inline-size`; all inner sizing in `cqw`; dark titanium frame with side buttons + glare; screens are light product UI on the dark page (or true black `#000`/`#161616` dark mode), 390px logical width.

## 7. Rings, charts, data viz

- Meter rings: SVG circle, `pathLength=100`, `stroke-linecap: round`, track opacity .13, progress stroke 9–11px, selected ring gets 1px glow via `drop-shadow` (≤ 8px). End dot: ivory fill, dark stroke 3.
- Concentric multi-ring: radii step 19–22 units in a 320 viewBox; selected ring width 11, others 9, opacity .66. Center readout must fit inside the innermost clear radius: `maxChars × 0.56 × fontSize ≤ 2 × (innerRadius − stroke/2) × stageWidth / 320`. Shrink the number font before shrinking rings.
- Bars: 6 columns, mono 9px month labels, gradient accent bars, last bar highlighted with glow; animate `scaleY` from 0 when revealed (`[data-reveal]`).
- Score/colouring: safe = accent, near = gold, over = `#ff7a6e`; always pair colour with a text label (never colour alone).

## 8. Icons, logo, imagery

- **Icons**: Lucide, stroke 1.7–1.9, 16–20px; inside 34–40px rounded-10–12px chips with accent 10–14% tint. Brand marks Lucide lacks (GitHub) are hand-drawn inline SVG with `currentColor`.
- **Logo**: app-icon tile inside a 34px ivory chip (radius 10, ring + shadow) + display wordmark (700, tracking `-0.05em`). On dark, always show the icon as a real tile; never multiply black art. Line-art ivory variants can be derived for closing sections.
- **Images**: WebP, mascot/illustration ≤ 640px on the long edge (35–50 KB), compressed with sharp; explicit `width/height`, `loading="lazy"` below the fold, `decoding="async"`. Decorative images `alt=""`; meaningful ones get descriptive Indonesian/English alt text.
- **Illustration roles**: mascots / 3D characters placed asymmetrically with a soft accent glow + slow float (`7–9s`), a rotating seal or orbit ring for craft. One hero object per section.

## 9. Adaptation worksheet (new brand)

1. Write a 2-sentence art direction (e.g. "Midnight editorial fintech: ink canvas, ivory type, mint for safe actions, coral alerts, orbital data consoles.").
2. Pick 4 accent hues (primary, positive, attention, premium) + one alert colour. Verify contrast on `#06070a`.
3. Pick fonts: one display grotesque, one UI sans, one accent serif italic, one mono. Self-host via Fontsource.
4. Decide radius scale and glass budget (how many floating glass layers).
5. Choose 2–3 **signature ideas** (e.g. budget orbital console, horizontal pinned day story, two-tower theme stage) — these become the memorable moments, everything else stays quiet.
6. Define functional colour coding for the domain and write copy that uses it consistently.
7. Only then start composing sections; check against §10 anti-patterns.

## 10. Anti-patterns (reject on sight)

- Generic AI landing: centred hero with gradient blob, 3 feature cards in a row, identical fade-up on everything.
- Neon outlines everywhere / purple-blue gradients on every headline / glow behind every card.
- Glassmorphism on large cards or body text; excessive rounding (everything 32px+ pill).
- Low-contrast grey-on-black meta text (< 4.5:1), tiny mono copy under 9px for essential info.
- Mixing more than 2 accent colours in one viewport without semantic reason.
- Decorative elements that do not align to the grid or carry meaning (random blobs, sparkles).
- Stats, testimonials, logos or claims that cannot be verified from real project facts.
- Rainbow gradients on text; shimmer on long paragraphs; animation on every element.

## 11. Light-mode sub-pages (route-scoped light theme)

A dark editorial site can grow a **light sibling route** (e.g. a second platform
page) without rebuilding the kit or leaking light styles into dark pages:

- **Keep dark tokens at `:root`; override under a scope.** Put light values in a
  dedicated `light.css` scoped to `:is(html.theme-light, html:has(.page-root))`
  (the `:has()` branch keeps the light theme active with JS disabled or before
  hydration). Override semantic tokens (`--bg`, `--ivory`, `--text*`, `--line*`,
  `--surface*`, accent hues) so `@theme inline`/shadcn utilities flip for free,
  then add explicit overrides for shared chrome that hardcodes dark values:
  header glass, sheet, dock, footer, ticker, tooltip, `gh-btn` variants,
  dot-grid, scrollbar, selection, grain (drop to ~3% + `mix-blend-mode: multiply`).
- **Pre-paint + client sync.** The root boot script adds `theme-light` before
  first paint when `location.pathname` matches the light route; a tiny
  `ThemeSync` client component uses `usePathname` + `useLayoutEffect` to toggle
  the class and update `meta[name="theme-color"]` on client navigation. Never
  rely on the class alone for static pages—keep the `:has(.page-root)` fallback.
- **Platform switch UX.** Use a dedicated pill in the header CTA cluster,
  mirrored in the mobile sheet, footer, and dock. Link the two routes with
  Next `Link`; make the visible label the start of the accessible name
  (`"Android — buka halaman…"` / `"iOS — kembali ke…"`) so axe
  `label-content-name-mismatch` passes.
- **Reuse mockups, add light screens.** Device mockup `.screen` tokens can stay
  light inside dark cards. For a new light screen, match the app's real light
  palette from its theme file and build it with the same container-query `cqw`
  primitives. Keep platform-specific copy variants (e.g. iOS Back Tap vs Android
  Quick Settings/share sheet) so a shared screen never shows the wrong
  instructions on the other platform.
- **Controlled contrast panels.** Deep-ocean gradient panels inside a light page
  work for demo stages and opposite-platform cards; keep all text inside those
  panels explicitly light and test contrast.
- **QA the split.** Check desktop/mobile axe = 0, 320 px overflow, `theme-light`
  removal after navigating back to a dark route, deep links on both routes,
  no-JS (light tokens + all tab panels readable), reduced motion, and that OG
  images/metadata/sitemap list both routes with trailing slashes.

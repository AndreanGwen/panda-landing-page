# Section Blueprints

Pick blueprints so that **no two adjacent sections share the same layout, motion or background level**. Each blueprint below lists composition, styling, motion and pitfalls. Treat dimensions as ratios, not fixed pixels.

## Page rhythm (default architecture)

| # | Band | Background | Layout | Motion signature |
| --- | --- | --- | --- | --- |
| 0 | Intro | `#040508` + glows | centred coin + wordmark | ring draw + masked letters + dissolve |
| 1 | Header + Hero | `--bg` + Threads + glows + dots | editorial split (copy / visual) | paused→play masked lines, console `budIn` |
| 2 | Ticker | `--bg-deep` | full-bleed tilted marquee | scroll velocity, opposite rows |
| 3 | Manifesto | `--bg` | label + wide statement + stats + mascot | scrub word reveal + CountUp + seal spin |
| 4 | Feature showcase | `--bg-raised` + glow | 12-col bento (7/5, 5/7) | spotlight cards + in-tile interactions |
| 5 | Interactive demo | `--bg` + coral glow + dots | copy + steps / stage console | double-tap state machine + flip number |
| 6 | Scroll story | dark tinted panels | pinned horizontal, 4 chapters | GSAP scrub + ghost type + floats |
| 7 | Showcase stage | `--bg-raised` | centred heading + wide stage | tabs + crossfade/wipe |
| 8 | Privacy / FAQ | `--bg` | ledger + accordion | reveal stagger + Accordion |
| 9 | CTA | `--bg-deep` + Threads | centred | reveal + sheen button + terminal copy |
| 10 | Closing band | `#040507` | giant wordmark + marquee | velocity marquee + floating mark |
| 11 | Footer | `#030405` | brand + 2 link columns + bottom bar | none |

Sub-pages reuse bands 0–2, 7–11 with their own hero/console, then add 1–2 unique interactive sections and end with the same CTA/footer. Total landing height ≈ 14–17k px desktop; sub-page ≈ 5.5–7k px.

---

## 1. Intro title card

- **Composition**: full-viewport fixed overlay; centre stack = ivory rounded-square logo disc (72% of coin) + rotating ring + dashed orbit; below, wordmark letters in `overflow:hidden` spans; tagline mono with accent dot. Footer strip: meta left, rotating words + 1px progress bar centre, meta right. Skip hint top-right.
- **Background**: radial `#0d1326 → #040508`, dot grid masked ellipse 52%×48%, two glows (blue 28%, coral 20%).
- **Motion**: see `motion-and-interactions.md §2`.
- **Pitfalls**: keep total ≤ 2.7s; gate on pathname===home, no hash, session key, reduced motion; pause `.intro-gate`; safety timeout; use `performance.now()` alignment; overlay z-index above grain (grain is z 90; intro 10000).

## 2. Header — two-cluster navigation

- **Composition**: fixed top, `container-x` inner pill; left logo; centre two clusters with 9px mono labels (`SECTION` / `HALAMAN`) + 1px × 20px divider; right GitHub ghost + ivory CTA pill + menu button (≤1080px).
- **States**: transparent at top on home → on scroll (or any sub-page) `.is-stuck`: 10px vertical padding, 60px inner pill, `rgba(8,10,14,.72)` + blur 18px + line-2 border + deep shadow. Top 2px scroll-progress gradient bar.
- **Behaviour**: section links use `#id` on home (`scrollToHash`), `/#id` elsewhere; page links are `Link` pills with mint tint + optional "Baru" badge, filled mint when active. `useActiveSection` intersects section ids. Sheet duplicates groups with numbered links + CTA/GitHub/footer note. `data-scroll-behavior="smooth"` on `<html>`.
- **Pitfalls**: hide labels ≤1280, compact links ≤1160, switch to Sheet ≤1080. Logo must not use `#beranda` on sub-pages. Sheet links must close the Sheet; on home the scroll waits ~380ms for Radix unlock.

## 3. Hero

### 3A — Editorial split + layered devices (product with UI mockups)

- **Left**: badge (live dot + mono text) → 4-line headline (`Uang / berantakan? / Panda yang / rapikan.`) with italic-serif mint gradient accent + underline scribble → lead (≤37ch) → CTA row (ivory primary with dark icon chip + "interaktif" tag, outline GitHub) → mono meta list.
- **Right**: stage ~71svh tall. Orbit rings (ellipse via `rotateX(66deg)`), stage glow, second phone rotated +15° behind at left, main phone (interactive UI) at 55% with 3D tilt, 3 floating glass chips (top-left toast, right goal ring, bottom-left balance). Phone enters with rotateY(−15°) rotateX(4°) on a perspective wrapper; tilt wrapper ±5°, scroll parallax.
- **Background**: Threads canvas on right 78% (masked), interactive dot grid whole hero (masked to top-left), blue glow top-right, coral glow bottom-left, vignette to `--bg` at bottom, vertical mono side-note ≥1320px, footer strip with scroll cue + tech meta.
- **Pitfalls**: phones sized with `min(58%, 35.5svh)` so they fit short laptops; chips stay inside viewport (right ≥ −5%); keep headline `clamp(3.15rem, 6.9vw, 7rem)` so 4 lines + lead + CTA fit 900px height; entrance transforms wrapped separately from parallax/tilt.

### 3B — Interactive console hero (feature / sub-page)

- **Left**: badge → 3–4 line headline (consistent with 3A) → lead → primary "Coba simulasi" (anchor to console) + outline "Semua fitur" (`/#fitur`) → 3 mono meta facts.
- **Right**: a self-contained interactive console panel max-width ~512px: header row (live label + sub + reset pill), visual stage (SVG concentric rings / dial / matrix), category switcher, two-cell readout, slider with scale labels, footer status pill + helper note. Max width 470 on tablet, full on mobile; panel height ≤ 620px desktop.
- **Background**: mint + blue glows, Threads (mint/blue/violet/coral), interactive dots, vignette, scroll cue.
- **Pitfalls**: centre readout must fit inner ring (shrink font / widen inner radius); category buttons overflow at 320px → stack ≤350px; reset disabled until dirty; `aria-pressed` on category buttons, `aria-live="polite"` on readout, `aria-valuetext` on slider.

## 4. Kinetic ticker

Full-bleed tilted strip (`rotate(-1.5deg)`, width 104%, margin-left −2%) inside a `--bg-deep` band with hairline top/bottom; display row (clamp 1.55–2.85rem, alternating filled/outlined) + optional mono sub-row moving opposite; 4 copies; sr-only list for screen readers. Keep `padding-block: 34px` and avoid overlapping interactive elements (ticker is `aria-hidden` apart from sr-only list).

## 5. Manifesto / About

- Top hairline row: `01 — Tentang` + right meta. Then a 38–64px statement (max-width 21.5em) with `ScrollReveal` words; highlight phrase with mint marker underline; italic serif for the closing question.
- Grid below: left = 3 stat rows with giant count numbers (clamp 4–7.4rem, tabular, last one in accent) + hairline separators + 1-line notes; right = mascot/illustration with glow, slow float, rotating circular seal (SVG textPath + leaf/icon), caption label + 1–2 lines.
- Bottom principle pills (mono uppercase, check icon) separated by a hairline.
- **Motion**: scrub reveal, `data-reveal` per stat, `CountUp` only when in view. **Pitfall**: CountUp SSR final value; scroll statement max 35–40 words.

## 6. Interactive bento

- Header: left label + `H2` ("Satu aplikasi. / Empat kendali."); right lead + mono hint ("Interaktif — silakan diklik").
- Grid 12 cols, gap 16: tiles span 7/5 then 5/7; each tile = `SpotlightCard` with accent color, index mono, icon chip, tag, title (serif accent phrase), 1–2 line copy, live visual pinned to bottom (`margin-top: auto`).
- Tile ideas (all real product rules): stacked account cards (click to reorder layers, eye to hide amounts), spend bars + staggered transaction list, subscriptions with working Bayar → progress + all-paid state + reset, goal ring + allocation slider → 100% reached state (gold ring + sparkle note). Below grid: one full-width preview card linking to a sub-page (`.budget-cta`: mini orbital SVG + tag + headline + copy + ivory pill).
- **Pitfalls**: don't put `data-reveal` on SpotlightCard itself (it re-renders className on spotlight? no — but dynamic-class elements lose `.is-in`); wrap the cell in `[data-reveal]`. Back cards hide children with `opacity: 0` but keep aria labels. Use `suppressHydrationWarning` on `input[type=range]`. Representative money values stay static & fictional.

## 7. Interactive demo (Panda Tap pattern)

- Two columns: left copy (label, H2, lead, 3-step ordered list with numeric dots that turn into checkmarks, 2 fact pills); right stage panel (radius 28, coral + blue radial tints, dot grid, live header + "Back Tap · 2×" chip + "Data contoh").
- Stage body: phone mockup (width ~47%, max 238px) + side stack (balance card with animated number, status card, privacy card, small disclaimer). Controls under stage change per phase: ivory trigger pill → scanning line with spinner → instruction note → ghost "Ulangi demo".
- State machine: `idle → scanning (1.1s) → draft → done | cancelled → reset`. Double-click/double-tap on the phone triggers the same tap (detect two clicks < 420ms); ripple motion span around the phone. Inside-phone buttons: Batal / Catat transaksi; screen modes: receipt, scanning overlay (scan line + blurred backdrop), draft, done, cancelled.
- **Pitfalls**: buttons inside a multi-step demo affect step list and aria-live; clear timers on unmount; keep factual note that the web demo simulates in-app OCR; don't fake unverifiable claims.

## 8. Pinned horizontal story

- Opener panel (56vw): label `04 — Sehari …`, big two-line title (`Dari kopi pagi / sampai mimpi malam.`), lead, drag hint with nudging arrow; decorative clock dial (rings, 4 accent dots, centre "24 jam") partially off-canvas right.
- 4 chapter panels (100vw): accent variables (`--accent-color`, `--p-glow`, `--p-base`), giant outlined ghost time (23vw) behind, text block (meta index + time chip, title = sans first word + serif italic tinted rest, body ≤ 40ch, 2–3 check chips), phone mockup in an accent orbit ring with float + slight rotateY; alternate `.is-flipped` (visual left).
- HUD at bottom: hairline progress (gradient fill scaled by ScrollTrigger progress) + label.
- **Pitfalls**: GSAP matchMedia `(min-width:1024px) and (prefers-reduced-motion: no-preference)`; distance = `track.scrollWidth - innerWidth`; add CSS fallback for ≤1023px and reduced-motion (vertical stack, hide HUD); no-JS `<noscript>` override; cleanup kills tween + ScrollTrigger; after client-side navigation back to home, remount recreates pin and SmoothScroll refreshes ScrollTrigger.

## 9. Theme / showcase stage

- Centred heading + lead; stage panel (radius 30, height clamp 580–660) with layered skies (night + day crossfade), stars (dot layers masked), moon orb behind phone (blue radial) and sun orb top-right (peach radial), corner brackets, floating specimen letters ("Aa"), notes list left, badge right (swatch dot + mode name + hex), tabs top-centre ("Terang / Gelap").
- Stage carries CSS vars (`--tema-ink`, `--tema-muted`, `--tema-line`, `--tema-active-bg`, `--tema-swatch`) that transition; phone screens stack and crossfade (`opacity`, `rotateY(9deg) scale(.94) blur(6px)` → none, 0.6–0.85s).
- **Pitfalls**: Radix Tabs must include `TabsContent` (sr-only) for aria-controls; the stage className changes on toggle → use needs `data-revealed` fix or no `data-reveal`; on mobile the layout becomes a column with notes below; lights stay ≥ 6:1 contrast.

## 10. Sticky guide

Left sticky column (label, H2 "Mulai dari / Beranda.", lead, progress dial, ghost CTA to hero) + right ordered steps (`padding-block: clamp(36px, 4.6vw, 64px)`, hairline top, active via IntersectionObserver `-42% 0px -42% 0px`). Step anatomy: head row (index mono → mint when active, gradient line, "Langkah n" tag), title clamp 1.7–2.5rem, body ≤ 56ch, visual card (max-width 540) with 1 focused mini-UI (picker list / stacked bar + totals / two-month compare). Dim inactive titles only under `.js`. Mobile: static aside (dial hidden), steps stack.

## 11. Ledger + FAQ

- Header: label + H2 ("Yang dihitung, / yang tidak.") left; lead right. Two columns below: left ledger (two tinted cards "Dihitung" with check bullets, "Tidak dihitung" with minus bullets, then alert callout with mini coral ring + reassuring copy); right accordion (header row "Tanya jawab / 06 pertanyaan", numbered triggers, `defaultValue` first item open, answers ≤ 56ch with 15.5px/1.68 body).
- FAQ copy must derive from real product rules; keep the "over budget is not failure" callout if the product behaves that way.
- **Pitfall**: AccordionContent padding aligns with number column (`padding-left: 36px`); don't nest `<details>`; use Radix for keyboard support.

## 12. GitHub CTA + terminal

- Centred: label → two-line title ("Lihat cara X / dibangun.") → lead ≤ 52ch → primary ivory GitHub button + text link ("Coba demo …").
- Terminal card (max-width 660, radius 18, glass): bar with 3 traffic dots, mono title, copy button (clipboard API + fallback + "Tersalin" 2s state); body mono 12.5px/1.9 lines with prompt mint, command blue, string peach, comment text-3, horizontal scroll on mobile (wrap URL ≤700px). Tags row under it (mono pills). Optional illustrated mascot bottom-right (hidden <1140px) with float.
- Background: `--bg-deep`, blue glow, dots, Threads bottom, gradient fade to bg; padding-bottom large (~140–190px).

## 13. Closing band

- Marquee behind (outlined uppercase "MAKE IT …" with accent sparks, opacity .55) → giant brand wordmark (`clamp(4.4rem, 16.5vw, 16.5rem)`, line-height .82, tracking −.07em) preceded by line-art mark (~9.5vw) → tagline ("Uang rapi. *Pikiran tenang.*") → outline GitHub button + back-to-top link. Radial blue glow bottom. Keep it short (~1 viewport) and let the footer follow.

## 14. Footer + Dock

- Footer: brand lockup + 1-line description; two link columns (Section / Halaman) with mono headings; bottom bar (mono 9.5px uppercase): copyright, data disclaimer, back-to-top. Background `#030405`, hairline top.
- Dock: fixed bottom 14px, glass pill, tiles 38px → 54px magnified, tooltips, active mint dot, idle opacity .78, hidden until 72vh (home) / 35vh (sub-page), hidden near footer, `inert` when hidden, hidden ≤1023px. Path-aware sections + route shortcuts (see `assets/chrome/Dock.tsx`).

## 15. Preview CTA card pattern

A full-width `SpotlightCard` link at the end of a grid: 66px mini data-viz/icon, mono tag "Halaman baru · …", display question headline, 1-line description, ivory pill "Coba simulasi" that lifts on hover. Use to bridge the landing page to sub-pages without another card grid.

## 16. Sub-page blueprint (worked example: `/budget/`)

1. **Hero 3B** with a live console (Budget Orbital): concentric rings, category switcher, slider, status.
2. **Ticker** (single row, opposite direction of home).
3. **Aggregation mixer** ("Satu batas, semua akun"): copy + `ScrollReveal` statement + 3 points left; `TiltedCard > SpotlightCard` right with toggleable sources (role="switch" buttons), stacked bar, animated total & remaining, helper note.
4. **Sticky guide** (3 steps, dial, mini visuals).
5. **Ledger + FAQ** (included/excluded, callout, 6-question accordion).
6. **Closing CTA** ("Atur batasnya, bukan hidupmu.") + Threads, primary back-to-home-fitur, secondary #simulasi, GitHub outline.
7. Global footer + path-aware dock; no intro on sub-pages; breadcrumb + FAQPage JSON-LD; canonical trailing slash.

## 17. "Avoid sameness" review checklist

- [ ] Adjacent sections differ in layout (split / full-bleed / bento / pinned / stacked / centred).
- [ ] Adjacent sections differ in background level and accent colour.
- [ ] No more than one 3-card row and one bento grid on the page.
- [ ] Entrance animations vary (masked rise, scrub, marquee, pinned, crossfade, stagger).
- [ ] No section is only text — each carries a crafted visual or interactive element.
- [ ] Every interactive element teaches a real rule of the product.
- [ ] Whitespace is intentional: big copy blocks max 40–56ch, sections breathe ≥ 88px.

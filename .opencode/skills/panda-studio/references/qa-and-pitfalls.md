# QA Loop & Pitfalls

The first draft is never the result. Budget real time for browser review and refinement; most of the perceived quality comes from the second and third pass.

## 1. QA gates (run in this order)

| Gate | What | Tool / signal |
| --- | --- | --- |
| G0 | Product facts & content inventory | read repo/docs; list real features, rules, copy facts; **never invent numbers** |
| G1 | Art direction written down | 2-sentence direction, accent roles, font pairing, 2–3 signature ideas |
| G2 | Per-section visual check while building | screenshot the section at 1440×900 in dev; fix spacing/typography immediately |
| G3 | Full desktop pass | 1440×900 slices of every section + footer; console errors = 0; `scrollWidth === innerWidth` |
| G4 | Interaction tests | scripted clicks/taps/keyboard for every interactive widget; assert visible state changes |
| G5 | Responsive matrix | 320×720, 390×844 touch, 820×1180, 1024×768, 1280×800, 1440×900, 1920×1080; no overflow, no clipped text |
| G6 | Production QA | `npm run build` → serve `out/` → axe (0 violations), nav/deep-link/history tests, canonical/OG/sitemap inspection |
| G7 | Reduced motion | `reducedMotion: "reduce"` context: intro skipped, reveals visible, GSAP pin off, no stuck transforms |
| G8 | No-JS | `javaScriptEnabled: false`: hero readable, pinned section stacked via `<noscript>`, no hidden content |
| G9 | Accessibility review | axe on every route + manual review of contrast "incomplete" items + keyboard tab order + focus rings |
| G10 | Design review | check against `section-blueprints.md §17` and `design-system.md §10`; list weak sections and refine at least once |
| G11 | Housekeeping | regenerate `preview/*.jpg`, update README, `eslint` + `tsc --noEmit` + final build, stop dev servers |

### Playwright recipe (scratch folder)

```sh
mkdir qa && cd qa && npm init -y && npm i playwright-core axe-core sharp
# copy <skill>/assets/qa/*.mjs here; start the site; then:
URL=http://localhost:3000 OUT=./shots node qa-smoke.mjs
URL=http://localhost:3000 node qa-axe.mjs
```

Test patterns that worked:

```js
// seed intro skip for repeat visits
await page.addInitScript(() => sessionStorage.setItem("introSeen", "1"));

// jump to a section without smooth-scroll animation in tests
await page.evaluate(([s, o]) => {
  const el = document.querySelector(s);
  window.scrollTo(0, el.getBoundingClientRect().top + scrollY + o);
}, [".selector", -84]);

// drive a controlled range input (React value tracker)
await locator.evaluate((el) => {
  const setter = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, "value").set;
  setter.call(el, "250000");
  el.dispatchEvent(new Event("input", { bubbles: true }));
});

// mobile emulation
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
// use locator.tap() instead of click()
```

Production checks worth scripting on every route: direct deep link (`/sub/#anchor`), cross-page section link (`/` → `/sub/` → click section → lands with `top ≈ 84px`), browser `goBack()`, dock link targets, CTA anchors, footer "back to top".

## 2. Pitfalls (symptom → cause → fix)

### CSS / build

1. **Glass looks flat; `backdrop-filter` missing from computed style.**
   Lightning CSS drops both declarations when `backdrop-filter` is written before `-webkit-backdrop-filter`. Put the prefixed one first, unprefixed second, from most restrictive to least:
   ```css
   -webkit-backdrop-filter: blur(18px) saturate(1.4);
   backdrop-filter: blur(18px) saturate(1.4);
   ```
   Verify in devtools (`getComputedStyle(el).backdropFilter`).
2. **Section breaks layout / element invisible after a state change** (theme stage, tabs).
   React rewrote `className` and removed the imperative `.is-in`. The reveal engine sets `data-revealed="true"` (React ignores it) and CSS hides only `[data-reveal]:not([data-revealed])`. Never rely on `.is-in` for elements whose `className` is dynamic.
3. **Horizontal scrollbar from decorative art.**
   Glows/orbits/canvas/tilts extend past viewport. Set `overflow: clip` on the section, `overflow-x: clip` on `body` (not `hidden`, which breaks sticky/pin), and keep decorative layers `pointer-events: none`.
4. **Backdrop masks fail on Safari or look inverted.**
   Keep `-webkit-mask-image` before `mask-image`; for intersecting masks add `-webkit-mask-composite: source-in; mask-composite: intersect;`.
5. **Next dev warns `scroll-behavior: smooth` on `<html>`.**
   Add `data-scroll-behavior="smooth"` to `<html>` (keeps Lenis/scroll-behavior intact during route transitions).
6. **`/sub` returns 404 when serving `out/` with a simple file server.**
   Set `trailingSlash: true` in `next.config.mjs`; canonical/sitemap URLs end with `/`; compare `usePathname()` after normalizing trailing slashes.

### Motion / scroll

7. **Intro curtain reveals the wrong thing.**
   A `clip-path` that grows on the overlay keeps the overlay *inside* the circle. Use a dissolve (opacity/scale/blur) or a hole mask. Current kit uses dissolve + coin push + overlay fade.
8. **Hero pops in after the intro, or animations already finished.**
   Pause entrance animations while overlay is active:
   ```css
   html.intro-on .intro-gate, html.intro-on .intro-gate * { animation-play-state: paused !important; }
   ```
   Remove `intro-on` when exit begins; never rely on animation-delay overrides.
9. **Intro duration varies with hydration speed.**
   Schedule exit as `Math.max(650, EXIT_AT - performance.now())` so the JS timer aligns with the CSS timeline that started at first paint.
10. **Pinned horizontal section is cut off or broken.**
    Mobile/reduced-motion/no-JS need vertical stacking. Gate GSAP with `gsap.matchMedia().add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", …)`, give default CSS for the vertical flow, add `@media (prefers-reduced-motion: reduce)` and a `<noscript>` style override. `end: () => "+=" + (track.scrollWidth - innerWidth)`.
11. **After navigating away and back, the pin or scroll position is wrong.**
    Kill the tween + ScrollTrigger on unmount; `ScrollTrigger.refresh()` on `document.fonts.ready` and on pathname change; jump with `lenis.scrollTo(target, { immediate: true })` at ~60ms and again at ~520ms so late layout is covered.
12. **Anchor lands 84px off.**
    Double offset: Lenis `scrollTo(element)` already honours `scroll-margin-top`. Call `lenis.scrollTo(el)` without an offset; CSS default 84px, flush anchors (`data-anchor="flush"`) 0.
13. **Cross-page `/#section` lands at top or in the wrong place.**
    Next scrolls before the new layout settles. SmoothScroll's pathname effect re-jumps to the hash (and refreshes ScrollTrigger) in two passes; test direct deep links.
14. **Entrance + parallax + float fight each other.**
    Never put two transforms on one element. Layer them: outer (parallax / tilt) → middle (entrance) → inner (float). Motion `style={{ y }}` overwrites CSS `transform`, so avoid CSS `translate(-50%,-50%)` centring on the same node (use margins/inset or Motion x/y).

### React / hydration

15. **Hydration mismatch on range inputs.**
    Browser extensions inject `caret-color: transparent` into `input[type=range]`. Add `suppressHydrationWarning` to those inputs.
16. **`react-hooks/set-state-in-effect` lint error.**
    Do not call `setState` synchronously inside an effect body (e.g. CountUp reset). Start state changes from an IntersectionObserver callback or `requestAnimationFrame`.
17. **New array literal in `useActiveSection(ids)` re-runs the observer every render.**
    Use module-level constants or `useMemo` for id arrays.
18. **Icon library lacks a brand icon** (lucide v1 removed `Github`). Hand-draw the brand SVG in `components/icons/` with `fill="currentColor"`.

### Accessibility (axe failures encountered)

19. `aria-hidden-focus`: hidden floating dock still tabbable → `inert={!shown || hidden}` on the wrapper; never hide interactive blocks with opacity alone.
20. `aria-valid-attr-value`: Radix Tabs trigger points to missing content → render `<TabsContent value="…" className="sr-only">` for each value.
21. `label-content-name-mismatch`: `aria-label` omits visible text (e.g. "Total saldo" + eye toggle, stacked account cards). Either include the visible text verbatim in `aria-label` ("Sembunyikan saldo — Total saldo") or drop `aria-label` and prefix a `<span className="sr-only">Pilih akun </span>`.
22. Contrast: keep `--text-3` for meta only on canvas (`#7f838d` on `#06070a` = 5.3:1). On tinted or accent surfaces use `--text-2`/ink.

### Visual craft

23. **Orbital readouts overlap rings.** Compute fit: `chars × 0.56em × fontSize ≤ 2 × (innerRadius − stroke/2) × stageWidth / viewBox`. Test the longest formatted value at min and max slider, and at 320px.
24. **Segmented controls overflow at 320px.** Switch to one column (or hide secondary data) at `max-width: 350–380px`.
25. **Text clipped by sticky header in screenshots.** That's scroll position, not layout — always scroll sections to `-84px` or check `getBoundingClientRect().top`.
26. **Playwright screenshot shows wrong section after click.** Locator `.click()` auto-scrolls elements into view; assert `scrollY` before/after, or take screenshots in isolated page loads.
27. **Dev-only hydration overlay / transient jumps.** Re-test on the production build before chasing ghosts; HMR can produce transient scroll and hydration artifacts.

## 3. Sign-off checklist

- [ ] Every section has a distinct layout + motion idea; no repeated card grid.
- [ ] All copy is factual to the product; no invented stats/testimonials.
- [ ] Interactions are real buttons with keyboard + screen-reader labels; states have `aria-live` where values change.
- [ ] No horizontal overflow at 320/390/768/820/1024/1280/1440/1920.
- [ ] Intro: plays once per tab, skippable, skipped on sub-pages/hash/reduced motion, ≤ ~2.7s.
- [ ] Reduced motion + no-JS passes.
- [ ] axe: 0 violations on every route.
- [ ] `eslint`, `tsc --noEmit`, `npm run build` clean; production `out/` smoke-tested.
- [ ] README + preview images updated; servers stopped.

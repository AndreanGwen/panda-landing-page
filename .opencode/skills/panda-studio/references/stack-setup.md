# Stack Setup

Target stack: **Next.js (App Router, static export) · React 19 · TypeScript strict · Tailwind CSS v4 (CSS-first) · shadcn/ui (Radix) · Motion · GSAP ScrollTrigger · Lenis · Lucide · Fontsource**. No backend, no database, no auth — a static marketing site.

All paths below starting with `assets/`, `references/` or `scripts/` are relative to the skill base directory shown when the skill loads.

## 0. Prerequisites

- Node.js 22+ and npm.
- Read `node_modules/next/dist/docs/` for the installed Next version before writing code when it is v16+ (APIs differ from older training data).
- A Chromium/Chrome binary for visual QA (Playwright).

## 1. Create the app

```sh
npx create-next-app@latest my-site --typescript --tailwind --app --no-src-dir --import-alias "@/*" --use-npm
cd my-site
npm i motion gsap lenis lucide-react clsx tailwind-merge class-variance-authority \
  @radix-ui/react-accordion @radix-ui/react-dialog @radix-ui/react-navigation-menu \
  @radix-ui/react-separator @radix-ui/react-slot @radix-ui/react-tabs @radix-ui/react-tooltip \
  @fontsource-variable/bricolage-grotesque @fontsource-variable/instrument-sans \
  @fontsource-variable/jetbrains-mono @fontsource/instrument-serif
npm i -D eslint eslint-config-next prettier
```

Keep `--no-src-dir` so imports are `@/components/...`, `@/lib/...`, `@/hooks/...`.

## 2. Copy kit files

From the skill base directory into the project (create folders as needed):

| Kit file | Project destination |
| --- | --- |
| `assets/styles/tokens.css` | `app/styles/tokens.css` |
| `assets/styles/rb.css` | `app/styles/rb.css` |
| `assets/styles/header.css` | `app/styles/header.css` |
| `assets/styles/dock.css` | `app/styles/dock.css` |
| `assets/styles/footer.css` | `app/styles/footer.css` |
| `assets/styles/intro.css` | `app/styles/intro.css` |
| `assets/core/RevealEngine.tsx` | `components/RevealEngine.tsx` |
| `assets/core/SmoothScroll.tsx` | `components/SmoothScroll.tsx` |
| `assets/core/smooth.ts` | `lib/smooth.ts` |
| `assets/core/gsap.ts` | `lib/gsap.ts` |
| `assets/core/utils.ts` | `lib/utils.ts` |
| `assets/core/useActiveSection.ts` | `hooks/useActiveSection.ts` |
| `assets/reactbits/*.tsx` | `components/reactbits/` |
| `assets/ui/*.tsx` | `components/ui/` |
| `assets/chrome/site-config.ts` | `lib/site-config.ts` |
| `assets/chrome/Logo.tsx` | `components/Logo.tsx` |
| `assets/chrome/GitHubButton.tsx` | `components/GitHubButton.tsx` |
| `assets/chrome/GithubIcon.tsx` | `components/icons/GithubIcon.tsx` |
| `assets/chrome/Intro.tsx` | `components/Intro.tsx` |
| `assets/chrome/SiteHeader.tsx` | `components/SiteHeader.tsx` |
| `assets/chrome/Dock.tsx` | `components/Dock.tsx` |
| `assets/chrome/SiteFooter.tsx` | `components/sections/SiteFooter.tsx` |

Then edit `lib/site-config.ts` first (brand, nav, dock, footer, intro strings).

`app/globals.css` — imports must come first:

```css
@import "tailwindcss";
@import "./styles/tokens.css";
@import "./styles/rb.css";
@import "./styles/header.css";
@import "./styles/dock.css";
@import "./styles/footer.css";
@import "./styles/intro.css";
/* add your own section CSS files below */
```

## 3. Config files

`next.config.mjs`:

```js
import path from "node:path";
import { fileURLToPath } from "node:url";
const __dirname = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",          // static HTML export into out/
  trailingSlash: true,       // /budget -> /budget/index.html (safe on any static host)
  devIndicators: false,
  turbopack: { root: __dirname },
};
export default nextConfig;
```

`postcss.config.mjs`:

```js
const config = { plugins: { "@tailwindcss/postcss": {} } };
export default config;
```

`tsconfig.json` — add path alias if not present:

```json
"baseUrl": ".",
"paths": { "@/*": ["./*"] }
```

`package.json` scripts:

```json
"dev": "next dev",
"build": "next build --webpack",
"lint": "eslint .",
"typecheck": "tsc --noEmit"
```

Build with `--webpack` if the installed Next version's Turbopack production build has issues with your CSS import order; keep whichever builds cleanly and record it.

`components.json` (shadcn CLI compatibility; the kit ships the ui files already):

```json
{
  "$schema": "https://ui.shadcn.com/schema.json",
  "style": "new-york",
  "rsc": true,
  "tsx": true,
  "tailwind": { "config": "", "css": "app/globals.css", "baseColor": "neutral", "cssVariables": true },
  "iconLibrary": "lucide",
  "aliases": { "components": "@/components", "utils": "@/lib/utils", "ui": "@/components/ui", "lib": "@/lib", "hooks": "@/hooks" }
}
```

`eslint.config.mjs` (flat config, Next 15/16):

```js
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { "@next/next/no-img-element": "off" } }, // static export ships pre-optimised WebP
  globalIgnores([".next/**", "out/**", "next-env.d.ts", "preview/**"]),
]);
```

## 4. Root layout (`app/layout.tsx`)

```tsx
import type { Metadata, Viewport } from "next";
import "@fontsource-variable/bricolage-grotesque/index.css";
import "@fontsource-variable/instrument-sans/index.css";
import "@fontsource-variable/jetbrains-mono/index.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "./globals.css";
import { SmoothScroll } from "@/components/SmoothScroll";
import { RevealEngine } from "@/components/RevealEngine";
import { SiteHeader } from "@/components/SiteHeader";
import { Dock } from "@/components/Dock";
import { SiteFooter } from "@/components/sections/SiteFooter";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Brand — tagline", template: "%s · Brand" },
  description: "…",
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: "Brand", images: [{ url: "/og.png", width: 1200, height: 630, alt: "…" }] },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { themeColor: "#06070a", colorScheme: "dark", width: "device-width", initialScale: 1 };

const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(location.pathname!=='/'||location.hash||sessionStorage.getItem('introSeen')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('intro-on');sessionStorage.setItem('introSeen','1');window.setTimeout(function(){if(!d.classList.contains('intro-on'))return;d.classList.remove('intro-on');var o=document.querySelector('.intro');if(o){o.classList.add('intro-exit','intro-fast');o.style.pointerEvents='none';}window.dispatchEvent(new CustomEvent('intro:exit'));},6500);}catch(e){}})();`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <link rel="preload" as="image" href="/brand/icon.webp" type="image/webp" />
      </head>
      <body>
        <a className="skip-link" href="#konten">Lewati ke konten</a>
        <SmoothScroll />
        <RevealEngine />
        <SiteHeader />
        {children}
        <SiteFooter />
        <Dock />
      </body>
    </html>
  );
}
```

Notes:

- `data-scroll-behavior="smooth"` on `<html>` silences the Next 16 warning about `scroll-behavior: smooth` during route transitions.
- Intro boot script: change `'/'` to the home pathname and `introSeen` to your key; keep it aligned with `Intro.tsx` and `SmoothScroll` (`intro:exit` event).
- Chrome components live in the layout so `/` and sub-pages share header, footer, dock, smooth scroll and reveal engine. `Intro` stays in the **home page** only (`app/page.tsx`), so sub-pages never render it.

Home page skeleton:

```tsx
export default function Page() {
  return (
    <>
      <JsonLd />            {/* <script type="application/ld+json" … /> */}
      <Intro />
      <main id="konten">
        <Hero />
        <Ticker />
        …
      </main>
    </>
  );
}
```

Sub-pages (`app/budget/page.tsx`): own `metadata` (title/description/canonical trailing slash/OG), optional `@graph` JSON-LD (WebPage + BreadcrumbList + FAQPage), `<div id="atas"><main id="konten">…</main></div>`. The first element can carry `id="atas"` with `data-anchor="flush"` (or add `#atas { scroll-margin-top: 0 }`).

## 5. Core wiring that must stay consistent

- **SmoothScroll** — Lenis (`lerp: 0.095, autoRaf: false`) pumped by `gsap.ticker`; `lenis.on("scroll", ScrollTrigger.update)`; stops while `html.intro-on`, starts on `intro:exit`; upgrades `a[href^="#"]` clicks to `scrollToHash`; on pathname change jumps to hash target or top using `lenis.scrollTo(target, { immediate: true })` (respects `scroll-margin-top`). Two passes (60ms, 520ms) + `ScrollTrigger.refresh()` handle late layout/fonts.
- **RevealEngine** — single IntersectionObserver + MutationObserver; `data-reveal` → `.is-in` + `data-revealed="true"`.
- **smooth.ts** — `scrollToHash(hash)` via Lenis (honours CSS `scroll-margin-top`; do not add manual offsets), fallback `scrollIntoView` for reduced motion.
- **Tokens** — `#beranda`-like flush anchors must have `data-anchor="flush"`; default anchor offset is 84px.
- **Fonts/Tailwind** — no `tailwind.config.js`; Tailwind v4 reads `@theme inline` from `tokens.css`.

## 6. Metadata, SEO, static export

- `app/sitemap.ts` + `app/robots.ts` with `export const dynamic = "force-static"`; URLs from `process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"`; document that the env var must be set before building for production.
- OG image: 1200×630 PNG at `public/og.png`; easiest route is screenshotting an injected HTML card on the running site with Playwright (load fonts from the page), or compositing a dedicated static page.
- `app/icon.png` / `app/apple-icon.png` from brand mark.
- JSON-LD: `SoftwareApplication` / `Product` / `WebPage` + `BreadcrumbList` + `FAQPage` derived from the same data files that render the UI.
- Canonical paths include trailing slash when `trailingSlash: true` (e.g. `/budget/`).
- Static export disables the Image Optimization API: pre-optimise assets to WebP and use plain `<img>` with width/height/loading/decoding (ESLint rule off in kit config).

## 7. Asset pipeline (sharp, run from a scratch folder)

```js
import sharp from "sharp";
await sharp("src/full.png").resize({ width: 640, height: 640, fit: "inside" }).webp({ quality: 88, alphaQuality: 90 }).toFile("public/brand/art.webp");
await sharp("design/icon.png").trim({ background: "#ffffff", threshold: 10 }).resize(256, 256).webp({ quality: 92 }).toFile("public/brand/icon.webp");
// light line-art mark: greyscale → alpha = clamp((1 - lum - 0.06)/0.86), colour ivory; tint green-ish pixels if any
```

Keep mascots/illustrations 30–50 KB, icons < 15 KB, total `out/` ≈ 3 MB for a landing + sub-page.

## 8. QA tooling (outside app deps)

In a scratch folder (e.g. `../pw`):

```sh
npm init -y && npm i playwright-core axe-core sharp
cp <skill>/assets/qa/*.mjs .
URL=http://localhost:3000 OUT=./shots node qa-smoke.mjs
URL=http://localhost:3000 node qa-axe.mjs
```

Scripts default to macOS Chrome (`CHROME_PATH` to override). Build once with `npm run build`, serve `out/` with `python3 -m http.server 4373 --bind 127.0.0.1 --directory out`, and run QA against the production build too.

## 9. Next 16 reminders

- Read `node_modules/next/dist/docs/` before using unfamiliar APIs.
- `next lint` is gone — use ESLint CLI directly.
- Avoid a `package-lock.json` higher in the directory tree (Next warns); set `turbopack.root`.
- `next build --webpack` still works; `output: "export"` + `trailingSlash: true` yields `out/budget/index.html`.
- `usePathname` returns paths without trailing slash? It returns the actual pathname (`/budget/` with trailingSlash) — always normalize before comparing.
- `<Link href="/budget">` renders `/budget/` automatically with `trailingSlash: true`; selectors in tests should match the normalized path or use classes.

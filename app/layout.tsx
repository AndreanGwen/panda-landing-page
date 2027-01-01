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
import { ThemeSync } from "@/components/ThemeSync";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const title = "Panda — Uang rapi, pikiran tenang.";
const description =
  "Panda adalah aplikasi keuangan pribadi untuk iPhone: satukan saldo semua akun, catat pengeluaran dari bukti pembayaran dengan dua ketukan, pantau langganan, dan capai goal tabungan. Lokal, privat, tanpa login—dan sumber terbuka.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · Panda",
  },
  description,
  applicationName: "Panda",
  keywords: [
    "Panda",
    "aplikasi keuangan",
    "keuangan pribadi",
    "aplikasi iPhone",
    "pencatat pengeluaran",
    "goal tabungan",
    "Panda Tap",
    "local-first",
    "open source",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "/",
    siteName: "Panda",
    title,
    description,
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "Panda — aplikasi keuangan pribadi untuk iPhone. Uang rapi, pikiran tenang.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#06070a",
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

/**
 * Runs before first paint:
 *  - marks JS availability for progressive scroll reveals
 *  - decides whether the brand intro plays (first visit in this tab, no hash,
 *    no reduced-motion preference) and locks scrolling while it does
 *  - safety net: reveals the page if hydration never happens
 */
const bootScript = `(function(){try{var d=document.documentElement;if(location.pathname.indexOf('/android')===0)d.classList.add('theme-light');d.classList.add('js');if(location.pathname!=='/'||location.hash||sessionStorage.getItem('pandaSeen')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;d.classList.add('intro-on');sessionStorage.setItem('pandaSeen','1');window.setTimeout(function(){if(!d.classList.contains('intro-on'))return;d.classList.remove('intro-on');var o=document.querySelector('.intro');if(o){o.classList.add('intro-exit','intro-fast');o.style.pointerEvents='none';}window.dispatchEvent(new CustomEvent('panda:intro-exit'));},6500);}catch(e){}})();`;

/**
 * Story panels are laid out horizontally and pinned by GSAP on desktop.
 * Without JavaScript the pin never runs, so stack the panels instead.
 */
const noScriptStory = `@media (min-width:1024px){.story-viewport{height:auto!important;min-height:0!important;overflow:visible!important}.story-track{display:block!important;width:100%!important;height:auto!important;transform:none!important}.story-hud{display:none!important}.story-opener{width:100%!important;height:auto!important;padding:120px var(--gutter) 84px!important;border-right:0!important;border-bottom:1px solid var(--line)!important}.story-dial{display:none!important}.story-panel{width:100%!important;height:auto!important;border-right:0!important;border-bottom:1px solid var(--line)!important}.story-panel-inner,.story-panel.is-flipped .story-panel-inner{height:auto!important;padding:84px var(--gutter)!important}.story-phone{width:300px!important}}`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="id" className="dark" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style dangerouslySetInnerHTML={{ __html: noScriptStory }} />
        </noscript>
        <link
          rel="preload"
          as="image"
          href="/brand/panda-icon.webp"
          type="image/webp"
        />
      </head>
      <body>
        <a className="skip-link" href="#konten">
          Lewati ke konten
        </a>
        <SmoothScroll />
        <RevealEngine />
        <ThemeSync />
        <SiteHeader />
        {children}
        <SiteFooter />
        <Dock />
      </body>
    </html>
  );
}

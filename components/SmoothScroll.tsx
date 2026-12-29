"use client";

import * as React from "react";
import Lenis from "lenis";
import { gsap, initGsap, ScrollTrigger } from "@/lib/gsap";
import { setLenis, scrollToHash } from "@/lib/smooth";

/**
 * Lenis smooth scrolling wired into GSAP's ticker + ScrollTrigger,
 * with graceful fallbacks for reduced motion and the intro overlay.
 * Also upgrades every in-page anchor to a smooth scroll.
 */
export function SmoothScroll() {
  React.useEffect(() => {
    const html = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    initGsap();

    let lenis: Lenis | null = null;
    let tick: ((time: number) => void) | null = null;
    let onIntroExit: (() => void) | null = null;

    if (!reduce) {
      lenis = new Lenis({
        lerp: 0.095,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.5,
        autoRaf: false,
      });
      setLenis(lenis);

      lenis.on("scroll", ScrollTrigger.update);
      const raf = (time: number) => lenis?.raf(time * 1000);
      tick = raf;
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);

      if (html.classList.contains("intro-on")) {
        lenis.stop();
        onIntroExit = () => lenis?.start();
        window.addEventListener("panda:intro-exit", onIntroExit, { once: true });
      }
    }

    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      )
        return;
      const anchor = (event.target as Element | null)?.closest?.(
        'a[href^="#"]'
      );
      if (!anchor) return;
      const href = anchor.getAttribute("href");
      if (!href || href === "#") return;
      const target = document.querySelector(href);
      if (!target) return;
      event.preventDefault();
      scrollToHash(href);
    };

    document.addEventListener("click", onClick);

    const onFonts = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(onFonts).catch(() => {});

    return () => {
      document.removeEventListener("click", onClick);
      if (onIntroExit) window.removeEventListener("panda:intro-exit", onIntroExit);
      if (tick) gsap.ticker.remove(tick);
      lenis?.destroy();
      setLenis(null);
    };
  }, []);

  return null;
}

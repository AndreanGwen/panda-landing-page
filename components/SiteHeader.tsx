"use client";

import * as React from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import {
  Sheet,
  SheetContent,
  SheetTitle,
} from "@/components/ui/sheet";
import { Logo } from "@/components/Logo";
import { GitHubButton } from "@/components/GitHubButton";
import { NAV_ITEMS } from "@/lib/content";
import { scrollToHash } from "@/lib/smooth";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);
const DESKTOP_LINKS = NAV_ITEMS.slice(0, 5);

export function SiteHeader() {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const active = useActiveSection(SECTION_IDS);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const go = (event: React.MouseEvent, id: string) => {
    event.preventDefault();
    event.stopPropagation();
    setOpen(false);
    window.setTimeout(() => scrollToHash(`#${id}`), 380);
  };

  return (
    <>
      <motion.span
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <header className={cn("site-header", scrolled && "is-stuck")}>
        <div className="site-header-inner container-x">
          <Logo />

          <NavigationMenu className="site-nav" aria-label="Navigasi utama">
            <NavigationMenuList className="site-nav-list">
              {DESKTOP_LINKS.map((item) => (
                <NavigationMenuItem key={item.id}>
                  <NavigationMenuLink asChild>
                    <a
                      href={`#${item.id}`}
                      className={cn(
                        "nav-link",
                        active === item.id && "is-active"
                      )}
                      aria-current={active === item.id ? "location" : undefined}
                    >
                      {item.label}
                    </a>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <div className="site-header-cta">
            <GitHubButton
              variant="ghost"
              label="GitHub"
              className="site-gh"
            />
            <a className="hdr-demo" href="#panda-tap">
              <span>Coba demo</span>
              <ArrowUpRight className="size-4" strokeWidth={2.2} />
            </a>
            <button
              type="button"
              className="hdr-menu"
              aria-label="Buka menu navigasi"
              aria-expanded={open}
              onClick={() => setOpen(true)}
            >
              <Menu className="size-5" strokeWidth={1.8} />
            </button>
          </div>
        </div>
      </header>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="right" aria-describedby={undefined}>
          <SheetTitle className="sr-only">Menu navigasi Panda</SheetTitle>
          <div className="sheet-top">
            <Logo onClick={() => setOpen(false)} />
            <span className="label-mono no-rule">Menu</span>
          </div>

          <nav className="sheet-nav" aria-label="Navigasi seluler">
            {NAV_ITEMS.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={cn("sheet-link", active === item.id && "is-active")}
                style={{ "--i": i } as React.CSSProperties}
                onClick={(event) => go(event, item.id)}
              >
                <span className="sheet-link-index">
                  0{i + 1}
                </span>
                <span className="sheet-link-label">{item.label}</span>
                <ArrowUpRight className="size-5" strokeWidth={1.6} />
              </a>
            ))}
          </nav>

          <div className="sheet-foot">
            <p>
              Aplikasi keuangan pribadi untuk iPhone. Lokal, privat, dan
              sumber terbuka.
            </p>
            <div className="sheet-actions">
              <a
                href="#panda-tap"
                className="sheet-cta"
                onClick={(event) => go(event, "panda-tap")}
              >
                Coba demo <ArrowUpRight className="size-4" />
              </a>
              <GitHubButton variant="outline" label="View on GitHub" />
            </div>
            <span className="label-mono no-rule sheet-meta">
              Untuk iPhone · iOS 17+
            </span>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

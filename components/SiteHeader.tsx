"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring } from "motion/react";
import { ArrowUpRight, Menu } from "lucide-react";
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
} from "@/components/ui/navigation-menu";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Logo } from "@/components/Logo";
import { GitHubButton } from "@/components/GitHubButton";
import { AppleIcon, AndroidIcon } from "@/components/icons/PlatformIcons";
import {
  ANDROID_NAV_ITEMS,
  ANDROID_URL,
  NAV_ITEMS,
} from "@/lib/content";
import { scrollToHash } from "@/lib/smooth";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

/** The navbar has two camps: landing sections and standalone pages. */
const SECTION_LINKS = NAV_ITEMS.slice(0, 5);
const WATCH_IDS = NAV_ITEMS.map((item) => item.id);
const ANDROID_WATCH_IDS = ANDROID_NAV_ITEMS.map((item) => item.id);
const NO_IDS: string[] = [];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isBudget = pathname === "/budget" || pathname === "/budget/";
  const isAndroid = pathname === "/android" || pathname === "/android/";
  const inPage = isHome || isAndroid;
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  const active = useActiveSection(
    isAndroid ? ANDROID_WATCH_IDS : isHome ? WATCH_IDS : NO_IDS
  );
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

  const sectionLinks = isAndroid ? ANDROID_NAV_ITEMS : SECTION_LINKS;
  const logoHref = inPage ? "#beranda" : "/";

  return (
    <>
      <motion.span
        className="scroll-progress"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />
      <header className={cn("site-header", (scrolled || !isHome) && "is-stuck")}>
        <div className="site-header-inner container-x">
          <Logo href={logoHref} />

          <div className="site-nav">
            <NavigationMenu className="nav-group" aria-label="Section">
              <span className="nav-group-label" aria-hidden="true">
                Section
              </span>
              <NavigationMenuList className="site-nav-list">
                {sectionLinks.map((item) => (
                  <NavigationMenuItem key={item.id}>
                    <NavigationMenuLink asChild>
                      {inPage ? (
                        <a
                          href={`#${item.id}`}
                          className={cn(
                            "nav-link",
                            active === item.id && "is-active"
                          )}
                          aria-current={
                            active === item.id ? "location" : undefined
                          }
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link href={`/#${item.id}`} className="nav-link">
                          {item.label}
                        </Link>
                      )}
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>

            <span className="nav-divider" aria-hidden="true" />

            <NavigationMenu className="nav-group" aria-label="Halaman lain">
              <span className="nav-group-label" aria-hidden="true">
                Halaman
              </span>
              <NavigationMenuList className="site-nav-list">
                <NavigationMenuItem>
                  <NavigationMenuLink asChild>
                    <Link
                      href="/budget"
                      className={cn(
                        "nav-link nav-link--page",
                        isBudget && "is-active"
                      )}
                      aria-current={isBudget ? "page" : undefined}
                    >
                      Budget
                      <span className="nav-new">Baru</span>
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          <div className="site-header-cta">
            <GitHubButton variant="ghost" label="GitHub" className="site-gh" />
            <Link
              href={isAndroid ? "/" : ANDROID_URL}
              className="hdr-platform"
              aria-label={
                isAndroid
                  ? "iOS — kembali ke Panda untuk iPhone"
                  : "Android — buka halaman Panda untuk Android"
              }
            >
              {isAndroid ? (
                <AppleIcon className="hdr-platform-icon" />
              ) : (
                <AndroidIcon className="hdr-platform-icon" />
              )}
              <span>{isAndroid ? "iOS" : "Android"}</span>
            </Link>
            {inPage ? (
              <a className="hdr-demo" href="#panda-tap">
                <span>Coba demo</span>
                <ArrowUpRight className="size-4" strokeWidth={2.2} />
              </a>
            ) : (
              <Link className="hdr-demo" href="/#panda-tap">
                <span>Coba demo</span>
                <ArrowUpRight className="size-4" strokeWidth={2.2} />
              </Link>
            )}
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
            <Logo href={logoHref} onClick={() => setOpen(false)} />
            <span className="label-mono no-rule">Menu</span>
          </div>

          <nav className="sheet-nav" aria-label="Navigasi seluler">
            <span className="sheet-group-label">Section</span>
            {sectionLinks.map((item, i) => {
              const className = cn(
                "sheet-link",
                inPage && active === item.id && "is-active"
              );
              const style = { "--i": i } as React.CSSProperties;
              return inPage ? (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  className={className}
                  style={style}
                  onClick={(event) => go(event, item.id)}
                >
                  <span className="sheet-link-index">0{i + 1}</span>
                  <span className="sheet-link-label">{item.label}</span>
                  <ArrowUpRight className="size-5" strokeWidth={1.6} />
                </a>
              ) : (
                <Link
                  key={item.id}
                  href={`/#${item.id}`}
                  className={className}
                  style={style}
                  onClick={() => setOpen(false)}
                >
                  <span className="sheet-link-index">0{i + 1}</span>
                  <span className="sheet-link-label">{item.label}</span>
                  <ArrowUpRight className="size-5" strokeWidth={1.6} />
                </Link>
              );
            })}

            <span className="sheet-group-label sheet-group-label--next">
              Halaman
            </span>
            <Link
              href="/budget"
              className={cn(
                "sheet-link sheet-link--page",
                isBudget && "is-active"
              )}
              style={{ "--i": sectionLinks.length } as React.CSSProperties}
              aria-current={isBudget ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              <span className="sheet-link-index">01</span>
              <span className="sheet-link-label">Budget</span>
              <span className="sheet-new">Baru</span>
              <ArrowUpRight className="size-5" strokeWidth={1.6} />
            </Link>
            <Link
              href={isAndroid ? "/" : ANDROID_URL}
              className="sheet-link sheet-link--page sheet-link--platform"
              style={
                { "--i": sectionLinks.length + 1 } as React.CSSProperties
              }
              onClick={() => setOpen(false)}
            >
              <span className="sheet-link-index">02</span>
              <span className="sheet-link-label">
                {isAndroid ? "iOS" : "Android"}
              </span>
              {isAndroid ? (
                <AppleIcon className="size-5" />
              ) : (
                <AndroidIcon className="size-5" />
              )}
            </Link>
          </nav>

          <div className="sheet-foot">
            <p>
              {isAndroid
                ? "Aplikasi keuangan pribadi untuk Android. Lokal, privat, tanpa izin internet."
                : "Aplikasi keuangan pribadi untuk iPhone. Lokal, privat, dan sumber terbuka."}
            </p>
            <div className="sheet-actions">
              {inPage ? (
                <a
                  href="#panda-tap"
                  className="sheet-cta"
                  onClick={(event) => go(event, "panda-tap")}
                >
                  Coba demo <ArrowUpRight className="size-4" />
                </a>
              ) : (
                <Link
                  href="/#panda-tap"
                  className="sheet-cta"
                  onClick={() => setOpen(false)}
                >
                  Coba demo <ArrowUpRight className="size-4" />
                </Link>
              )}
              <GitHubButton variant="outline" label="View on GitHub" />
            </div>
            <span className="label-mono no-rule sheet-meta">
              {isAndroid ? "Untuk Android · 10+" : "Untuk iPhone · iOS 17+"}
            </span>
          </div>
        </SheetContent>
      </Sheet>
    </>
  );
}

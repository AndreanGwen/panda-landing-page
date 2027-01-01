"use client";

/**
 * SectionDock — React Bits' Dock idea, rebuilt for Panda.
 * macOS-style magnification on hover, Radix tooltips, scroll-spy active dot.
 * Desktop only; path-aware: on the landing page it lists sections + pages,
 * on /android it lists Android sections + the way back to iOS, and on /budget
 * it lists that page's sections + the way back home.
 */
import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  Clock3,
  Hand,
  House,
  Info,
  Layers,
  LayoutGrid,
  ListChecks,
  Orbit,
  PiggyBank,
  Scale,
  ShieldCheck,
  SunMoon,
} from "lucide-react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GithubIcon } from "@/components/icons/GithubIcon";
import { AppleIcon, AndroidIcon } from "@/components/icons/PlatformIcons";
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToHash } from "@/lib/smooth";
import { ANDROID_URL, REPO_URL } from "@/lib/content";
import { cn } from "@/lib/utils";

const HOME_SECTIONS = [
  { id: "tentang", label: "Tentang", Icon: Info },
  { id: "fitur", label: "Fitur", Icon: LayoutGrid },
  { id: "panda-tap", label: "Panda Tap", Icon: Hand },
  { id: "sehari", label: "Sehari", Icon: Clock3 },
  { id: "tema", label: "Tampilan", Icon: SunMoon },
  { id: "privasi", label: "Privasi", Icon: ShieldCheck },
] as const;

const ANDROID_SECTIONS = [
  { id: "tentang", label: "Tentang", Icon: Info },
  { id: "fitur", label: "Fitur", Icon: LayoutGrid },
  { id: "panda-tap", label: "Panda Tap", Icon: Hand },
  { id: "tampilan", label: "Tampilan", Icon: SunMoon },
  { id: "privasi", label: "Privasi", Icon: ShieldCheck },
] as const;

const BUDGET_SECTIONS = [
  { id: "simulasi", label: "Simulasi", Icon: Orbit },
  { id: "cara-kerja", label: "Cara kerja", Icon: Layers },
  { id: "panduan", label: "Panduan", Icon: ListChecks },
  { id: "aturan", label: "Aturan", Icon: Scale },
] as const;

const HOME_IDS = [...HOME_SECTIONS.map((item) => item.id), "github"];
const ANDROID_IDS = ANDROID_SECTIONS.map((item) => item.id);
const BUDGET_IDS = BUDGET_SECTIONS.map((item) => item.id);
const NO_IDS: string[] = [];

type DockItemProps = {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  label: string;
  active?: boolean;
  href: string;
  external?: boolean;
  children: React.ReactNode;
};

function DockItem({
  mouseX,
  label,
  active,
  href,
  external,
  children,
}: DockItemProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const isHash = href.startsWith("#");

  const distance = useTransform(mouseX, (value) => {
    const bounds = ref.current?.getBoundingClientRect();
    if (!bounds) return 9999;
    return value - bounds.x - bounds.width / 2;
  });
  const sizeTarget = useTransform(distance, [-120, 0, 120], [38, 54, 38]);
  const size = useSpring(sizeTarget, {
    mass: 0.1,
    stiffness: 190,
    damping: 15,
  });

  const linkClass = cn("dock-link", active && "is-active");
  const onHashClick = (event: React.MouseEvent) => {
    event.preventDefault();
    scrollToHash(href);
  };

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div ref={ref} className="dock-cell">
          <motion.div
            className="dock-tile"
            style={reduce ? undefined : { width: size, height: size }}
          >
            {external ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className={linkClass}
              >
                {children}
              </a>
            ) : isHash ? (
              <a
                href={href}
                onClick={onHashClick}
                aria-label={label}
                aria-current={active ? "location" : undefined}
                className={linkClass}
              >
                {children}
              </a>
            ) : (
              <Link
                href={href}
                aria-label={label}
                aria-current={active ? "page" : undefined}
                className={linkClass}
              >
                {children}
              </Link>
            )}
          </motion.div>
        </div>
      </TooltipTrigger>
      <TooltipContent side="top" sideOffset={12}>
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export function Dock() {
  const mouseX = useMotionValue(Infinity);
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isBudget = pathname === "/budget" || pathname === "/budget/";
  const isAndroid = pathname === "/android" || pathname === "/android/";
  const [shown, setShown] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const active = useActiveSection(
    isBudget
      ? BUDGET_IDS
      : isAndroid
        ? ANDROID_IDS
        : isHome
          ? HOME_IDS
          : NO_IDS
  );

  React.useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const footer = document.querySelector<HTMLElement>(".site-footer");
      const nearFooter = footer
        ? footer.getBoundingClientRect().top < vh - 12
        : false;
      const intro = document.documentElement.classList.contains("intro-on");
      setShown(!intro && y > vh * (isHome ? 0.72 : 0.35));
      setHidden(nearFooter);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isHome, pathname]);

  const sections = isAndroid
    ? ANDROID_SECTIONS
    : isBudget
      ? BUDGET_SECTIONS
      : HOME_SECTIONS;
  const sectionHref = (id: string) =>
    isBudget || isHome || isAndroid ? `#${id}` : `/#${id}`;

  return (
    <div
      className={cn("dock", shown && "is-shown", hidden && "is-hidden")}
      inert={!shown || hidden}
    >
      <TooltipProvider delayDuration={80}>
        <nav
          className="dock-panel"
          aria-label="Navigasi cepat"
          onMouseMove={(event) => mouseX.set(event.clientX)}
          onMouseLeave={() => mouseX.set(Infinity)}
        >
          {sections.map(({ id, label, Icon }) => (
            <DockItem
              key={id}
              mouseX={mouseX}
              label={label}
              href={sectionHref(id)}
              active={active === id}
            >
              <Icon aria-hidden="true" />
            </DockItem>
          ))}

          <span className="dock-sep" aria-hidden="true" />

          {isBudget ? (
            <>
              <DockItem mouseX={mouseX} label="Beranda" href="/">
                <House aria-hidden="true" />
              </DockItem>
              <DockItem mouseX={mouseX} label="Fitur Panda" href="/#fitur">
                <LayoutGrid aria-hidden="true" />
              </DockItem>
              <DockItem
                mouseX={mouseX}
                label="Panda untuk Android"
                href={ANDROID_URL}
              >
                <AndroidIcon className="dock-platform-icon" />
              </DockItem>
            </>
          ) : isAndroid ? (
            <>
              <DockItem mouseX={mouseX} label="Budget" href="/budget">
                <PiggyBank aria-hidden="true" />
              </DockItem>
              <DockItem
                mouseX={mouseX}
                label="Panda untuk iPhone (iOS)"
                href="/"
              >
                <AppleIcon className="dock-platform-icon dock-platform-icon--apple" />
              </DockItem>
            </>
          ) : (
            <>
              <DockItem mouseX={mouseX} label="Budget" href="/budget">
                <PiggyBank aria-hidden="true" />
              </DockItem>
              <DockItem
                mouseX={mouseX}
                label="Panda untuk Android"
                href={ANDROID_URL}
              >
                <AndroidIcon className="dock-platform-icon" />
              </DockItem>
            </>
          )}

          <DockItem
            mouseX={mouseX}
            label="GitHub"
            href={REPO_URL}
            external
          >
            <GithubIcon className="dock-github" />
          </DockItem>
        </nav>
      </TooltipProvider>
    </div>
  );
}

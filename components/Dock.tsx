"use client";

/**
 * SectionDock — React Bits' Dock idea, rebuilt for Panda.
 * macOS-style magnification on hover, Radix tooltips, scroll-spy active dot.
 * Desktop only; appears after the hero and steps aside for the footer.
 */
import * as React from "react";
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
  Info,
  LayoutGrid,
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
import { useActiveSection } from "@/hooks/useActiveSection";
import { scrollToHash } from "@/lib/smooth";
import { REPO_URL } from "@/lib/content";
import { cn } from "@/lib/utils";

const ITEMS = [
  { id: "tentang", label: "Tentang", Icon: Info },
  { id: "fitur", label: "Fitur", Icon: LayoutGrid },
  { id: "panda-tap", label: "Panda Tap", Icon: Hand },
  { id: "sehari", label: "Sehari", Icon: Clock3 },
  { id: "tema", label: "Tampilan", Icon: SunMoon },
  { id: "privasi", label: "Privasi", Icon: ShieldCheck },
] as const;

const WATCH_IDS = [...ITEMS.map((item) => item.id), "github"];

type DockItemProps = {
  mouseX: ReturnType<typeof useMotionValue<number>>;
  label: string;
  active?: boolean;
  external?: boolean;
  href: string;
  onClick: (event: React.MouseEvent<HTMLAnchorElement>, href: string) => void;
  children: React.ReactNode;
};

function DockItem({
  mouseX,
  label,
  active,
  external,
  href,
  onClick,
  children,
}: DockItemProps) {
  const ref = React.useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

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

  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div ref={ref} className="dock-cell">
          <motion.div
            className="dock-tile"
            style={reduce ? undefined : { width: size, height: size }}
          >
            <a
              href={href}
              onClick={(event) => onClick(event, href)}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              aria-label={label}
              aria-current={active ? "location" : undefined}
              className={cn("dock-link", active && "is-active")}
            >
              {children}
            </a>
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
  const [shown, setShown] = React.useState(false);
  const [hidden, setHidden] = React.useState(false);
  const active = useActiveSection(WATCH_IDS);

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
      setShown(!intro && y > vh * 0.72);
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
  }, []);

  const onClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    scrollToHash(href);
  };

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
          {ITEMS.map(({ id, label, Icon }) => (
            <DockItem
              key={id}
              mouseX={mouseX}
              label={label}
              href={`#${id}`}
              active={active === id}
              onClick={onClick}
            >
              <Icon aria-hidden="true" />
            </DockItem>
          ))}
          <span className="dock-sep" aria-hidden="true" />
          <DockItem
            mouseX={mouseX}
            label="GitHub"
            href={REPO_URL}
            external
            onClick={onClick}
          >
            <GithubIcon className="dock-github" />
          </DockItem>
        </nav>
      </TooltipProvider>
    </div>
  );
}

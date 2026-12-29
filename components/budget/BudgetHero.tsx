import Link from "next/link";
import {
  ArrowDown,
  ArrowLeft,
  CalendarDays,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { InteractiveDotGrid } from "@/components/reactbits/InteractiveDotGrid";
import { Threads } from "@/components/reactbits/Threads";
import { BudgetOrbital } from "./BudgetOrbital";

const META = [
  { Icon: CalendarDays, label: "Reset tiap tanggal 1" },
  { Icon: Wallet, label: "Semua akun dihitung" },
  { Icon: ShieldCheck, label: "Saldo tetap bisa dipakai" },
];

export function BudgetHero() {
  return (
    <section id="simulasi" className="bud-hero">
      <div className="bud-hero-bg" aria-hidden="true">
        <div className="bud-glow bud-glow--mint" />
        <div className="bud-glow bud-glow--blue" />
        <InteractiveDotGrid className="bud-dots" />
        <div className="bud-threads">
          <Threads
            opacity={0.52}
            lines={58}
            spread={0.68}
            colors={["#69e8c7", "#7f99ff", "#b9a4ff", "#ff987c", "#f3c867"]}
          />
        </div>
        <div className="bud-vignette" />
      </div>

      <div className="container-x bud-hero-inner">
        <div className="bud-copy">
          <Badge
            className="hero-badge bud-badge bud-rise"
            variant="default"
            style={{ "--d": "0.05s" } as React.CSSProperties}
          >
            <span className="hero-live" aria-hidden="true" />
            Budget per kategori · Fitur Panda
          </Badge>

          <h1
            className="bud-title display-1"
            aria-label="Berapa lagi yang bisa kamu pakai?"
          >
            <span className="bud-line">
              <span
                className="bud-line-inner"
                style={{ "--d": "0.12s" } as React.CSSProperties}
              >
                Berapa lagi
              </span>
            </span>
            <span className="bud-line">
              <span
                className="bud-line-inner"
                style={{ "--d": "0.2s" } as React.CSSProperties}
              >
                yang bisa
              </span>
            </span>
            <span className="bud-line bud-line--accent">
              <span className="bud-line-mask">
                <span
                  className="bud-line-inner"
                  style={{ "--d": "0.28s" } as React.CSSProperties}
                >
                  <em className="serif-it bud-accent">kamu pakai?</em>
                </span>
              </span>
              <svg
                className="hero-scribble bud-scribble"
                style={{ "--d": "0.82s" } as React.CSSProperties}
                viewBox="0 0 320 22"
                preserveAspectRatio="none"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M5 15 C 58 6, 104 19, 162 11 S 262 4, 314 12"
                  pathLength={1}
                  stroke="currentColor"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            </span>
          </h1>

          <p
            className="bud-lead lead bud-rise"
            style={{ "--d": "0.42s" } as React.CSSProperties}
          >
            Tentukan batas bulanan untuk tiap kategori. Panda menjumlahkan
            pengeluaran dari semua akun, jadi kamu langsung tahu sisanya—dan
            saldo tetap bisa kamu pakai.
          </p>

          <div
            className="bud-cta-row bud-rise"
            style={{ "--d": "0.52s" } as React.CSSProperties}
          >
            <a href="#orbital" className="hero-demo glare">
              <span className="glare-sheen" aria-hidden="true" />
              <span className="hero-demo-icon">
                <ArrowDown className="size-4" strokeWidth={2.4} />
              </span>
              <span className="hero-demo-label">Coba simulasi</span>
              <span className="hero-demo-tag">
                <i aria-hidden="true" /> interaktif
              </span>
            </a>
            <Link
              href="/#fitur"
              className="gh-btn gh-btn--outline bud-hero-secondary"
            >
              <ArrowLeft className="size-4" strokeWidth={2} aria-hidden="true" />
              <span className="gh-btn-label">Semua fitur</span>
            </Link>
          </div>

          <ul
            className="hero-meta bud-meta bud-rise"
            style={{ "--d": "0.64s" } as React.CSSProperties}
          >
            {META.map(({ Icon, label }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div id="orbital" className="bud-console">
          <BudgetOrbital />
        </div>
      </div>

      <div className="bud-hero-foot container-x">
        <a href="#cara-kerja" className="hero-scroll">
          <span className="hero-scroll-line">
            <i aria-hidden="true" />
          </span>
          <span>Gulir untuk melihat cara kerjanya</span>
        </a>
        <span className="bud-hero-foot-note">
          Budget per kategori · Data contoh
        </span>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import {
  ArrowDown,
  Check,
  CloudOff,
  Code2,
  Eye,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { Phone } from "@/components/phone/Phone";
import {
  GoalScreen,
  HomeScreen,
  Ring,
} from "@/components/phone/screens";
import { Threads } from "@/components/reactbits/Threads";
import { InteractiveDotGrid } from "@/components/reactbits/InteractiveDotGrid";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { GitHubButton } from "@/components/GitHubButton";
import { Badge } from "@/components/ui/badge";

const META = [
  { Icon: Smartphone, label: "Untuk iPhone · iOS 17+" },
  { Icon: ShieldCheck, label: "Tanpa login" },
  { Icon: CloudOff, label: "Tanpa cloud" },
  { Icon: Code2, label: "Open source" },
];

export function Hero() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 110]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [0, 5]);
  const bY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const chipsY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, 80]);

  const still = reduce
    ? {}
    : { y: phoneY, rotateZ: phoneRotate };

  return (
    <section ref={sectionRef} id="beranda" className="hero">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-glow hero-glow--blue" />
        <div className="hero-glow hero-glow--coral" />
        <InteractiveDotGrid className="hero-dots" />
        <div className="hero-threads">
          <Threads opacity={0.62} lines={70} spread={0.72} />
        </div>
        <div className="hero-vignette" />
      </div>

      <div className="hero-inner container-x">
        <div className="hero-copy">
          <Badge className="hero-badge intro-gate" variant="default">
            <span className="hero-live" aria-hidden="true" />
            Aplikasi keuangan pribadi untuk iPhone
          </Badge>

          <h1
            className="hero-title display-1"
            aria-label="Uang berantakan? Panda yang rapikan."
          >
            <span className="hero-line">
              <span
                className="hero-line-inner intro-gate"
                style={{ "--i": 0 } as React.CSSProperties}
              >
                Uang
              </span>
            </span>
            <span className="hero-line">
              <span
                className="hero-line-inner intro-gate"
                style={{ "--i": 1 } as React.CSSProperties}
              >
                berantakan?
              </span>
            </span>
            <span className="hero-line">
              <span
                className="hero-line-inner intro-gate"
                style={{ "--i": 2 } as React.CSSProperties}
              >
                Panda yang
              </span>
            </span>
            <span className="hero-line hero-line--accent">
              <span className="hero-line-mask">
                <span
                  className="hero-line-inner intro-gate"
                  style={{ "--i": 3 } as React.CSSProperties}
                >
                  <em className="serif-it hero-accent">rapikan.</em>
                </span>
              </span>
              <svg
                className="hero-scribble intro-gate"
                style={{ "--i": 3 } as React.CSSProperties}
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
            className="hero-lead lead intro-gate"
            style={{ "--i": 4 } as React.CSSProperties}
          >
            Saldo semua akun, pengeluaran, langganan, dan goal tabungan dalam
            satu aplikasi iPhone. Privat, offline, tanpa login.
          </p>

          <div
            className="hero-cta intro-gate"
            style={{ "--i": 5 } as React.CSSProperties}
          >
            <a href="#panda-tap" className="hero-demo glare">
              <span className="glare-sheen" aria-hidden="true" />
              <span className="hero-demo-icon">
                <ArrowDown className="size-4" strokeWidth={2.4} />
              </span>
              <span className="hero-demo-label">Coba demo</span>
              <span className="hero-demo-tag">
                <i aria-hidden="true" /> interaktif
              </span>
            </a>
            <GitHubButton variant="outline" label="View on GitHub" />
          </div>

          <ul
            className="hero-meta intro-gate"
            style={{ "--i": 6 } as React.CSSProperties}
          >
            {META.map(({ Icon, label }) => (
              <li key={label}>
                <Icon aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="hero-visual">
          <div className="hero-orbit" aria-hidden="true">
            <span className="hero-orbit-dot">
              <i />
            </span>
          </div>
          <motion.div
            className="hero-stage-glow"
            style={reduce ? undefined : { y: glowY }}
            aria-hidden="true"
          />

          <motion.div
            className="hero-phone-b"
            style={reduce ? undefined : { y: bY }}
            aria-hidden="true"
          >
            <div className="hero-phone-b-in intro-gate">
              <div className="hero-phone-b-tilt">
                <Phone label="Contoh layar Goal di Panda">
                  <GoalScreen />
                </Phone>
              </div>
            </div>
          </motion.div>

          <TiltedCard className="hero-phone-tilt" max={5}>
            <div className="hero-phone-enter intro-gate">
              <motion.div className="hero-phone-parallax" style={still}>
                <div className="hero-phone-float">
                  <Phone
                    className="hero-phone-a"
                    label="Simulasi Beranda Panda dengan data contoh. Pilih kartu akun atau ketuk ikon mata untuk menyembunyikan saldo."
                  >
                    <HomeScreen interactive />
                  </Phone>
                </div>
              </motion.div>
            </div>
          </TiltedCard>

          <motion.div
            className="hero-chips"
            style={reduce ? undefined : { y: chipsY }}
          >
            <div
              className="hero-chip hero-chip--tap intro-gate"
              style={{ "--d": "0.95s" } as React.CSSProperties}
            >
              <div className="chip-float">
                <div className="chip-card chip-card--tap">
                  <span className="chip-icon chip-icon--coral">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V12" />
                      <path d="M11 11.5v-1a1.5 1.5 0 0 1 3 0V12" />
                      <path d="M14 12v-.5a1.5 1.5 0 0 1 3 0V16a6 6 0 0 1-6 6h-1.4a5 5 0 0 1-3.8-1.8L3 17.2a1.7 1.7 0 0 1 2.5-2.2L8 17" />
                    </svg>
                  </span>
                  <span className="chip-text">
                    <span className="chip-label">Panda Tap</span>
                    <strong>Draft baru · Rp35.000</strong>
                    <small>Kopi Sore · BCA mobile</small>
                  </span>
                  <span className="chip-check">
                    <Check aria-hidden="true" />
                  </span>
                </div>
              </div>
            </div>

            <div
              className="hero-chip hero-chip--goal intro-gate"
              style={{ "--d": "1.1s" } as React.CSSProperties}
            >
              <div className="chip-float chip-float--slow">
                <div className="chip-card chip-card--goal">
                  <span className="chip-ring">
                    <Ring percent={64} size={64} stroke={7} />
                    <b>64%</b>
                  </span>
                  <span className="chip-text">
                    <span className="chip-label">Goal</span>
                    <strong>Liburan</strong>
                    <small>Rp8.000.000</small>
                  </span>
                </div>
              </div>
            </div>

            <div
              className="hero-chip hero-chip--free intro-gate"
              style={{ "--d": "1.22s" } as React.CSSProperties}
            >
              <div className="chip-float">
                <div className="chip-card chip-card--free">
                  <span className="chip-text">
                    <span className="chip-label">
                      Saldo bebas <Eye aria-hidden="true" />
                    </span>
                    <strong>Rp9.950.000</strong>
                    <small>
                      <i aria-hidden="true" /> Siap dipakai, tetap di akunmu
                    </small>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="hero-foot container-x">
        <a href="#tentang" className="hero-scroll">
          <span className="hero-scroll-line">
            <i aria-hidden="true" />
          </span>
          <span>Gulir untuk kenalan</span>
        </a>
        <span className="hero-foot-note">
          SwiftUI · SwiftData · Swift Charts
        </span>
      </div>

      <span className="hero-side-note" aria-hidden="true">
        Local-first · iPhone · iOS 17+
      </span>
    </section>
  );
}

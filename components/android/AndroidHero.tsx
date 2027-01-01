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
  Code2,
  Download,
  Hand,
  ShieldCheck,
  Smartphone,
  WifiOff,
} from "lucide-react";
import { AndroidPhone } from "./AndroidPhone";
import {
  BudgetScreen,
  HomeScreen,
  Ring,
} from "@/components/phone/screens";
import { Threads } from "@/components/reactbits/Threads";
import { InteractiveDotGrid } from "@/components/reactbits/InteractiveDotGrid";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { Badge } from "@/components/ui/badge";
import { APK_URL, APK_VERSION } from "@/lib/content";

const META = [
  { Icon: Smartphone, label: "Untuk Android · 10+" },
  { Icon: WifiOff, label: "Tanpa izin internet" },
  { Icon: ShieldCheck, label: "Tanpa login" },
  { Icon: Code2, label: "Open source" },
];

const THREAD_COLORS = ["#2b4fb5", "#4a6ee0", "#7042b7", "#c5543f", "#087661"];

export function AndroidHero() {
  const sectionRef = React.useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const phoneY = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const phoneRotate = useTransform(scrollYProgress, [0, 1], [0, 4]);
  const bY = useTransform(scrollYProgress, [0, 1], [0, 54]);
  const chipsY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section ref={sectionRef} id="beranda" className="ahero">
      <div className="ahero-bg" aria-hidden="true">
        <div className="ahero-glow ahero-glow--ocean" />
        <div className="ahero-glow ahero-glow--coral" />
        <InteractiveDotGrid className="ahero-dots" />
        <div className="ahero-threads">
          <Threads
            opacity={0.42}
            lines={64}
            spread={0.72}
            colors={THREAD_COLORS}
          />
        </div>
        <div className="ahero-vignette" />
      </div>

      <div className="ahero-inner container-x">
        <div className="ahero-copy">
          <Badge
            className="ahero-badge"
            variant="default"
            style={{ "--d": "0.05s" } as React.CSSProperties}
          >
            <span className="ahero-live" aria-hidden="true" />
            Aplikasi keuangan pribadi untuk Android
          </Badge>

          <h1
            className="ahero-title display-1"
            aria-label="Uang rapi. Panda untuk Android."
          >
            <span className="ahero-line">
              <span
                className="ahero-line-inner"
                style={{ "--d": "0.12s" } as React.CSSProperties}
              >
                Uang rapi.
              </span>
            </span>
            <span className="ahero-line">
              <span
                className="ahero-line-inner"
                style={{ "--d": "0.2s" } as React.CSSProperties}
              >
                Panda untuk
              </span>
            </span>
            <span className="ahero-line ahero-line--accent">
              <span className="ahero-line-mask">
                <span
                  className="ahero-line-inner"
                  style={{ "--d": "0.28s" } as React.CSSProperties}
                >
                  <em className="serif-it ahero-accent">Android.</em>
                </span>
              </span>
              <svg
                className="ahero-scribble"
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
            className="ahero-lead lead"
            style={{ "--d": "0.42s" } as React.CSSProperties}
          >
            Saldo semua akun, pengeluaran, langganan, budget, dan goal tabungan
            dalam satu aplikasi Android. Lokal di Room, tanpa izin internet,
            tanpa login.
          </p>

          <div
            className="ahero-cta"
            style={{ "--d": "0.52s" } as React.CSSProperties}
          >
            <a
              href={APK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="ahero-apk glare"
            >
              <span className="glare-sheen" aria-hidden="true" />
              <span className="ahero-apk-icon">
                <Download aria-hidden="true" />
              </span>
              <span className="ahero-apk-label">Unduh APK</span>
              <span className="ahero-apk-tag">
                v{APK_VERSION} · Google Drive
              </span>
            </a>
            <a href="#panda-tap" className="ahero-demo">
              <span className="ahero-demo-icon">
                <ArrowDown aria-hidden="true" />
              </span>
              Coba demo
            </a>
          </div>

          <ul
            className="ahero-meta"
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

        <div className="ahero-visual">
          <div className="ahero-orbit" aria-hidden="true">
            <span className="ahero-orbit-dot">
              <i />
            </span>
          </div>

          <motion.div
            className="ahero-phone-b"
            style={reduce ? undefined : { y: bY }}
            aria-hidden="true"
          >
            <div className="ahero-phone-enter ahero-phone-enter--b">
              <div className="ahero-phone-b-tilt">
                <AndroidPhone label="Contoh layar Budget Orbital di Panda Android">
                  <BudgetScreen />
                </AndroidPhone>
              </div>
            </div>
          </motion.div>

          <TiltedCard className="ahero-phone-tilt" max={5}>
            <div className="ahero-phone-enter">
              <motion.div
                className="ahero-phone-parallax"
                style={
                  reduce ? undefined : { y: phoneY, rotateZ: phoneRotate }
                }
              >
                <div className="ahero-phone-float">
                  <AndroidPhone
                    className="ahero-phone-a"
                    label="Simulasi Beranda Panda Android dengan data contoh. Pilih kartu akun atau ketuk ikon mata untuk menyembunyikan saldo."
                  >
                    <HomeScreen interactive />
                  </AndroidPhone>
                </div>
              </motion.div>
            </div>
          </TiltedCard>

          <motion.div
            className="ahero-chips"
            style={reduce ? undefined : { y: chipsY }}
          >
            <div
              className="ahero-chip ahero-chip--qs"
              style={{ "--cd": "0.9s" } as React.CSSProperties}
            >
              <div className="ahero-chip-float">
                <div className="ahero-chip-card">
                  <span className="ahero-chip-icon ahero-chip-icon--qs">
                    <Hand aria-hidden="true" />
                  </span>
                  <span className="ahero-chip-text">
                    <span className="ahero-chip-label">Pengaturan Cepat</span>
                    <strong>Panda Tap</strong>
                    <small>Satu gambar dibaca</small>
                  </span>
                </div>
              </div>
            </div>

            <div
              className="ahero-chip ahero-chip--privacy"
              style={{ "--cd": "1.05s" } as React.CSSProperties}
            >
              <div className="ahero-chip-float ahero-chip-float--slow">
                <div className="ahero-chip-card">
                  <span className="ahero-chip-icon ahero-chip-icon--privacy">
                    <WifiOff aria-hidden="true" />
                  </span>
                  <span className="ahero-chip-text">
                    <span className="ahero-chip-label">Manifest</span>
                    <strong>Tanpa izin internet</strong>
                    <small>Data di Room perangkat</small>
                  </span>
                </div>
              </div>
            </div>

            <div
              className="ahero-chip ahero-chip--budget"
              style={{ "--cd": "1.2s" } as React.CSSProperties}
            >
              <div className="ahero-chip-float">
                <div className="ahero-chip-card">
                  <span className="ahero-chip-ring">
                    <Ring percent={62} size={64} stroke={7} />
                    <b>62%</b>
                  </span>
                  <span className="ahero-chip-text">
                    <span className="ahero-chip-label">Budget Orbital</span>
                    <strong>Rp95.000 sisa</strong>
                    <small>Kategori Makanan</small>
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="ahero-foot container-x">
        <a href="#tentang" className="ahero-scroll">
          <span className="ahero-scroll-line">
            <i aria-hidden="true" />
          </span>
          <span>Gulir untuk kenalan</span>
        </a>
        <span className="ahero-foot-note">
          Kotlin · Jetpack Compose · Room
        </span>
      </div>

      <span className="ahero-side-note" aria-hidden="true">
        Local-first · Android · 10+
      </span>
    </section>
  );
}

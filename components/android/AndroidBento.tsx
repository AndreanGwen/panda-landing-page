"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Bluetooth,
  Check,
  Filter,
  Flashlight,
  Hand,
  History,
  House,
  Inbox,
  Layers,
  Plus,
  Repeat,
  Save,
  ScanLine,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Target,
  Wifi,
  WifiOff,
  MousePointerClick,
} from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ANDROID_PERMISSIONS } from "@/lib/content";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  01 · Quick Settings — static panel illustration                    */
/* ------------------------------------------------------------------ */

function QuickSettingsVisual() {
  return (
    <div className="aqs">
      <div className="aqs-top">
        <span>Pengaturan Cepat</span>
        <span className="aqs-edit">Edit</span>
      </div>
      <div className="aqs-grid">
        <span className="aqs-tile is-on">
          <i>
            <ScanLine aria-hidden="true" />
          </i>
          <b>Panda Tap</b>
          <small>Siap</small>
        </span>
        <span className="aqs-tile">
          <i>
            <Wifi aria-hidden="true" />
          </i>
          <b>Internet</b>
        </span>
        <span className="aqs-tile">
          <i>
            <Bluetooth aria-hidden="true" />
          </i>
          <b>Bluetooth</b>
        </span>
        <span className="aqs-tile">
          <i>
            <Flashlight aria-hidden="true" />
          </i>
          <b>Lampu</b>
        </span>
      </div>
      <div className="aqs-flow">
        <span>
          <b>1</b> Tambahkan ke panel
          <small>Edit → tambahkan Panda Tap</small>
        </span>
        <span>
          <b>2</b> Ketuk saat bukti tampil
          <small>Atau Bagikan → Panda</small>
        </span>
      </div>
      <p className="aqs-note">Ilustrasi panel Pengaturan Cepat Android</p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  02 · Without INTERNET permission — ledger                          */
/* ------------------------------------------------------------------ */

function PermissionsVisual() {
  return (
    <div className="aperm">
      <div className="aperm-list">
        {ANDROID_PERMISSIONS.map((item) => (
          <div className="aperm-row" key={item.name}>
            <span className="aperm-check">
              <Check aria-hidden="true" />
            </span>
            <span className="aperm-main">
              <code>{item.name}</code>
              <small>{item.note}</small>
            </span>
            <span className="aperm-state">{item.state}</span>
          </div>
        ))}
      </div>
      <div className="aperm-foot">
        <ShieldCheck aria-hidden="true" />
        <span>
          OCR ML Kit Latin dibundel di APK
          <small>Tanpa mengunduh model, tanpa mengirim gambar.</small>
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  03 · Glass navigation — interactive version switcher               */
/* ------------------------------------------------------------------ */

const GLASS_MODES = [
  {
    id: "13",
    label: "13+",
    note: "Android 13 ke atas: shader refraksi tepi pada navbar.",
  },
  {
    id: "12",
    label: "12",
    note: "Android 12: blur lembut di belakang kapsul.",
  },
  {
    id: "legacy",
    label: "10–11",
    note: "Android 10–11: lapisan transparan tanpa blur.",
  },
  {
    id: "solid",
    label: "Solid",
    note: "Kurangi transparansi: permukaan solid, selalu tersedia.",
  },
] as const;

type GlassMode = (typeof GLASS_MODES)[number]["id"];

const GLASS_TABS = [
  { key: "home", label: "Beranda", Icon: House },
  { key: "history", label: "Riwayat", Icon: History },
  { key: "plus", label: "", Icon: Plus },
  { key: "subs", label: "Langganan", Icon: Repeat },
  { key: "goal", label: "Goal", Icon: Target },
] as const;

function GlassVisual() {
  const [mode, setMode] = React.useState<GlassMode>("13");
  const active = GLASS_MODES.find((item) => item.id === mode) ?? GLASS_MODES[0];

  return (
    <div className="aglass">
      <div className="aglass-stage" aria-hidden="true">
        <span className="aglass-blob aglass-blob--a" />
        <span className="aglass-blob aglass-blob--b" />
        <span className="aglass-blob aglass-blob--c" />
        <div className={cn("aglass-nav", `is-${mode}`)}>
          {GLASS_TABS.map(({ key, label, Icon }) => (
            <span
              key={key}
              className={cn(
                key === "plus" && "aglass-plus",
                key === "home" && "is-active"
              )}
            >
              <Icon aria-hidden="true" />
              {label && <small>{label}</small>}
            </span>
          ))}
        </div>
      </div>

      <div
        className="aglass-tabs"
        role="group"
        aria-label="Simulasikan navigasi kaca per versi Android"
      >
        {GLASS_MODES.map((item) => (
          <button
            key={item.id}
            type="button"
            className={cn("aglass-tab", mode === item.id && "is-on")}
            aria-pressed={mode === item.id}
            onClick={() => setMode(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>
      <p className="aglass-note" aria-live="polite">
        <span className="aglass-note-dot" aria-hidden="true" />
        {active.note}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  04 · Quick Menu Prisma — interactive fan                           */
/* ------------------------------------------------------------------ */

const PRISMA_CARDS = [
  {
    name: "Inbox",
    Icon: Inbox,
    tx: "-168px",
    ty: "16px",
    rot: "-15deg",
    bg: "linear-gradient(150deg, #118491, #00313d)",
  },
  {
    name: "Catat",
    Icon: Plus,
    tx: "-56px",
    ty: "2px",
    rot: "-5deg",
    bg: "linear-gradient(150deg, #3268ee, #0e1364)",
  },
  {
    name: "Kategori",
    Icon: Filter,
    tx: "56px",
    ty: "2px",
    rot: "5deg",
    bg: "linear-gradient(150deg, #9031ce, #4f085e)",
  },
  {
    name: "Backup",
    Icon: Save,
    tx: "168px",
    ty: "16px",
    rot: "15deg",
    bg: "linear-gradient(150deg, #ec5136, #7d153a)",
  },
] as const;

function PrismaVisual() {
  const [open, setOpen] = React.useState(true);

  return (
    <div className={cn("aprisma", open && "is-open")}>
      <div className="aprisma-head">
        <span className="aprisma-title">Quick Menu</span>
        <button
          type="button"
          className="aprisma-toggle"
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Tutup kipas" : "Buka kipas"}
        </button>
      </div>

      <div className="aprisma-fan" aria-hidden="true">
        {PRISMA_CARDS.map((card, i) => (
          <span
            key={card.name}
            className="aprisma-card"
            style={
              {
                "--tx": card.tx,
                "--ty": card.ty,
                "--rot": card.rot,
                "--i": i,
                background: card.bg,
              } as React.CSSProperties
            }
          >
            <span className="aprisma-card-icon">
              <card.Icon />
            </span>
            <b>{card.name}</b>
          </span>
        ))}
      </div>

      <div className="aprisma-foot">
        <Sparkles aria-hidden="true" />
        <span>
          Kilau tiap 6 detik · paralaks kemiringan · font &gt;130% beralih ke
          daftar tombol
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

export function AndroidBento() {
  return (
    <section id="fitur" className="section abento">
      <div className="abento-bg" aria-hidden="true" />
      <div className="container-x">
        <div className="abento-head">
          <div className="abento-heading">
            <span className="label-mono" data-reveal="down">
              02 — Fitur
            </span>
            <h2 className="h-section abento-title" data-reveal="up">
              Khas Android.
              <br />
              <em className="serif-it">Tanpa kompromi.</em>
            </h2>
          </div>
          <div
            className="abento-intro"
            data-reveal="up"
            style={{ "--rd": "120ms" } as React.CSSProperties}
          >
            <p className="lead">
              Semua fitur inti Panda hadir di Android, ditambah hal-hal yang
              hanya bisa dilakukan sistem Android: Pengaturan Cepat, Quick Menu
              Prisma, dan navigasi kaca yang mengikuti versi Android-mu.
            </p>
            <span className="abento-hint">
              <MousePointerClick aria-hidden="true" /> Interaktif — silakan
              diklik
            </span>
          </div>
        </div>

        <div className="abento-grid">
          <div
            className="abento-cell abento-cell--qs"
            data-reveal="up"
            style={{ "--rd": "0ms" } as React.CSSProperties}
          >
            <SpotlightCard color="#3554b7" intensity={0.08} className="abento-tile abento-tile--qs">
              <div className="abento-tile-head">
                <span className="abento-icon">
                  <Hand aria-hidden="true" />
                </span>
                <span className="abento-tag">Panda Tap 2.0</span>
                <span className="abento-index">01</span>
              </div>
              <h3 className="abento-tile-title">
                Satu ketukan dari{" "}
                <em className="serif-it tone-blue">Pengaturan Cepat.</em>
              </h3>
              <p className="abento-tile-copy">
                Tambahkan Panda Tap ke panel Pengaturan Cepat, atau bagikan
                screenshot bukti ke Panda lewat menu Bagikan. MediaProjection
                membaca satu gambar lalu langsung berhenti—tidak ada rekaman
                video atau mikrofon.
              </p>
              <div className="abento-visual">
                <QuickSettingsVisual />
              </div>
            </SpotlightCard>
          </div>

          <div
            className="abento-cell abento-cell--perm"
            data-reveal="up"
            style={{ "--rd": "80ms" } as React.CSSProperties}
          >
            <SpotlightCard color="#087661" intensity={0.08} className="abento-tile abento-tile--perm">
              <div className="abento-tile-head">
                <span className="abento-icon">
                  <WifiOff aria-hidden="true" />
                </span>
                <span className="abento-tag">Privasi</span>
                <span className="abento-index">02</span>
              </div>
              <h3 className="abento-tile-title">
                Tanpa izin <em className="serif-it tone-mint">internet.</em>
              </h3>
              <p className="abento-tile-copy">
                Manifest Android menghapus izin INTERNET dan
                ACCESS_NETWORK_STATE. ML Kit Latin sudah dibundel di APK, jadi
                OCR berjalan penuh di perangkat.
              </p>
              <div className="abento-visual">
                <PermissionsVisual />
              </div>
            </SpotlightCard>
          </div>

          <div
            className="abento-cell abento-cell--glass"
            data-reveal="up"
            style={{ "--rd": "120ms" } as React.CSSProperties}
          >
            <SpotlightCard color="#7042b7" intensity={0.08} className="abento-tile abento-tile--glass">
              <div className="abento-tile-head">
                <span className="abento-icon">
                  <Layers aria-hidden="true" />
                </span>
                <span className="abento-tag">Navigasi Kaca</span>
                <span className="abento-index">03</span>
              </div>
              <h3 className="abento-tile-title">
                Kaca yang <em className="serif-it tone-violet">tahu diri.</em>
              </h3>
              <p className="abento-tile-copy">
                Android 13 ke atas memakai shader refraksi tepi pada navbar.
                Android 12 blur, Android 10–11 lapisan transparan—dan Kurangi
                transparansi selalu bisa menjadi permukaan solid.
              </p>
              <div className="abento-visual">
                <GlassVisual />
              </div>
            </SpotlightCard>
          </div>

          <div
            className="abento-cell abento-cell--prisma"
            data-reveal="up"
            style={{ "--rd": "160ms" } as React.CSSProperties}
          >
            <SpotlightCard color="#ab432d" intensity={0.08} className="abento-tile abento-tile--prisma">
              <div className="abento-tile-head">
                <span className="abento-icon">
                  <SlidersHorizontal aria-hidden="true" />
                </span>
                <span className="abento-tag">Quick Menu</span>
                <span className="abento-index">04</span>
              </div>
              <h3 className="abento-tile-title">
                Empat pintasan,{" "}
                <em className="serif-it tone-coral">membuka seperti kipas.</em>
              </h3>
              <p className="abento-tile-copy">
                Quick Menu Prisma menyimpan empat pintasan pilihanmu—Inbox,
                Catat, Kategori, Backup, atau pintasan lain. Kartu mengembang
                saat pertama terlihat, berkilau tiap enam detik, dan miring
                mengikuti gerakan perangkat.
              </p>
              <div className="abento-visual">
                <PrismaVisual />
              </div>
            </SpotlightCard>
          </div>
        </div>

        <div
          className="abento-foot"
          data-reveal="up"
          style={{ "--rd": "100ms" } as React.CSSProperties}
        >
          <SpotlightCard color="#087661" intensity={0.08} className="abento-budget">
            <Link className="abento-budget-link" href="/budget/">
              <span className="abento-budget-orbit" aria-hidden="true">
                <svg viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="26" stroke="rgba(8,118,97,.18)" strokeWidth="5" />
                  <circle cx="32" cy="32" r="26" stroke="#087661" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="35" transform="rotate(-90 32 32)" />
                  <circle cx="32" cy="32" r="18" stroke="rgba(112,66,183,.18)" strokeWidth="5" />
                  <circle cx="32" cy="32" r="18" stroke="#7042b7" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="55" transform="rotate(-90 32 32)" />
                  <circle cx="32" cy="32" r="10" stroke="rgba(171,67,45,.18)" strokeWidth="5" />
                  <circle cx="32" cy="32" r="10" stroke="#ab432d" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="30" transform="rotate(-90 32 32)" />
                </svg>
              </span>
              <span className="abento-budget-copy">
                <span className="abento-budget-tag">
                  Fitur terkait · Budget Orbital
                </span>
                <strong>Budget yang sama, cincin orbital di Android.</strong>
                <small>
                  Pilih kategori lewat cincin atau daftar, atur batas mulai
                  bulan pilihan tanpa mengubah saldo. Coba simulasi di halaman
                  Budget.
                </small>
              </span>
              <span className="abento-budget-go">
                Buka halaman Budget <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

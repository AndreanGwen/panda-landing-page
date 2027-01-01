"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Inbox,
  LoaderCircle,
  RotateCcw,
  ScanLine,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
} from "lucide-react";
import { AndroidPhone } from "./AndroidPhone";
import {
  InboxScreen,
  formatIDR,
  type InboxMode,
} from "@/components/phone/screens";
import { cn } from "@/lib/utils";

type Phase = "idle" | "scanning" | "draft" | "done" | "cancelled";

const STEPS = [
  {
    label: "Tampilkan bukti pembayaran",
    note: "BCA mobile, BRImo, atau myBCA.",
  },
  {
    label: "Pengaturan Cepat atau Bagikan → Panda",
    note: "Ketuk tombol Panda Tap, atau bagikan screenshot bukti ke Panda.",
  },
  {
    label: "Periksa draft, lalu catat",
    note: "Saldo baru berubah setelah kamu menekan Catat transaksi.",
  },
];

const SCAN_MS = 1150;

export function AndroidTap() {
  const [phase, setPhase] = React.useState<Phase>("idle");
  const [ripple, setRipple] = React.useState(0);
  const timerRef = React.useRef<number | null>(null);
  const lastClick = React.useRef(0);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const triggerTap = React.useCallback(() => {
    setRipple((r) => r + 1);
    setPhase((current) => {
      if (current !== "idle") return current;
      if (timerRef.current) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(() => setPhase("draft"), SCAN_MS);
      return "scanning";
    });
  }, []);

  const onPhoneClick = () => {
    const now = performance.now();
    if (now - lastClick.current < 420) {
      triggerTap();
      lastClick.current = 0;
    } else {
      lastClick.current = now;
    }
  };

  const confirm = () => setPhase("done");
  const cancel = () => setPhase("cancelled");
  const reset = () => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setPhase("idle");
  };

  const step =
    phase === "idle" ? 0 : phase === "scanning" || phase === "draft" ? 1 : 2;
  const mode: InboxMode =
    phase === "idle"
      ? "receipt"
      : phase === "scanning"
        ? "scanning"
        : phase === "draft"
          ? "draft"
          : phase === "done"
            ? "done"
            : "cancelled";

  const balance = phase === "done" ? 465000 : 500000;

  return (
    <section id="panda-tap" className="section atap">
      <div className="atap-bg" aria-hidden="true" />

      <div className="container-x atap-grid">
        <div className="atap-copy">
          <span className="label-mono" data-reveal="down">
            03 — Panda Tap 2.0
          </span>
          <h2 className="h-section atap-title" data-reveal="up">
            Satu tangkapan.
            <br />
            <em className="serif-it tone-coral">Satu catatan.</em>
          </h2>
          <p
            className="lead atap-lead"
            data-reveal="up"
            style={{ "--rd": "100ms" } as React.CSSProperties}
          >
            Tampilkan bukti pembayaran, lalu ketuk Panda Tap di panel
            Pengaturan Cepat—atau ambil screenshot dan pilih Bagikan → Panda.
            Panda membaca satu gambar lewat MediaProjection, langsung
            menghentikan proyeksi, dan memproses OCR di perangkat.
          </p>

          <ol
            className="atap-steps"
            data-reveal="up"
            style={{ "--rd": "170ms" } as React.CSSProperties}
          >
            {STEPS.map((item, i) => {
              const state = step > i ? "done" : step === i ? "active" : "todo";
              return (
                <li
                  key={item.label}
                  className={cn("atap-step", `is-${state}`)}
                  aria-current={state === "active" ? "step" : undefined}
                >
                  <span className="atap-step-dot">
                    {state === "done" ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <span>0{i + 1}</span>
                    )}
                  </span>
                  <span className="atap-step-text">
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </li>
              );
            })}
          </ol>

          <ul
            className="atap-facts"
            data-reveal="up"
            style={{ "--rd": "230ms" } as React.CSSProperties}
          >
            <li>
              <ScanLine aria-hidden="true" /> BCA mobile · BRImo · myBCA
            </li>
            <li>
              <ShieldCheck aria-hidden="true" /> ML Kit Latin · di perangkat
            </li>
            <li>
              <Smartphone aria-hidden="true" /> MediaProjection · satu gambar
            </li>
          </ul>
        </div>

        <div className="atap-stage" data-reveal="scale">
          <div className="atap-stage-grid" aria-hidden="true" />
          <div className="atap-stage-head">
            <span className="atap-live">
              <i aria-hidden="true" /> Demo interaktif
            </span>
            <span className="atap-entry-chip" aria-hidden="true">
              <SlidersHorizontal /> Pengaturan Cepat · <Share2 /> Bagikan
            </span>
            <span className="label-mono no-rule atap-stage-data">
              Data contoh
            </span>
          </div>

          <div className="atap-stage-body">
            <div className="atap-phone-wrap">
              <div
                className="atap-phone"
                data-phase={phase}
                onClick={onPhoneClick}
                onDoubleClick={triggerTap}
              >
                <AndroidPhone
                  label="Demo Panda Tap Android: bukti pembayaran, draft Inbox, dan hasil pencatatan"
                  className="atap-phone-device"
                >
                  <InboxScreen
                    mode={mode}
                    platform="android"
                    interactive={phase === "draft"}
                    onConfirm={confirm}
                    onCancel={cancel}
                    onReset={reset}
                  />
                </AndroidPhone>
                {ripple > 0 && (
                  <motion.span
                    key={ripple}
                    className="atap-ripple"
                    aria-hidden="true"
                    initial={
                      reduce ? { opacity: 0 } : { opacity: 0.9, scale: 0.92 }
                    }
                    animate={{ opacity: 0, scale: 1.16 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </div>
              <span className="atap-phone-hint" aria-hidden="true">
                Klik dua kali pada layar ponsel
              </span>
            </div>

            <aside className="atap-side" aria-label="Ringkasan saldo demo">
              <div className="atap-balance">
                <span className="atap-chip-label">Saldo BCA · data contoh</span>
                <div className="atap-balance-num" aria-live="polite">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.strong
                      key={balance}
                      initial={{ y: 16, opacity: 0, filter: "blur(5px)" }}
                      animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
                      exit={{ y: -16, opacity: 0, filter: "blur(5px)" }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                    >
                      {formatIDR(balance)}
                    </motion.strong>
                  </AnimatePresence>
                </div>
                <span
                  className={cn(
                    "atap-delta",
                    phase === "done" && "is-on",
                    phase === "cancelled" && "is-muted"
                  )}
                >
                  {phase === "done"
                    ? "-Rp35.000 dicatat sebagai pengeluaran"
                    : phase === "cancelled"
                      ? "Draft dibatalkan · saldo tetap"
                      : phase === "draft"
                        ? "Menunggu konfirmasimu"
                        : "Belum ada perubahan"}
                </span>
              </div>

              <div className="atap-side-card">
                <span className="atap-side-icon atap-side-icon--mint">
                  <Inbox aria-hidden="true" />
                </span>
                <div>
                  <b>
                    {phase === "draft"
                      ? "1 draft menunggu"
                      : phase === "scanning"
                        ? "Membaca bukti…"
                        : phase === "done"
                          ? "Draft selesai"
                          : phase === "cancelled"
                            ? "Dipindahkan ke Selesai"
                            : "Inbox kosong"}
                  </b>
                  <small>Beranda → Inbox</small>
                </div>
              </div>

              <div className="atap-side-card">
                <span className="atap-side-icon atap-side-icon--coral">
                  <ScanLine aria-hidden="true" />
                </span>
                <div>
                  <b>Satu gambar, lalu berhenti</b>
                  <small>
                    Proyeksi dihentikan segera setelah tangkapan layar dibaca.
                  </small>
                </div>
              </div>

              <div className="atap-privacy">
                <ShieldCheck aria-hidden="true" />
                <span>
                  <b>Diproses di perangkat</b>
                  <small>ML Kit Latin · tanpa unggahan gambar, tanpa server.</small>
                </span>
              </div>

              <p className="atap-side-note">
                Tidak ada OCR di web ini—alur di atas adalah simulasi
                berdasarkan perilaku Panda Tap 2.0 di aplikasi Android.
              </p>
            </aside>
          </div>

          <div className="atap-controls">
            {phase === "idle" && (
              <div className="atap-controls-row">
                <button
                  type="button"
                  className="atap-trigger"
                  onClick={triggerTap}
                >
                  <span className="atap-trigger-icon">
                    <SlidersHorizontal aria-hidden="true" />
                  </span>
                  <span className="atap-trigger-text">
                    <b>Ketuk Panda Tap</b>
                    <small>Pengaturan Cepat</small>
                  </span>
                </button>
                <button
                  type="button"
                  className="atap-trigger atap-trigger--ghost"
                  onClick={triggerTap}
                >
                  <span className="atap-trigger-icon">
                    <Share2 aria-hidden="true" />
                  </span>
                  <span className="atap-trigger-text">
                    <b>Bagikan → Panda</b>
                    <small>Dari screenshot</small>
                  </span>
                </button>
              </div>
            )}
            {phase === "scanning" && (
              <div className="atap-scanning" role="status">
                <LoaderCircle className="atap-spin" aria-hidden="true" />
                Membaca bukti di perangkat…
              </div>
            )}
            {phase === "draft" && (
              <div className="atap-controls-note">
                Periksa draft di layar ponsel, lalu pilih{" "}
                <b>Catat transaksi</b> atau <b>Batal</b>.
              </div>
            )}
            {(phase === "done" || phase === "cancelled") && (
              <button
                type="button"
                className="atap-trigger atap-trigger--ghost"
                onClick={reset}
              >
                <span className="atap-trigger-icon">
                  <RotateCcw aria-hidden="true" />
                </span>
                <span className="atap-trigger-text">
                  <b>Ulangi demo</b>
                  <small>Kembali ke bukti pembayaran</small>
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

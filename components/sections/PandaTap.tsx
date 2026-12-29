"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Hand,
  Inbox,
  LoaderCircle,
  RotateCcw,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { Phone } from "@/components/phone/Phone";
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
    label: "Ketuk dua kali belakang iPhone",
    note: "Pintasan menangkap layar dan memanggil Panda Tap.",
  },
  {
    label: "Periksa draft, lalu catat",
    note: "Saldo baru berubah setelah kamu menekan Catat transaksi.",
  },
];

const SCAN_MS = 1150;

export function PandaTap() {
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

  const step = phase === "idle" ? 0 : phase === "scanning" || phase === "draft" ? 1 : 2;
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
    <section id="panda-tap" className="section tap">
      <div className="tap-bg" aria-hidden="true">
        <div className="tap-glow" />
        <div className="tap-dots" />
      </div>

      <div className="container-x tap-grid">
        <div className="tap-copy">
          <span className="label-mono" data-reveal="down">
            03 — Panda Tap
          </span>
          <h2 className="h-section tap-title" data-reveal="up">
            Dua ketukan.
            <br />
            <em className="serif-it tone-coral">Satu catatan.</em>
          </h2>
          <p
            className="lead tap-lead"
            data-reveal="up"
            style={{ "--rd": "100ms" } as React.CSSProperties}
          >
            Tampilkan bukti pembayaran, lalu ketuk dua kali bagian belakang
            iPhone. Panda membaca rinciannya di perangkat—tanpa menyimpan
            gambar, tanpa mengirim apa pun ke cloud.
          </p>

          <ol className="tap-steps" data-reveal="up" style={{ "--rd": "170ms" } as React.CSSProperties}>
            {STEPS.map((item, i) => {
              const state = step > i ? "done" : step === i ? "active" : "todo";
              return (
                <li
                  key={item.label}
                  className={cn("tap-step", `is-${state}`)}
                  aria-current={state === "active" ? "step" : undefined}
                >
                  <span className="tap-step-dot">
                    {state === "done" ? (
                      <Check aria-hidden="true" />
                    ) : (
                      <span>0{i + 1}</span>
                    )}
                  </span>
                  <span className="tap-step-text">
                    <b>{item.label}</b>
                    <small>{item.note}</small>
                  </span>
                </li>
              );
            })}
          </ol>

          <ul className="tap-facts" data-reveal="up" style={{ "--rd": "230ms" } as React.CSSProperties}>
            <li>
              <ScanLine aria-hidden="true" /> BCA mobile · BRImo · myBCA
            </li>
            <li>
              <ShieldCheck aria-hidden="true" /> Vision · diproses di perangkat
            </li>
          </ul>
        </div>

        <div className="tap-stage" data-reveal="scale">
          <div className="tap-stage-grid" aria-hidden="true" />
          <div className="tap-stage-head">
            <span className="tap-live">
              <i aria-hidden="true" /> Demo interaktif
            </span>
            <span className="tap-backtap-chip" aria-hidden="true">
              <Hand /> Back Tap · 2×
            </span>
            <span className="label-mono no-rule tap-stage-data">Data contoh</span>
          </div>

          <div className="tap-stage-body">
            <div className="tap-phone-wrap">
              <div
                className="tap-phone"
                data-phase={phase}
                onClick={onPhoneClick}
                onDoubleClick={triggerTap}
              >
                <Phone
                  label="Demo Panda Tap: bukti pembayaran, draft Inbox, dan hasil pencatatan"
                  className="tap-phone-device"
                >
                  <InboxScreen
                    mode={mode}
                    interactive={phase === "draft"}
                    onConfirm={confirm}
                    onCancel={cancel}
                    onReset={reset}
                  />
                </Phone>
                {ripple > 0 && (
                  <motion.span
                    key={ripple}
                    className="tap-ripple"
                    aria-hidden="true"
                    initial={reduce ? { opacity: 0 } : { opacity: 0.85, scale: 0.92 }}
                    animate={{ opacity: 0, scale: 1.16 }}
                    transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                  />
                )}
              </div>
              <span className="tap-phone-hint" aria-hidden="true">
                Klik dua kali pada iPhone
              </span>
            </div>

            <aside className="tap-side" aria-label="Ringkasan saldo demo">
              <div className="tap-balance">
                <span className="chip-label">Saldo BCA · data contoh</span>
                <div className="tap-balance-num" aria-live="polite">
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
                    "tap-delta",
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

              <div className="tap-inbox">
                <span className="tap-inbox-icon">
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

              <div className="tap-privacy">
                <ShieldCheck aria-hidden="true" />
                <span>
                  <b>Diproses di perangkat</b>
                  <small>Tanpa unggahan gambar, tanpa server.</small>
                </span>
              </div>

              <p className="tap-side-note">
                Tidak ada OCR di web ini—alur di atas adalah simulasi berdasarkan
                perilaku Panda Tap 2.0 di aplikasi.
              </p>
            </aside>
          </div>

          <div className="tap-controls">
            {phase === "idle" && (
              <button type="button" className="tap-trigger" onClick={triggerTap}>
                <span className="tap-trigger-icon">
                  <Hand aria-hidden="true" />
                </span>
                <span className="tap-trigger-label">Ketuk dua kali</span>
                <span className="tap-trigger-hint">atau klik ganda iPhone</span>
              </button>
            )}
            {phase === "scanning" && (
              <div className="tap-scanning" role="status">
                <LoaderCircle className="tap-spin" aria-hidden="true" />
                Membaca bukti di perangkat…
              </div>
            )}
            {phase === "draft" && (
              <div className="tap-controls-note">
                Periksa draft di layar iPhone, lalu pilih{" "}
                <b>Catat transaksi</b> atau <b>Batal</b>.
              </div>
            )}
            {(phase === "done" || phase === "cancelled") && (
              <button
                type="button"
                className="tap-trigger tap-trigger--ghost"
                onClick={reset}
              >
                <span className="tap-trigger-icon">
                  <RotateCcw aria-hidden="true" />
                </span>
                <span className="tap-trigger-label">Ulangi demo</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

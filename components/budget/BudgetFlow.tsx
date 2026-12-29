"use client";

import * as React from "react";
import {
  Banknote,
  Inbox,
  Info,
  Landmark,
  Repeat,
  Smartphone,
  Wallet,
} from "lucide-react";
import { TiltedCard } from "@/components/reactbits/TiltedCard";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";
import { formatIDR } from "@/components/phone/screens";
import { FlipValue } from "./FlipValue";
import { BUDGET_MIXER_LIMIT, BUDGET_SOURCES } from "./content";
import { cn } from "@/lib/utils";

const SOURCE_ICONS = {
  bank: Landmark,
  digital: Smartphone,
  cash: Banknote,
} as const;

const POINTS = [
  {
    Icon: Wallet,
    title: "Dari semua akun",
    copy: "Bank, dompet digital, dan tunai dihitung bersama.",
  },
  {
    Icon: Repeat,
    title: "Termasuk langganan",
    copy: "Pembayaran langganan ikut masuk ke kategori Langganan.",
  },
  {
    Icon: Inbox,
    title: "Draft menunggu konfirmasi",
    copy: "Draft Panda Tap baru dihitung setelah kamu setujui di Inbox.",
  },
];

/**
 * "Satu batas, semua akun" — a small interactive mixer that shows how
 * spending from several accounts rolls up into one category limit.
 */
export function BudgetFlow() {
  const [enabled, setEnabled] = React.useState<boolean[]>(
    BUDGET_SOURCES.map((source) => source.defaultOn)
  );

  const total = BUDGET_SOURCES.reduce(
    (sum, source, i) => sum + (enabled[i] ? source.amount : 0),
    0
  );
  const remaining = Math.max(0, BUDGET_MIXER_LIMIT - total);
  const percent = Math.min(100, Math.round((total / BUDGET_MIXER_LIMIT) * 100));
  const activeCount = enabled.filter(Boolean).length;

  const toggle = (index: number) => {
    setEnabled((prev) => prev.map((v, i) => (i === index ? !v : v)));
  };

  return (
    <section id="cara-kerja" className="section bud-flow">
      <div className="bud-flow-bg" aria-hidden="true" />
      <div className="container-x bud-flow-grid">
        <div className="bud-flow-copy">
          <span className="label-mono" data-reveal="down">
            02 — Cara kerja
          </span>
          <h2 className="h-section bud-flow-title" data-reveal="up">
            Satu batas,
            <br />
            <em className="serif-it tone-mint">semua akun.</em>
          </h2>

          <ScrollReveal
            className="bud-statement"
            end="bottom 68%"
            segments={[
              {
                text: "Kamu tetap mencatat seperti biasa—dari bank, dompet digital, atau uang tunai. Panda menjumlahkan pengeluaran dengan kategori yang sama, lalu membandingkannya dengan ",
              },
              { text: "satu batas bulanan.", className: "about-hl" },
            ]}
          />

          <ul className="bud-flow-points">
            {POINTS.map(({ Icon, title, copy }, i) => (
              <li
                key={title}
                data-reveal="up"
                style={{ "--rd": `${i * 80}ms` } as React.CSSProperties}
              >
                <span className="bud-flow-icon">
                  <Icon aria-hidden="true" />
                </span>
                <div>
                  <b>{title}</b>
                  <small>{copy}</small>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div
          className="bud-flow-card-wrap"
          data-reveal="up"
          style={{ "--rd": "120ms" } as React.CSSProperties}
        >
          <TiltedCard className="bud-flow-tilt" max={4}>
            <SpotlightCard color="#69e8c7" className="bud-mix">
              <div className="mix-head">
                <div>
                  <span className="chip-label">Kategori Makan · simulasi</span>
                  <strong className="mix-total">
                    <FlipValue value={formatIDR(total)} />
                  </strong>
                  <small>dari {formatIDR(BUDGET_MIXER_LIMIT)}</small>
                </div>
                <div className="mix-left">
                  <span>Sisa anggaran</span>
                  <b>
                    <FlipValue value={formatIDR(remaining)} />
                  </b>
                </div>
              </div>

              <div
                className="mix-bar"
                role="img"
                aria-label={`${formatIDR(total)} terpakai dari ${formatIDR(BUDGET_MIXER_LIMIT)}, sisa ${formatIDR(remaining)}`}
              >
                {BUDGET_SOURCES.map((source, i) => (
                  <span
                    key={source.id}
                    className="mix-seg"
                    style={{
                      width: enabled[i]
                        ? `${(source.amount / BUDGET_MIXER_LIMIT) * 100}%`
                        : "0%",
                      background: source.color,
                    }}
                  />
                ))}
              </div>
              <div className="mix-scale" aria-hidden="true">
                <span>Rp0</span>
                <span>
                  {percent}% terpakai · batas {formatIDR(BUDGET_MIXER_LIMIT)}
                </span>
              </div>

              <div className="mix-sources">
                {BUDGET_SOURCES.map((source, i) => {
                  const Icon = SOURCE_ICONS[source.icon];
                  return (
                    <button
                      key={source.id}
                      type="button"
                      role="switch"
                      aria-checked={enabled[i]}
                      className={cn(
                        "mix-source",
                        enabled[i] && "is-on"
                      )}
                      style={{ "--c": source.color } as React.CSSProperties}
                      onClick={() => toggle(i)}
                    >
                      <span className="mix-source-icon">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="mix-source-main">
                        <b>{source.name}</b>
                        <small>
                          {source.kind} · {source.note}
                        </small>
                      </span>
                      <span className="mix-source-amount">
                        {formatIDR(source.amount)}
                      </span>
                      <span className="mix-switch" aria-hidden="true">
                        <i />
                      </span>
                    </button>
                  );
                })}
              </div>

              <p className="mix-note">
                <Info aria-hidden="true" />
                <span>
                  Ketuk akun untuk memasukkan atau mengeluarkan pengeluarannya
                  dari batas Makan.{" "}
                  <span className="mix-count" aria-live="polite">
                    {activeCount} akun aktif.
                  </span>
                </span>
              </p>
            </SpotlightCard>
          </TiltedCard>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import * as React from "react";
import {
  ArrowUpRight,
  Check,
  Coffee,
  Eye,
  EyeOff,
  MousePointerClick,
  ReceiptText,
  Repeat,
  RotateCcw,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Target,
  TrainFront,
  TrendingUp,
  Wallet,
} from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { AnimatedList } from "@/components/reactbits/AnimatedList";
import { formatIDR, Ring, ThreadPattern } from "@/components/phone/screens";
import {
  ACCOUNTS,
  GOAL,
  SAMPLE_SUBSCRIPTIONS,
  SAMPLE_TRANSACTIONS,
  SPEND_BARS,
} from "@/lib/content";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  01 · Akun — interactive card stack                                 */
/* ------------------------------------------------------------------ */

function AccountsVisual() {
  const [front, setFront] = React.useState(0);
  const [hidden, setHidden] = React.useState(false);

  return (
    <div className="fv-accounts">
      <div className="fv-acc-summary">
        <span className="fv-acc-label">
          Total saldo
          <button
            type="button"
            className="fv-eye"
            onClick={() => setHidden((v) => !v)}
            aria-label={hidden ? "Tampilkan saldo" : "Sembunyikan saldo"}
            aria-pressed={hidden}
          >
            {hidden ? <EyeOff aria-hidden="true" /> : <Eye aria-hidden="true" />}
          </button>
        </span>
        <strong className="fv-acc-total">
          {hidden ? "••••••" : "Rp12.450.000"}
        </strong>
        <span className="fv-acc-sub">
          <i aria-hidden="true" />
          {hidden ? "Saldo disembunyikan" : "3 akun · bank, digital, tunai"}
        </span>
        <span className="fv-acc-hint">Ketuk kartu untuk berpindah akun</span>
      </div>

      <div className="fv-acc-stack">
        {ACCOUNTS.map((account, i) => {
          const layer = (i + 2 - front + 3) % 3;
          return (
            <button
              key={account.name}
              type="button"
              className={cn(
                "fv-acc",
                `fv-acc--${account.tint}`,
                `fv-acc--l${layer}`
              )}
              onClick={() => setFront(i)}
              aria-pressed={layer === 2}
            >
              <span className="sr-only">Pilih akun </span>
              <span className="fv-acc-top">
                <i>{account.abbr}</i>
                <b>{account.name}</b>
                <span>{account.kind}</span>
              </span>
              <span className="fv-acc-bottom">
                <strong>{hidden ? "••••••" : account.display}</strong>
                <ArrowUpRight aria-hidden="true" />
              </span>
              <ThreadPattern />
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  02 · Riwayat — spend bars + staggered list                         */
/* ------------------------------------------------------------------ */

const TX_ICONS = {
  coffee: Coffee,
  flazz: TrainFront,
  data: Smartphone,
  bag: ShoppingBag,
  music: Repeat,
} as const;

function HistoryVisual() {
  const max = Math.max(...SPEND_BARS.map((b) => b.value));
  return (
    <div className="fv-history">
      <div className="fv-spend">
        <div className="fv-spend-head">
          <div>
            <span className="chip-label">Pengeluaran Desember</span>
            <strong>Rp1.850.000</strong>
          </div>
          <span className="fv-spend-badge">
            <TrendingUp aria-hidden="true" /> 6 bulan
          </span>
        </div>
        <div className="fv-bars" aria-hidden="true">
          {SPEND_BARS.map((bar, i) => (
            <div className="fv-bar" key={bar.month}>
              <span className="fv-bar-track">
                <i
                  style={
                    {
                      height: `${Math.round((bar.value / max) * 100)}%`,
                      "--i": i,
                    } as React.CSSProperties
                  }
                />
              </span>
              <small className={i === SPEND_BARS.length - 1 ? "is-on" : undefined}>
                {bar.month}
              </small>
            </div>
          ))}
        </div>
      </div>

      <AnimatedList className="fv-tx-list" step={90} baseDelay={180}>
        {SAMPLE_TRANSACTIONS.slice(0, 3).map((tx) => {
          const Icon = TX_ICONS[tx.icon];
          return (
            <div className="fv-tx" key={tx.title}>
              <span className="fv-tx-icon">
                <Icon aria-hidden="true" />
              </span>
              <span className="fv-tx-main">
                <b>{tx.title}</b>
                <small>
                  {tx.category} · {tx.when}
                </small>
              </span>
              <strong>-{formatIDR(tx.amount)}</strong>
            </div>
          );
        })}
      </AnimatedList>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  03 · Langganan — pay & watch it record                             */
/* ------------------------------------------------------------------ */

function SubsVisual() {
  const initial = React.useMemo(
    () => SAMPLE_SUBSCRIPTIONS.map((s) => s.paid),
    []
  );
  const [paid, setPaid] = React.useState<boolean[]>(initial);
  const paidCount = paid.filter(Boolean).length;
  const total = SAMPLE_SUBSCRIPTIONS.length;
  const allPaid = paidCount === total;

  return (
    <div className="fv-subs">
      <div className="fv-subs-head">
        <div>
          <span className="chip-label">Total aktif · per bulan</span>
          <strong>Rp280.000</strong>
        </div>
        <span className="fv-subs-count">
          <b>{paidCount}</b> dari {total} lunas
        </span>
      </div>

      <div
        className="fv-subs-progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={paidCount}
        aria-label="Langganan yang sudah lunas bulan ini"
      >
        <i style={{ width: `${(paidCount / total) * 100}%` }} />
      </div>

      <ul className="fv-subs-list">
        {SAMPLE_SUBSCRIPTIONS.map((sub, i) => (
          <li key={sub.name} className={cn("fv-sub", paid[i] && "is-paid")}>
            <span className={cn("fv-sub-icon", `fv-tone-${sub.tone}`)}>
              {sub.name[0]}
            </span>
            <span className="fv-sub-main">
              <b>{sub.name}</b>
              <small>{sub.price} / bulan</small>
            </span>
            {paid[i] ? (
              <span className="fv-sub-done">
                <Check aria-hidden="true" /> Lunas
              </span>
            ) : (
              <button
                type="button"
                className="fv-sub-pay"
                onClick={() =>
                  setPaid((prev) => prev.map((v, idx) => (idx === i ? true : v)))
                }
              >
                Bayar <ArrowUpRight aria-hidden="true" />
              </button>
            )}
          </li>
        ))}
      </ul>

      <div className="fv-subs-foot" aria-live="polite">
        <span>
          {allPaid ? (
            <>
              <Sparkles aria-hidden="true" /> Semua lunas—pengeluaran tercatat di
              akun pilihanmu.
            </>
          ) : (
            <>
              Tekan <b>Bayar</b> untuk mencatat pengeluaran bulan ini.
            </>
          )}
        </span>
        {allPaid && (
          <button
            type="button"
            className="fv-reset"
            onClick={() => setPaid(initial)}
            aria-label="Atur ulang demo langganan"
          >
            <RotateCcw aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  04 · Goal — allocate with a slider                                 */
/* ------------------------------------------------------------------ */

function GoalVisual() {
  const [extra, setExtra] = React.useState(0);
  const allocated = GOAL.allocated + extra;
  const percent = Math.min(100, Math.round((allocated / GOAL.target) * 100));
  const free = GOAL.free - extra;
  const reached = allocated >= GOAL.target;

  return (
    <div className={cn("fv-goal", reached && "is-reached")}>
      <div className="fv-goal-left">
        <div className="fv-goal-ring">
          <Ring percent={percent} size={140} stroke={10} />
          <span>
            <b>{percent}%</b>
            <small>{reached ? "Tercapai!" : "menuju target"}</small>
          </span>
        </div>
        <div className="fv-goal-meta">
          <span className="chip-label">Liburan ke Bali</span>
          <strong>{formatIDR(allocated)}</strong>
          <small>dari {formatIDR(GOAL.target)}</small>
        </div>
      </div>

      <div className="fv-goal-right">
        <div className="fv-goal-tiles">
          <div>
            <span>Dialokasikan</span>
            <b>{formatIDR(allocated)}</b>
          </div>
          <div>
            <span>Saldo bebas</span>
            <b>{formatIDR(free)}</b>
          </div>
        </div>

        <label className="fv-goal-slider">
          <span className="fv-goal-slider-head">
            <span>Tambah alokasi</span>
            <b>+{formatIDR(extra)}</b>
          </span>
          <input
            type="range"
            min={0}
            max={GOAL.extraMax}
            step={50000}
            value={extra}
            onChange={(event) => setExtra(Number(event.target.value))}
            suppressHydrationWarning
            aria-label="Tambah alokasi goal dalam rupiah"
            aria-valuetext={`${formatIDR(extra)} dari maksimal ${formatIDR(GOAL.extraMax)}`}
            style={
              { "--p": `${(extra / GOAL.extraMax) * 100}%` } as React.CSSProperties
            }
          />
          <span className="fv-goal-scale" aria-hidden="true">
            <span>Rp0</span>
            <span>{formatIDR(GOAL.extraMax)}</span>
          </span>
        </label>

        <p className="fv-goal-note" aria-live="polite">
          {reached ? (
            <>
              <Sparkles aria-hidden="true" />
              <span>
                Target tercapai! Dana tetap di akunmu sampai kamu menyelesaikan
                goal.
              </span>
            </>
          ) : (
            <span>
              Uangnya tetap di akun—hanya <b>saldo bebas</b> yang berkurang.
            </span>
          )}
        </p>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Section                                                            */
/* ------------------------------------------------------------------ */

const TILES = [
  {
    key: "accounts",
    index: "01",
    tag: "Akun",
    Icon: Wallet,
    color: "#7f99ff",
    title: (
      <>
        Satu angka untuk <em className="serif-it tone-blue">semua akun.</em>
      </>
    ),
    copy: "Bank, dompet digital, dan uang tunai dalam satu tumpukan kartu. Ketuk untuk berpindah akun; tutup saldo dengan ikon mata saat ada yang mengintip.",
  },
  {
    key: "history",
    index: "02",
    tag: "Riwayat",
    Icon: ReceiptText,
    color: "#ff987c",
    title: (
      <>
        Tahu ke mana <em className="serif-it tone-coral">uangmu pergi.</em>
      </>
    ),
    copy: "Pengeluaran dikelompokkan per bulan dan hari, lengkap dengan total, filter, dan kategori. Penyesuaian saldo ditandai terpisah agar hitungan tetap jujur.",
  },
  {
    key: "subs",
    index: "03",
    tag: "Langganan",
    Icon: Repeat,
    color: "#69e8c7",
    title: (
      <>
        Ingat <em className="serif-it tone-mint">komitmen bulanan.</em>
      </>
    ),
    copy: "Semua langganan aktif dan status bayarnya dalam satu daftar. Tekan Bayar, dan pengeluarannya otomatis tercatat di akun pilihanmu.",
  },
  {
    key: "goal",
    index: "04",
    tag: "Goal",
    Icon: Target,
    color: "#b9a4ff",
    title: (
      <>
        Sisihkan tanpa <em className="serif-it tone-violet">memindahkan uang.</em>
      </>
    ),
    copy: "Alokasikan sebagian saldo untuk tujuanmu. Uangnya tetap di akun, saldo bebas menunjukkan sisanya, dan Panda merayakan saat target tercapai.",
  },
] as const;

export function FeatureBento() {
  return (
    <section id="fitur" className="section bento">
      <div className="bento-bg" aria-hidden="true" />
      <div className="container-x">
        <div className="bento-head">
          <div className="bento-heading">
            <span className="label-mono" data-reveal="down">
              02 — Fitur
            </span>
            <h2 className="h-section bento-title" data-reveal="up">
              Satu aplikasi.
              <br />
              <em className="serif-it tone-mint">Kendali penuh.</em>
            </h2>
          </div>
          <div
            className="bento-intro"
            data-reveal="up"
            style={{ "--rd": "120ms" } as React.CSSProperties}
          >
            <p className="lead">
              Semua yang kamu butuhkan untuk memegang kendali atas uangmu—tanpa
              fitur yang tidak perlu. Coba langsung: kartu di bawah ini hidup.
            </p>
            <span className="bento-hint">
              <MousePointerClick aria-hidden="true" /> Interaktif — silakan
              diklik
            </span>
          </div>
        </div>

        <div className="bento-grid">
          {TILES.map((tile, i) => (
            <div
              key={tile.key}
              className={cn("bento-cell", `bento-cell--${tile.key}`)}
              data-reveal="up"
              style={{ "--rd": `${i * 80}ms` } as React.CSSProperties}
            >
              <SpotlightCard color={tile.color} className="bento-tile">
                <div className="bento-tile-head">
                  <span className="bento-icon">
                    <tile.Icon aria-hidden="true" />
                  </span>
                  <span className="bento-tag">{tile.tag}</span>
                  <span className="bento-index">{tile.index}</span>
                </div>
                <h3 className="bento-tile-title">{tile.title}</h3>
                <p className="bento-tile-copy">{tile.copy}</p>
                <div className="bento-visual">
                  {tile.key === "accounts" && <AccountsVisual />}
                  {tile.key === "history" && <HistoryVisual />}
                  {tile.key === "subs" && <SubsVisual />}
                  {tile.key === "goal" && <GoalVisual />}
                </div>
              </SpotlightCard>
            </div>
          ))}
        </div>
        <div
          className="budget-cta-wrap"
          data-reveal="up"
          style={{ "--rd": "120ms" } as React.CSSProperties}
        >
          <SpotlightCard color="#69e8c7" intensity={0.14} className="budget-cta">
            <Link className="budget-link" href="/budget">
              <span className="budget-orbit" aria-hidden="true">
                <svg viewBox="0 0 64 64" fill="none">
                  <circle cx="32" cy="32" r="26" stroke="rgba(105,232,199,.18)" strokeWidth="5" />
                  <circle cx="32" cy="32" r="26" stroke="#69e8c7" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="35" transform="rotate(-90 32 32)" />
                  <circle cx="32" cy="32" r="18" stroke="rgba(185,164,255,.18)" strokeWidth="5" />
                  <circle cx="32" cy="32" r="18" stroke="#b9a4ff" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="55" transform="rotate(-90 32 32)" />
                  <circle cx="32" cy="32" r="10" stroke="rgba(127,153,255,.2)" strokeWidth="5" />
                  <circle cx="32" cy="32" r="10" stroke="#7f99ff" strokeWidth="5" strokeLinecap="round" pathLength="100" strokeDasharray="100" strokeDashoffset="30" transform="rotate(-90 32 32)" />
                </svg>
              </span>
              <span className="budget-link-copy">
                <span className="budget-link-tag">
                  Halaman baru · Budget per kategori
                </span>
                <strong>Berapa lagi yang bisa kamu pakai?</strong>
                <small>
                  Atur batas bulanan tiap kategori dan lihat sisanya dari semua
                  akun—coba simulasi Budget Orbital.
                </small>
              </span>
              <span className="budget-link-go">
                Coba simulasi <ArrowUpRight aria-hidden="true" />
              </span>
            </Link>
          </SpotlightCard>
        </div>
      </div>
    </section>
  );
}

"use client";

import * as React from "react";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Eye,
  EyeOff,
  Goal as GoalIcon,
  Hand,
  History,
  House,
  Inbox,
  Pencil,
  Plus,
  Repeat,
  RotateCcw,
  Settings,
  ShoppingBag,
  SlidersHorizontal,
  Smartphone,
  Target,
  TrainFront,
  Utensils,
  Wallet,
  Wifi,
  X,
} from "lucide-react";
import { ACCOUNTS, SAMPLE_SUBSCRIPTIONS, SAMPLE_TRANSACTIONS } from "@/lib/content";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ */
/*  Shared bits                                                        */
/* ------------------------------------------------------------------ */

export function formatIDR(value: number) {
  return "Rp" + new Intl.NumberFormat("id-ID").format(value);
}

export function ThreadPattern({ className }: { className?: string }) {
  return (
    <svg
      className={cn("s-threads", className)}
      viewBox="0 0 160 90"
      fill="none"
      aria-hidden="true"
    >
      {Array.from({ length: 34 }, (_, n) => (
        <path
          key={n}
          d={`M164 ${n * 2.74} C${100 + n} ${75 - n * 3} ${-40 + n} ${-20 + n * 4} 110 ${90 + n}`}
          stroke="currentColor"
          strokeWidth="0.72"
        />
      ))}
    </svg>
  );
}

export function StatusBar() {
  return (
    <div className="s-status" aria-hidden="true">
      <span className="s-time">9:41</span>
      <span className="s-status-icons">
        <svg className="s-signal" viewBox="0 0 18 12">
          <rect x="0" y="8" width="3" height="4" rx="0.9" />
          <rect x="5" y="5.6" width="3" height="6.4" rx="0.9" />
          <rect x="10" y="3" width="3" height="9" rx="0.9" />
          <rect x="15" y="0" width="3" height="12" rx="0.9" />
        </svg>
        <Wifi className="s-wifi" />
        <span className="s-battery">
          <i />
        </span>
      </span>
    </div>
  );
}

const TABS = [
  { key: "beranda", label: "Beranda", Icon: House },
  { key: "riwayat", label: "Riwayat", Icon: History },
  { key: "plus", label: "", Icon: Plus },
  { key: "langganan", label: "Langganan", Icon: Repeat },
  { key: "goal", label: "Goal", Icon: Target },
] as const;

export function TabBar({ active }: { active: string }) {
  return (
    <div className="s-tabbar" aria-hidden="true">
      {TABS.map(({ key, label, Icon }) => (
        <span
          key={key}
          className={cn(
            key === "plus" && "s-tab-plus",
            key !== "plus" && key === active && "s-tab-active"
          )}
        >
          <Icon />
          {label}
        </span>
      ))}
    </div>
  );
}

function ChartSvg() {
  const raw = React.useId();
  const id = `mint-${raw.replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <svg viewBox="0 0 290 74" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#3ad7b0" stopOpacity="0.42" />
          <stop offset="1" stopColor="#65dfcf" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="s-chart-grid">
        <path d="M0 12H290M0 37H290M0 62H290" strokeDasharray="3 5" />
      </g>
      <path
        className="s-chart-area"
        d="M0 61L15 55 24 57 40 42 51 43 65 34 81 41 93 36 109 48 126 42 141 44 161 25 173 28 184 21 201 31 218 25 230 32 242 28 260 15 271 17 285 9V74H0Z"
        fill={`url(#${id})`}
      />
      <path
        className="s-chart-line"
        d="M0 61L15 55 24 57 40 42 51 43 65 34 81 41 93 36 109 48 126 42 141 44 161 25 173 28 184 21 201 31 218 25 230 32 242 28 260 15 271 17 285 9"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle className="s-chart-dot" cx="285" cy="9" r="3.6" />
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  01 · Beranda (light + dark)                                        */
/* ------------------------------------------------------------------ */

type HomeScreenProps = {
  theme?: "light" | "dark";
  interactive?: boolean;
};

export function HomeScreen({
  theme = "light",
  interactive = false,
}: HomeScreenProps) {
  const [hidden, setHidden] = React.useState(false);
  const [front, setFront] = React.useState(0);
  const money = (value: string) => (hidden ? "••••••" : value);

  return (
    <div className={cn("s-home", theme === "dark" && "s-home--dark")}>
      <div className="s-home-top">
        <StatusBar />
        <div className="s-appbar">
          <b>Panda</b>
          <span>29 Desember 2026</span>
          <span className="s-appbar-btn s-appbar-inbox">
            <Inbox />
            <i />
          </span>
          <span className="s-appbar-btn">
            <Settings />
          </span>
        </div>

        <button
          type="button"
          className="s-total-label"
          tabIndex={interactive ? 0 : -1}
          onClick={interactive ? () => setHidden((v) => !v) : undefined}
          aria-label={
            hidden
              ? "Tampilkan saldo — Saldo disembunyikan"
              : "Sembunyikan saldo — Total saldo"
          }
        >
          {hidden ? "Saldo disembunyikan" : "Total saldo"}
          {hidden ? <EyeOff /> : <Eye />}
        </button>
        <strong className="s-total-amount">{money("Rp12.450.000")}</strong>
        <div className="s-free">
          Saldo bebas <b>{money("Rp9.950.000")}</b>
        </div>

        <div className="s-wallet-head">
          <b>Akun saya</b>
          <span>
            Lihat semua <ChevronRight />
          </span>
        </div>
        <div className="s-stack">
          {ACCOUNTS.map((account, i) => {
            const layer = (i + 2 - front + 3) % 3;
            return (
              <button
                key={account.name}
                type="button"
                tabIndex={interactive ? 0 : -1}
                aria-pressed={layer === 2}
                className={cn(
                  "s-bank",
                  `s-bank--${account.tint}`,
                  `s-bank--layer${layer}`
                )}
                onClick={interactive ? () => setFront((prev) => (prev === i ? prev : i)) : undefined}
              >
                <span className="sr-only">Pilih akun </span>
                <i>{account.abbr}</i>
                <b>{account.name}</b>
                <strong>{money(account.display)}</strong>
                {layer === 2 && (
                  <>
                    <ThreadPattern />
                    <ArrowUpRight />
                    <small>{account.kind}</small>
                  </>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="s-actions" aria-hidden="true">
        <span>
          <ArrowDownLeft className="s-ic-mint" />
          Tambah
        </span>
        <span>
          <ArrowUpRight className="s-ic-coral" />
          Kurangi
        </span>
        <span>
          <SlidersHorizontal className="s-ic-violet" />
          Sesuaikan
        </span>
      </div>

      <div className="s-stats" aria-hidden="true">
        <div className="s-stat-1">
          <span>Bulan ini</span>
          <b>{money("Rp1.850.000")}</b>
        </div>
        <div className="s-stat-2">
          <span>Rata-rata / bln</span>
          <b>{money("Rp2.120.000")}</b>
        </div>
        <div className="s-stat-3">
          <span>Langganan</span>
          <b>{money("Rp129.000")}</b>
        </div>
      </div>

      <div className="s-trend-head" aria-hidden="true">
        Tren saldo
        <small>
          1 bulan <ArrowUpRight />
        </small>
      </div>
      <div className="s-chart" aria-hidden="true">
        {hidden ? (
          <span className="s-chart-hidden">
            <EyeOff /> Grafik saldo disembunyikan
          </span>
        ) : (
          <ChartSvg />
        )}
      </div>

      <TabBar active="beranda" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  02 · Riwayat                                                       */
/* ------------------------------------------------------------------ */

const TX_ICONS = {
  coffee: Coffee,
  flazz: TrainFront,
  data: Smartphone,
  bag: ShoppingBag,
  music: Repeat,
} as const;

export function HistoryScreen() {
  const today = SAMPLE_TRANSACTIONS.slice(0, 2);
  const earlier = SAMPLE_TRANSACTIONS.slice(2, 4);

  const Row = ({ tx }: { tx: (typeof SAMPLE_TRANSACTIONS)[number] }) => {
    const Icon = TX_ICONS[tx.icon];
    return (
      <div className="s-tx">
        <span className="s-tx-icon">
          <Icon />
        </span>
        <span className="s-tx-main">
          <b>{tx.title}</b>
          <small>
            {tx.category} · BCA
          </small>
        </span>
        <strong>-{formatIDR(tx.amount)}</strong>
      </div>
    );
  };

  return (
    <div className="s-page s-page--history">
      <StatusBar />
      <div className="s-page-head">
        <h4>Riwayat</h4>
        <span className="s-head-btn">
          <SlidersHorizontal />
        </span>
      </div>

      <div className="s-month-card">
        <ThreadPattern />
        <span>Pengeluaran Desember</span>
        <strong>Rp1.850.000</strong>
        <div className="s-month-meta">
          <span>24 transaksi</span>
          <span>6 kategori</span>
        </div>
      </div>

      <div className="s-chips" aria-hidden="true">
        <span className="is-on">Semua</span>
        <span>BCA</span>
        <span>Cash</span>
        <span>Langganan</span>
      </div>

      <div className="s-day-label">Hari ini</div>
      {today.map((tx) => (
        <Row key={tx.title} tx={tx} />
      ))}

      <div className="s-day-label">Kemarin</div>
      {earlier.map((tx) => (
        <Row key={tx.title} tx={tx} />
      ))}
      <div className="s-tx s-tx--adj">
        <span className="s-tx-icon s-tx-icon--adj">
          <SlidersHorizontal />
        </span>
        <span className="s-tx-main">
          <b>Penyesuaian saldo</b>
          <small>BCA · bukan pengeluaran</small>
        </span>
        <strong className="s-adj-amount">+Rp200.000</strong>
      </div>

      <TabBar active="riwayat" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  03 · Langganan                                                     */
/* ------------------------------------------------------------------ */

const SUB_GLYPH = {
  Spotify: "S",
  "iCloud+": "iC",
  Netflix: "N",
} as const;

export function SubscriptionsScreen() {
  return (
    <div className="s-page s-page--subs">
      <StatusBar />
      <div className="s-page-head">
        <h4>Langganan</h4>
        <span className="s-head-btn">
          <Plus />
        </span>
      </div>

      <div className="s-sub-card">
        <ThreadPattern />
        <span>Total aktif · per bulan</span>
        <strong>Rp280.000</strong>
        <div className="s-progress">
          <i style={{ width: "66%" }} />
        </div>
        <small>2 dari 3 lunas bulan ini</small>
      </div>

      <div className="s-sub-list">
        {SAMPLE_SUBSCRIPTIONS.map((sub) => (
          <div className="s-sub" key={sub.name}>
            <span className={cn("s-sub-icon", `s-tone-${sub.tone}`)}>
              {SUB_GLYPH[sub.name as keyof typeof SUB_GLYPH] ?? sub.name[0]}
            </span>
            <span className="s-sub-main">
              <b>{sub.name}</b>
              <small>{sub.price} / bulan</small>
            </span>
            {sub.paid ? (
              <span className="s-pay s-pay--done">
                <Check /> Lunas
              </span>
            ) : (
              <span className="s-pay s-pay--due">Bayar</span>
            )}
          </div>
        ))}
      </div>

      <p className="s-page-note">
        <Repeat /> Pembayaran tercatat sebagai pengeluaran di akun pilihanmu.
      </p>

      <div className="s-upnext">
        <CalendarDays />
        <span>
          <b>Berikutnya:</b> iCloud+ · Rp39.000
        </span>
      </div>

      <div className="s-mini">
        <span className="s-mini-head">Riwayat bulan ini</span>
        <div className="s-mini-row">
          <i className="s-mini-dot s-mini-dot--mint" />
          <span>Spotify · 3 Des</span>
          <b>Rp55.000</b>
        </div>
        <div className="s-mini-row">
          <i className="s-mini-dot s-mini-dot--coral" />
          <span>Netflix · 1 Des</span>
          <b>Rp186.000</b>
        </div>
      </div>

      <TabBar active="langganan" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  04 · Goal                                                          */
/* ------------------------------------------------------------------ */

function Ring({
  percent,
  size = 100,
  stroke = 9,
  className,
}: {
  percent: number;
  size?: number;
  stroke?: number;
  className?: string;
}) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  return (
    <svg
      className={cn("rb-ring", className)}
      viewBox={`0 0 ${size} ${size}`}
      fill="none"
      aria-hidden="true"
    >
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="currentColor"
        strokeOpacity="0.16"
        strokeWidth={stroke}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="currentColor"
        strokeWidth={stroke}
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={c * (1 - Math.min(1, Math.max(0, percent / 100)))}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
    </svg>
  );
}

export { Ring };

export function GoalScreen() {
  return (
    <div className="s-page s-page--goal">
      <StatusBar />
      <div className="s-page-head">
        <h4>Goal</h4>
        <span className="s-head-btn">
          <Plus />
        </span>
      </div>

      <div className="s-goal-card">
        <ThreadPattern />
        <div className="s-goal-ring">
          <Ring percent={64} size={120} stroke={10} />
          <span>
            64<small>%</small>
          </span>
        </div>
        <div className="s-goal-info">
          <span className="s-goal-tag">Goal aktif</span>
          <b>Liburan ke Bali</b>
          <small>Rp8.000.000 dari Rp12.500.000</small>
        </div>
      </div>

      <div className="s-goal-tiles">
        <div>
          <span>Saldo bebas</span>
          <b>Rp9.950.000</b>
        </div>
        <div>
          <span>Dialokasikan</span>
          <b>Rp8.000.000</b>
        </div>
      </div>

      <div className="s-goal-row">
        <span className="s-goal-row-icon">
          <GoalIcon />
        </span>
        <span className="s-tx-main">
          <b>Tambah dana</b>
          <small>Dari BCA · 12 Des</small>
        </span>
        <strong className="s-goal-plus">+Rp8.000.000</strong>
      </div>
      <div className="s-goal-row">
        <span className="s-goal-row-icon s-goal-row-icon--alt">
          <Target />
        </span>
        <span className="s-tx-main">
          <b>Dana darurat</b>
          <small>40% dari Rp5.000.000</small>
        </span>
        <strong className="s-goal-pct">40%</strong>
      </div>

      <p className="s-page-note">
        <Check /> Uang tetap di akunmu—hanya saldo bebas yang berkurang.
      </p>

      <div className="s-goal-actions">
        <span className="s-btn s-btn--violet">
          <Plus /> Tambah dana
        </span>
        <span className="s-btn s-btn--ghost">Riwayat</span>
      </div>

      <div className="s-mini">
        <span className="s-mini-head">Goal selesai</span>
        <div className="s-mini-row">
          <i className="s-mini-dot s-mini-dot--gold" />
          <span>Dana darurat</span>
          <b>Tercapai · 14 Nov</b>
        </div>
      </div>

      <TabBar active="goal" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  05 · Budget (orbital) — matches design/Panda-Budget-Light.png      */
/* ------------------------------------------------------------------ */

function BudgetOrbitalSvg() {
  const ticks = Array.from({ length: 60 }, (_, i) => {
    const angle = (i / 60) * Math.PI * 2;
    const r1 = 96;
    const r2 = i % 5 === 0 ? 90.5 : 93;
    return {
      x1: (100 + Math.cos(angle) * r1).toFixed(2),
      y1: (100 + Math.sin(angle) * r1).toFixed(2),
      x2: (100 + Math.cos(angle) * r2).toFixed(2),
      y2: (100 + Math.sin(angle) * r2).toFixed(2),
    };
  });
  const raw = React.useId();
  const id = raw.replace(/[^a-zA-Z0-9]/g, "");
  return (
    <svg viewBox="0 0 200 200" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id={`bo-mint-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#9ff0dd" />
          <stop offset="0.55" stopColor="#2bd2b0" />
          <stop offset="1" stopColor="#0b9c82" />
        </linearGradient>
        <linearGradient id={`bo-violet-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e6dcff" />
          <stop offset="0.55" stopColor="#b195f5" />
          <stop offset="1" stopColor="#7042b7" />
        </linearGradient>
        <linearGradient id={`bo-coral-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#ffd7da" />
          <stop offset="0.55" stopColor="#ff97a3" />
          <stop offset="1" stopColor="#f26b7a" />
        </linearGradient>
      </defs>
      <g stroke="rgba(17,26,53,0.2)" strokeWidth="0.5" strokeLinecap="round">
        {ticks.map((t, i) => (
          <line key={i} x1={t.x1} y1={t.y1} x2={t.x2} y2={t.y2} />
        ))}
      </g>
      <g transform="rotate(-90 100 100)">
        <circle cx="100" cy="100" r="78" stroke="rgba(20,190,160,0.18)" strokeWidth="7.5" />
        <circle
          cx="100"
          cy="100"
          r="78"
          stroke={`url(#bo-mint-${id})`}
          strokeWidth="7.5"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="38"
        />
        <circle cx="100" cy="100" r="64" stroke="rgba(112,66,183,0.14)" strokeWidth="7" />
        <circle
          cx="100"
          cy="100"
          r="64"
          stroke={`url(#bo-violet-${id})`}
          strokeWidth="7"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="55"
        />
        <circle cx="100" cy="100" r="50" stroke="rgba(242,107,122,0.16)" strokeWidth="6.5" />
        <circle
          cx="100"
          cy="100"
          r="50"
          stroke={`url(#bo-coral-${id})`}
          strokeWidth="6.5"
          strokeLinecap="round"
          pathLength="100"
          strokeDasharray="100"
          strokeDashoffset="0"
        />
      </g>
      <circle cx="52.4" cy="157.6" r="3.4" fill="#ffffff" stroke="#17c3a4" strokeWidth="2" />
      <circle cx="146.8" cy="50.9" r="3" fill="#ffffff" stroke="#8e6ae0" strokeWidth="1.9" />
      <circle cx="100" cy="50" r="2.6" fill="#ffffff" stroke="#f27e8b" strokeWidth="1.8" />
    </svg>
  );
}

type BudgetRow = {
  name: string;
  detail: string;
  pct: string;
  tone: "mint" | "violet" | "coral";
  Icon: typeof Utensils;
  on?: boolean;
  over?: boolean;
};

const BUDGET_ROWS: BudgetRow[] = [
  {
    name: "Makanan",
    detail: "Rp155.000 dari Rp250.000",
    pct: "62%",
    tone: "mint",
    Icon: Utensils,
    on: true,
  },
  {
    name: "Transportasi",
    detail: "Rp90.000 dari Rp200.000",
    pct: "45%",
    tone: "violet",
    Icon: Car,
  },
  {
    name: "Belanja",
    detail: "Lewat Rp18.000",
    pct: "112%",
    tone: "coral",
    Icon: ShoppingBag,
    over: true,
  },
];

export function BudgetScreen() {
  return (
    <div className="s-page s-page--budget">
      <StatusBar />
      <div className="s-bud-head">
        <h4>Budget</h4>
        <span className="s-bud-all">
          <Wallet /> Semua akun
        </span>
        <span className="s-bud-reset">
          <RotateCcw />
        </span>
      </div>

      <div className="s-bud-month">
        <ChevronLeft />
        <b>Desember 2026</b>
        <ChevronRight />
      </div>

      <div className="s-bud-orbit">
        <div className="s-bud-orbit-ring">
          <BudgetOrbitalSvg />
        </div>
        <div className="s-bud-orbit-center">
          <span className="s-bud-orbit-cat">
            <Utensils /> Makanan
          </span>
          <strong>Rp95.000</strong>
          <small>Sisa anggaran</small>
          <b>62% terpakai</b>
        </div>
      </div>

      <div className="s-bud-split">
        <div>
          <span>Terpakai</span>
          <b>Rp155.000</b>
        </div>
        <div>
          <span>Batas bulanan</span>
          <b>Rp250.000</b>
        </div>
      </div>

      <div className="s-bud-cat-head">
        <b>Kategori</b>
        <span>
          <Pencil /> Atur batas
        </span>
      </div>

      <div className="s-bud-cats">
        {BUDGET_ROWS.map((row) => (
          <div
            key={row.name}
            className={cn(
              "s-bud-cat",
              `s-bud-cat--${row.tone}`,
              row.on && "is-on",
              row.over && "is-over"
            )}
          >
            <span className="s-bud-cat-icon">
              <row.Icon />
            </span>
            <span className="s-bud-cat-main">
              <b>{row.name}</b>
              <small>{row.detail}</small>
            </span>
            <strong>{row.pct}</strong>
          </div>
        ))}
      </div>

      <div className="s-bud-actions">
        <span className="s-bud-btn s-bud-btn--dark">
          <Plus /> Catat
        </span>
        <span className="s-bud-btn">
          <Hand /> Panda Tap
        </span>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  06 · Panda Tap / Inbox                                             */
/* ------------------------------------------------------------------ */

export type InboxMode = "receipt" | "scanning" | "draft" | "done" | "cancelled";

type InboxScreenProps = {
  mode?: InboxMode;
  interactive?: boolean;
  platform?: "ios" | "android";
  onConfirm?: () => void;
  onCancel?: () => void;
  onReset?: () => void;
};

export function InboxScreen({
  mode = "draft",
  interactive = false,
  platform = "ios",
  onConfirm,
  onCancel,
  onReset,
}: InboxScreenProps) {
  if (mode === "receipt" || mode === "scanning") {
    return (
      <div className="s-page s-page--receipt">
        <StatusBar />
        <div className="s-receipt-top">
          <span>BCA mobile</span>
          <i>Bukti pembayaran</i>
        </div>
        <div className="s-receipt">
          <span className="s-receipt-check">
            <Check />
          </span>
          <b>Pembayaran Berhasil</b>
          <strong>Rp35.000</strong>
          <small>Kopi Sore · QRIS</small>
          <div className="s-receipt-rows">
            <div>
              <span>Sumber Dana</span>
              <b>BCA</b>
            </div>
            <div>
              <span>Penerima</span>
              <b>Kopi Sore</b>
            </div>
            <div>
              <span>Metode</span>
              <b>QRIS</b>
            </div>
            <div>
              <span>Waktu</span>
              <b>12:30</b>
            </div>
            <div>
              <span>Jenis Transaksi</span>
              <b>QRIS</b>
            </div>
            <div>
              <span>Status</span>
              <b>Berhasil</b>
            </div>
            <div>
              <span>No. Referensi</span>
              <b>202612291230</b>
            </div>
          </div>
        </div>

        <div className="s-receipt-tap">
          <span className="s-receipt-tap-icon">
            <Hand />
          </span>
          <span>
            <b>Pindai dengan Panda Tap</b>
            <small>
              {platform === "android"
                ? "Buka Pengaturan Cepat lalu ketuk Panda Tap—atau Bagikan → Panda."
                : "Ketuk dua kali di belakang iPhone saat bukti ini tampil."}
            </small>
          </span>
        </div>

        <div className="s-receipt-actions" aria-hidden="true">
          <span>Bagikan</span>
          <span>Selesai</span>
        </div>
        <p className="s-receipt-foot">
          Tangkapan layar dibaca di perangkat dan tidak disimpan.
        </p>

        {mode === "scanning" && (
          <div className="s-scan" aria-hidden="true">
            <span className="s-scan-line" />
            <span className="s-scan-label">
              <Smartphone /> Membaca bukti di perangkat…
            </span>
          </div>
        )}
      </div>
    );
  }

  if (mode === "done" || mode === "cancelled") {
    const done = mode === "done";
    return (
      <div className={cn("s-page s-page--result", !done && "s-page--cancelled")}>
        <StatusBar />
        <div className="s-result">
          <span className="s-result-icon">{done ? <Check /> : <X />}</span>
          <span className="s-result-eyebrow">
            {done ? "Inbox · Selesai" : "Inbox · Dibatalkan"}
          </span>
          <h4>{done ? "Sudah dicatat" : "Draft dibatalkan"}</h4>
          <p>
            {done
              ? "Pengeluaran tersimpan di Riwayat dan saldo BCA sudah diperbarui."
              : "Draft dipindahkan ke Selesai. Saldo tidak berubah dan bisa dikembalikan kapan saja."}
          </p>
          <div className="s-result-card">
            <div>
              <span>{done ? "Dicatat" : "Saldo BCA"}</span>
              <b>{done ? "-Rp35.000" : "Rp500.000"}</b>
            </div>
            <div>
              <span>{done ? "Saldo BCA" : "Status"}</span>
              <b>{done ? "Rp465.000" : "Tetap"}</b>
            </div>
          </div>
          {interactive && (
            <button type="button" className="s-btn s-btn--ghost" onClick={onReset}>
              <RotateCcw /> Ulangi demo
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="s-page s-page--inbox">
      <StatusBar />
      <div className="s-page-head s-page-head--inbox">
        <h4>Inbox</h4>
        <span className="s-seg" aria-hidden="true">
          <i className="is-on">Menunggu</i>
          <i>Selesai</i>
        </span>
      </div>

      <div className="s-draft">
        <div className="s-draft-top">
          <span className="s-draft-source">
            <i>BC</i> BCA mobile
          </span>
          <span className="s-draft-new">Draft baru</span>
        </div>
        <span className="s-draft-label">Total transaksi</span>
        <strong className="s-draft-amount">Rp35.000</strong>
        <span className="s-draft-note">Kopi Sore · QRIS</span>

        <div className="s-draft-rows">
          <div>
            <span>Pokok</span>
            <b>Rp32.500</b>
          </div>
          <div>
            <span>Biaya admin</span>
            <b>Rp2.500</b>
          </div>
          <div>
            <span>Penerima</span>
            <b>Kopi Sore</b>
          </div>
          <div>
            <span>Tanggal</span>
            <b>Hari ini · 12:30</b>
          </div>
        </div>

        <div className="s-draft-foot">
          <span className="s-draft-cat">
            Kategori <b>Cash</b>
          </span>
          <span className="s-draft-acc">Akun BCA</span>
        </div>

        <div className="s-draft-actions">
          {interactive ? (
            <>
              <button type="button" className="s-btn s-btn--ghost" onClick={onCancel}>
                Batal
              </button>
              <button type="button" className="s-btn s-btn--primary" onClick={onConfirm}>
                <Check /> Catat transaksi
              </button>
            </>
          ) : (
            <>
              <span className="s-btn s-btn--ghost">Batal</span>
              <span className="s-btn s-btn--primary">
                <Check /> Catat transaksi
              </span>
            </>
          )}
        </div>
      </div>

      <p className="s-page-note">
        <Check /> Draft dibuat di perangkat. Saldo berubah setelah kamu konfirmasi.
      </p>

      <div className="s-guide">
        <span className="s-guide-icon">
          <Hand />
        </span>
        <span>
          <b>Panduan Panda Tap</b>
          <small>
            {platform === "android"
              ? "Atur Panda Tap di Pengaturan → Panda Tap. Setelah itu, ketuk tombolnya di Pengaturan Cepat atau bagikan screenshot bukti ke Panda."
              : "Atur Pintasan sekali di iPhone. Setelah itu, cukup ketuk dua kali di belakang iPhone setiap kali bukti pembayaran tampil."}
          </small>
        </span>
      </div>

      <div className="s-mini s-mini--inbox">
        <span className="s-mini-head">Selesai · baru-baru ini</span>
        <div className="s-mini-row">
          <span className="s-mini-check">
            <Check />
          </span>
          <span>Indomaret · Kemarin</span>
          <b>Rp87.500</b>
        </div>
      </div>
    </div>
  );
}

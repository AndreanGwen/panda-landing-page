"use client";

import * as React from "react";
import { Info, RotateCcw } from "lucide-react";
import { SpotlightCard } from "@/components/reactbits/SpotlightCard";
import { formatIDR } from "@/components/phone/screens";
import { FlipValue } from "./FlipValue";
import {
  BUDGET_CATEGORIES,
  BUDGET_LIMIT_MAX,
  BUDGET_LIMIT_MIN,
  BUDGET_LIMIT_STEP,
  OVER_COLOR,
} from "./content";
import { cn } from "@/lib/utils";

const INITIAL_LIMITS = BUDGET_CATEGORIES.map((category) => category.limit);

type Row = {
  id: string;
  name: string;
  spent: number;
  limit: number;
  baseColor: string;
  color: string;
  percentRaw: number;
  percentBar: number;
  left: number;
  over: boolean;
  status: "aman" | "dekat" | "lebih";
  statusLabel: string;
};

/** Concentric ring radius for each category (outer → inner). */
const ringRadius = (index: number) => 133 - index * 22;

/**
 * Budget Orbital — the interactive heart of /budget.
 * Three concentric category rings, a live readout and a limit slider.
 * Exceeding a limit turns the ring coral and keeps the tone reassuring.
 */
export function BudgetOrbital() {
  const [selected, setSelected] = React.useState(0);
  const [limits, setLimits] = React.useState<number[]>(INITIAL_LIMITS);

  const rows: Row[] = BUDGET_CATEGORIES.map((category, i) => {
    const limit = limits[i];
    const left = limit - category.spent;
    const percentRaw = (category.spent / limit) * 100;
    const over = left < 0;
    const near = !over && percentRaw >= 80;
    return {
      id: category.id,
      name: category.name,
      spent: category.spent,
      limit,
      baseColor: category.color,
      color: over ? OVER_COLOR : category.color,
      percentRaw,
      percentBar: Math.min(100, Math.max(0, percentRaw)),
      left,
      over,
      status: over ? "lebih" : near ? "dekat" : "aman",
      statusLabel: over ? "Melebihi batas" : near ? "Mendekati batas" : "Aman",
    };
  });

  const current = rows[selected];
  const dirty = limits.some((value, i) => value !== INITIAL_LIMITS[i]);
  const sliderProgress =
    ((current.limit - BUDGET_LIMIT_MIN) / (BUDGET_LIMIT_MAX - BUDGET_LIMIT_MIN)) * 100;

  const setLimit = (index: number, value: number) => {
    setLimits((prev) => prev.map((v, i) => (i === index ? value : v)));
  };

  const reset = () => {
    setLimits(INITIAL_LIMITS);
    setSelected(0);
  };

  return (
    <SpotlightCard
      color={current.over ? OVER_COLOR : current.baseColor}
      intensity={0.16}
      className={cn("orb-panel orb-enter", current.over && "is-over")}
      style={{ "--orb-color": current.color } as React.CSSProperties}
    >
      <div className="orb-head">
        <div className="orb-title">
          <span className="orb-live">
            <i aria-hidden="true" /> Budget Orbital
          </span>
          <span className="orb-sub">Data contoh · Desember</span>
        </div>
        <button
          type="button"
          className="orb-reset"
          onClick={reset}
          disabled={!dirty}
          aria-label="Atur ulang batas ke nilai awal"
        >
          <RotateCcw aria-hidden="true" /> Atur ulang
        </button>
      </div>

      <div className="orb-stage">
        <svg viewBox="0 0 320 320" className="orb-svg" aria-hidden="true">
          <g className="orb-ticks">
            {Array.from({ length: 60 }, (_, i) => (
              <line
                key={i}
                x1="160"
                y1={i % 5 === 0 ? 5 : 9}
                x2="160"
                y2="14"
                transform={`rotate(${i * 6} 160 160)`}
              />
            ))}
          </g>
          {rows.map((row, i) => {
            const r = ringRadius(i);
            const c = 2 * Math.PI * r;
            const p = row.percentBar / 100;
            return (
              <g
                key={row.id}
                className={cn("orb-ring", selected === i && "is-active")}
                style={
                  {
                    color: row.color,
                    "--ring-dur": `${0.75 + i * 0.08}s`,
                  } as React.CSSProperties
                }
                transform="rotate(-90 160 160)"
              >
                <circle className="orb-track" cx="160" cy="160" r={r} />
                <circle
                  className="orb-progress"
                  cx="160"
                  cy="160"
                  r={r}
                  strokeDasharray={c}
                  strokeDashoffset={c * (1 - p)}
                />
                {p > 0 && (
                  <circle
                    className="orb-dot"
                    cx={160 + r}
                    cy="160"
                    r={selected === i ? 5.2 : 3.4}
                    transform={`rotate(${p * 360} 160 160)`}
                  />
                )}
              </g>
            );
          })}
        </svg>

        <div className="orb-center" aria-live="polite">
          <span className="orb-cat" style={{ color: current.color }}>
            <i aria-hidden="true" />
            {current.name}
          </span>
          <strong className={cn("orb-amount", current.over && "is-over")}>
            <FlipValue value={formatIDR(Math.abs(current.left))} />
          </strong>
          <span className="orb-status-text">
            {current.over ? "Melebihi batas" : "Sisa anggaran"}
          </span>
          <span className="orb-pct">
            <FlipValue value={`${Math.round(current.percentRaw)}%`} /> terpakai
          </span>
        </div>
      </div>

      <div className="orb-cats" role="group" aria-label="Pilih kategori budget">
        {rows.map((row, i) => (
          <button
            key={row.id}
            type="button"
            className={cn("orb-cat-btn", selected === i && "is-active")}
            style={{ "--c": row.color } as React.CSSProperties}
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
          >
            <i aria-hidden="true" />
            <span className="orb-cat-name">{row.name}</span>
            <small>
              <FlipValue value={`${Math.round(row.percentRaw)}%`} />
            </small>
          </button>
        ))}
      </div>

      <div className="orb-readout">
        <div>
          <span className="chip-label">Terpakai</span>
          <strong>
            <FlipValue value={formatIDR(current.spent)} />
          </strong>
        </div>
        <div className="orb-readout-right">
          <span className="chip-label">Batas bulanan</span>
          <strong style={{ color: current.color }}>
            <FlipValue value={formatIDR(current.limit)} />
          </strong>
        </div>
      </div>

      <label className="orb-slider" htmlFor="orb-limit">
        <span className="orb-slider-head">
          <span>Geser batas kategori</span>
          <b>kelipatan {formatIDR(BUDGET_LIMIT_STEP)}</b>
        </span>
        <input
          id="orb-limit"
          type="range"
          min={BUDGET_LIMIT_MIN}
          max={BUDGET_LIMIT_MAX}
          step={BUDGET_LIMIT_STEP}
          value={current.limit}
          onChange={(event) => setLimit(selected, event.target.valueAsNumber)}
          suppressHydrationWarning
          aria-label={`Batas bulanan kategori ${current.name}`}
          aria-valuetext={formatIDR(current.limit)}
          style={
            {
              "--p": `${sliderProgress}%`,
              "--c": current.color,
            } as React.CSSProperties
          }
        />
        <span className="orb-slider-scale" aria-hidden="true">
          <span>Rp100rb</span>
          <span>Rp1,5jt</span>
        </span>
      </label>

      <div className="orb-foot">
        <span className={cn("orb-badge", `is-${current.status}`)}>
          <i aria-hidden="true" />
          {current.statusLabel}
        </span>
        <span className="orb-note">
          <Info aria-hidden="true" />
          {current.over
            ? "Saldo tetap bisa kamu gunakan—transaksi tetap tercatat."
            : "Budget hanya pengingat; saldo tetap milikmu."}
        </span>
      </div>
    </SpotlightCard>
  );
}

"use client";

import * as React from "react";
import {
  ArrowUp,
  CalendarDays,
  Check,
  ChevronRight,
  MoveRight,
  SlidersHorizontal,
} from "lucide-react";
import { BUDGET_STEPS } from "./content";
import { FlipValue } from "./FlipValue";
import { cn } from "@/lib/utils";

function StepPick() {
  return (
    <div className="step-card step-pick" aria-hidden="true">
      <div className="step-card-top">
        <span className="chip-label">Desember 2026</span>
        <span className="step-chip">
          <SlidersHorizontal /> Kelola
        </span>
      </div>
      <div className="step-pick-row is-active">
        <i className="step-dot step-dot--mint" />
        <span>Makan</span>
        <b>Rp1.000.000</b>
        <Check className="step-row-icon" />
      </div>
      <div className="step-pick-row">
        <i className="step-dot step-dot--violet" />
        <span>Transport</span>
        <b>Rp500.000</b>
        <ChevronRight className="step-row-icon" />
      </div>
      <div className="step-pick-row">
        <i className="step-dot step-dot--blue" />
        <span>Hiburan</span>
        <b>Rp300.000</b>
        <ChevronRight className="step-row-icon" />
      </div>
      <div className="step-card-foot">
        <span>Atur batas bulanan</span>
        <span className="step-save">Simpan</span>
      </div>
    </div>
  );
}

function StepMix() {
  return (
    <div className="step-card step-mix" aria-hidden="true">
      <div className="step-card-top">
        <span className="chip-label">Kategori Makan</span>
        <span className="step-chip">Dari 2 akun</span>
      </div>
      <div className="step-mix-bar">
        <span style={{ width: "45%" }} />
        <span style={{ width: "20%" }} />
      </div>
      <div className="step-mix-legend">
        <span>
          <i className="step-dot step-dot--blue" /> BCA <b>Rp450.000</b>
        </span>
        <span>
          <i className="step-dot step-dot--mint" /> DANA <b>Rp200.000</b>
        </span>
      </div>
      <div className="step-mix-total">
        <div>
          <small>Terpakai</small>
          <b>Rp650.000</b>
        </div>
        <div>
          <small>Sisa anggaran</small>
          <b className="tone-mint">Rp350.000</b>
        </div>
      </div>
    </div>
  );
}

function StepReset() {
  return (
    <div className="step-card step-reset" aria-hidden="true">
      <div className="step-month-row">
        <div className="step-month">
          <span>Desember</span>
          <b>Rp650.000</b>
          <small>terpakai dari Rp1.000.000</small>
        </div>
        <span className="step-month-arrow">
          <MoveRight />
        </span>
        <div className="step-month is-new">
          <span>Januari</span>
          <b className="tone-mint">Rp0</b>
          <small>mulai bersih · batas tetap Rp1.000.000</small>
        </div>
      </div>
      <div className="step-reset-note">
        <CalendarDays />
        <span>Tanggal 1: hitungan baru dimulai, sisa bulan lalu tidak dibawa.</span>
      </div>
    </div>
  );
}

const VISUALS = [<StepPick key="pick" />, <StepMix key="mix" />, <StepReset key="reset" />];

/**
 * Scroll-driven guide: the left dial stays pinned while the three steps pass
 * through the centre of the viewport; the active step lights up.
 */
export function BudgetGuide() {
  const [active, setActive] = React.useState(0);
  const stepRefs = React.useRef<Array<HTMLLIElement | null>>([]);

  React.useEffect(() => {
    const nodes = stepRefs.current.filter((node): node is HTMLLIElement =>
      Boolean(node)
    );
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const index = Number((entry.target as HTMLElement).dataset.index);
          if (!Number.isNaN(index)) setActive(index);
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0 }
    );
    nodes.forEach((node) => io.observe(node));
    return () => io.disconnect();
  }, []);

  const progress = ((active + 1) / BUDGET_STEPS.length) * 100;

  return (
    <section id="panduan" className="section bud-guide">
      <div className="container-x bud-guide-grid">
        <aside className="bud-guide-aside">
          <div className="bud-guide-sticky">
            <span className="label-mono" data-reveal="down">
              03 — Panduan
            </span>
            <h2 className="h-section bud-guide-title" data-reveal="up">
              Mulai dari
              <br />
              <em className="serif-it tone-mint">Beranda.</em>
            </h2>
            <p className="lead bud-guide-lead" data-reveal="up">
              Tiga langkah singkat untuk memasang batas pertamamu—semuanya dari
              layar Beranda Panda.
            </p>

            <div className="bud-dial" aria-hidden="true">
              <svg viewBox="0 0 120 120" fill="none">
                <circle
                  cx="60"
                  cy="60"
                  r="52"
                  stroke="rgba(244,241,234,.1)"
                  strokeWidth="3"
                />
                <circle
                  className="bud-dial-progress"
                  cx="60"
                  cy="60"
                  r="52"
                  stroke="#69e8c7"
                  strokeWidth="3"
                  strokeLinecap="round"
                  pathLength={100}
                  strokeDasharray={100}
                  strokeDashoffset={100 - progress}
                  transform="rotate(-90 60 60)"
                />
                {[0, 1, 2].map((i) => {
                  const angle = ((-90 + i * 120) * Math.PI) / 180;
                  const cx = 60 + 52 * Math.cos(angle);
                  const cy = 60 + 52 * Math.sin(angle);
                  return (
                    <circle
                      key={i}
                      cx={cx}
                      cy={cy}
                      r={i <= active ? 4.2 : 3}
                      fill={i <= active ? "#69e8c7" : "#161a22"}
                      stroke="#0a0c11"
                      strokeWidth="1.5"
                    />
                  );
                })}
              </svg>
              <div className="bud-dial-center">
                <span>Langkah</span>
                <b>
                  <FlipValue value={`0${active + 1}`} />
                </b>
                <small>dari 03</small>
              </div>
            </div>

            <a href="#simulasi" className="bud-btn-ghost">
              <ArrowUp aria-hidden="true" /> Coba simulasi
            </a>
          </div>
        </aside>

        <ol className="bud-steps">
          {BUDGET_STEPS.map((step, i) => (
            <li
              key={step.n}
              ref={(node) => {
                stepRefs.current[i] = node;
              }}
              data-index={i}
              className={cn("bud-step", active === i && "is-active")}
              data-reveal="up"
            >
              <div className="bud-step-head">
                <span className="bud-step-num">{step.n}</span>
                <span className="bud-step-line" aria-hidden="true" />
                <span className="bud-step-tag">Langkah {i + 1}</span>
              </div>
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <div className="bud-step-visual">{VISUALS[i]}</div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

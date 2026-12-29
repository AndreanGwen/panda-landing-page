import { Check, Minus } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  BUDGET_EXCLUDED,
  BUDGET_FAQS,
  BUDGET_INCLUDED,
} from "./content";

export function BudgetRules() {
  return (
    <section id="aturan" className="section bud-rules">
      <div className="bud-rules-bg" aria-hidden="true" />
      <div className="container-x">
        <div className="bud-rules-head">
          <div>
            <span className="label-mono" data-reveal="down">
              04 — Aturan &amp; tanya jawab
            </span>
            <h2 className="h-section bud-rules-title" data-reveal="up">
              Yang dihitung,
              <br />
              <em className="serif-it tone-coral">yang tidak.</em>
            </h2>
          </div>
          <div
            className="bud-rules-intro"
            data-reveal="up"
            style={{ "--rd": "100ms" } as React.CSSProperties}
          >
            <p className="lead">
              Supaya angka di cincin selalu masuk akal, Panda punya aturan
              sederhana tentang transaksi mana yang masuk ke budget.
            </p>
          </div>
        </div>

        <div className="bud-rules-grid">
          <div className="bud-ledger">
            <div className="bud-ledger-col is-in" data-reveal="up">
              <div className="bud-ledger-head">
                <span className="bud-ledger-icon">
                  <Check aria-hidden="true" />
                </span>
                <div>
                  <b>Dihitung</b>
                  <small>Masuk ke batas kategori</small>
                </div>
              </div>
              <ul>
                {BUDGET_INCLUDED.map((item) => (
                  <li key={item}>
                    <Check aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="bud-ledger-col is-out"
              data-reveal="up"
              style={{ "--rd": "80ms" } as React.CSSProperties}
            >
              <div className="bud-ledger-head">
                <span className="bud-ledger-icon">
                  <Minus aria-hidden="true" />
                </span>
                <div>
                  <b>Tidak dihitung</b>
                  <small>Tidak mengubah sisa anggaran</small>
                </div>
              </div>
              <ul>
                {BUDGET_EXCLUDED.map((item) => (
                  <li key={item}>
                    <Minus aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className="bud-callout"
              data-reveal="up"
              style={{ "--rd": "140ms" } as React.CSSProperties}
            >
              <span className="bud-callout-ring" aria-hidden="true">
                <svg viewBox="0 0 48 48" fill="none">
                  <circle
                    cx="24"
                    cy="24"
                    r="18"
                    stroke="rgba(255,122,110,.2)"
                    strokeWidth="5"
                  />
                  <circle
                    cx="24"
                    cy="24"
                    r="18"
                    stroke="#ff7a6e"
                    strokeWidth="5"
                    strokeLinecap="round"
                    pathLength={100}
                    strokeDasharray={100}
                    strokeDashoffset={26}
                    transform="rotate(-90 24 24)"
                  />
                </svg>
              </span>
              <div>
                <b>Lewat batas bukan berarti gagal.</b>
                <p>
                  Cincin berubah merah sebagai pengingat, transaksi tetap
                  tercatat, dan saldo tetap bisa kamu gunakan.
                </p>
              </div>
            </div>
          </div>

          <div
            className="bud-faq"
            data-reveal="up"
            style={{ "--rd": "100ms" } as React.CSSProperties}
          >
            <div className="privacy-faq-head">
              <span className="label-mono no-rule">Tanya jawab</span>
              <span className="label-mono no-rule">
                0{BUDGET_FAQS.length} pertanyaan
              </span>
            </div>
            <Accordion
              type="single"
              collapsible
              defaultValue="bfaq-0"
              className="privacy-accordion"
            >
              {BUDGET_FAQS.map((faq, i) => (
                <AccordionItem key={faq.q} value={`bfaq-${i}`}>
                  <AccordionTrigger>
                    <span className="faq-q">
                      <span className="faq-num">0{i + 1}</span>
                      <span>{faq.q}</span>
                    </span>
                  </AccordionTrigger>
                  <AccordionContent>
                    <p className="faq-a">{faq.a}</p>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

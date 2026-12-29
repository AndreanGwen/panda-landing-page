import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Threads } from "@/components/reactbits/Threads";
import { GitHubButton } from "@/components/GitHubButton";

export function BudgetCta() {
  return (
    <section className="bud-cta" aria-label="Mulai atur budget">
      <div className="bud-cta-bg" aria-hidden="true">
        <div className="bud-cta-glow" />
        <div className="bud-cta-dots" />
        <div className="bud-cta-threads">
          <Threads
            opacity={0.46}
            lines={52}
            speed={0.8}
            spread={0.72}
            colors={["#69e8c7", "#7f99ff", "#b9a4ff", "#ff987c", "#f3c867"]}
          />
        </div>
        <div className="bud-cta-fade" />
      </div>

      <div className="container-x bud-cta-inner">
        <span className="label-mono bud-cta-label" data-reveal="down">
          05 — Mulai atur
        </span>
        <h2 className="h-section bud-cta-title" data-reveal="up">
          Atur batasnya,
          <br />
          <em className="serif-it tone-mint">bukan hidupmu.</em>
        </h2>
        <p
          className="lead bud-cta-lead"
          data-reveal="up"
          style={{ "--rd": "90ms" } as React.CSSProperties}
        >
          Budget per kategori membantu kamu tahu kapan cukup—bukan melarangmu
          menikmati uangmu. Coba simulasinya, lalu lihat bagaimana Budget
          terhubung dengan fitur lain di Panda.
        </p>

        <div
          className="bud-cta-actions"
          data-reveal="up"
          style={{ "--rd": "160ms" } as React.CSSProperties}
        >
          <Link href="/#fitur" className="gh-btn gh-btn--ivory bud-cta-primary glare">
            <span className="glare-sheen" aria-hidden="true" />
            <span className="gh-btn-label">Kembali ke fitur Panda</span>
            <span className="gh-btn-arrow" aria-hidden="true">
              <ArrowUpRight className="size-4" strokeWidth={2} />
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </span>
          </Link>
          <a href="#simulasi" className="cta-second">
            Coba simulasi lagi <ArrowUpRight aria-hidden="true" />
          </a>
          <GitHubButton variant="outline" label="View on GitHub" />
        </div>
      </div>
    </section>
  );
}

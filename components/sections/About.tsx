import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";
import { CountUp } from "@/components/reactbits/CountUp";
import { PRINCIPLES, STATS } from "@/lib/content";

function Seal() {
  return (
    <div className="about-seal" aria-hidden="true">
      <svg viewBox="0 0 120 120" className="about-seal-ring">
        <defs>
          <path
            id="seal-path"
            d="M60,60 m-45,0 a45,45 0 1,1 90,0 a45,45 0 1,1 -90,0"
          />
        </defs>
        <text>
          <textPath href="#seal-path" startOffset="0">
            LOKAL · PRIVAT · TANPA LOGIN · LOKAL · PRIVAT · TANPA LOGIN ·
          </textPath>
        </text>
      </svg>
      <svg viewBox="0 0 24 24" className="about-seal-leaf">
        <path
          d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14Z"
          fill="currentColor"
          opacity="0.9"
        />
        <path
          d="M5 19c3-5 6-8 11-10"
          fill="none"
          stroke="#06070a"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export function About() {
  return (
    <section id="tentang" className="section about">
      <div className="about-bg" aria-hidden="true" />
      <div className="container-x">
        <div className="about-head" data-reveal="down">
          <span className="label-mono">01 — Tentang Panda</span>
          <span className="label-mono no-rule about-head-meta">
            Untuk iPhone · iOS 17+
          </span>
        </div>

        <ScrollReveal
          className="about-statement"
          end="bottom 66%"
          segments={[
            {
              text: "Panda bukan bank, dan bukan aplikasi anggaran yang bikin pusing. Ia ",
            },
            { text: "buku besar pribadi", className: "about-hl" },
            {
              text: " yang tinggal di iPhone-mu—mencatat yang penting, lalu menjawab pertanyaan yang paling sering kamu tanyakan: ",
            },
            {
              text: "ke mana uangku pergi?",
              className: "serif-it about-em",
            },
          ]}
        />

        <div className="about-grid">
          <div className="about-stats">
            {STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="about-stat"
                data-reveal="up"
                style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
              >
                <span className="about-stat-num">
                  <CountUp
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </span>
                <div className="about-stat-copy">
                  <b>{stat.label}</b>
                  <p>{stat.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="about-mascot" data-reveal="scale">
            <div className="about-mascot-glow" aria-hidden="true" />
            <Seal />
            <img
              className="about-mascot-img"
              src="/brand/mascot-welcome.webp"
              alt="Maskot Panda melambaikan tangan dengan syal hijau"
              width={640}
              height={640}
              loading="lazy"
              decoding="async"
            />
            <div className="about-mascot-cap">
              <span className="label-mono no-rule tone-mint">Halo, aku Panda.</span>
              <p>Aku jaga catatanmu tetap rapi—tanpa ikut campur dompetmu.</p>
            </div>
          </div>
        </div>

        <ul className="about-principles">
          {PRINCIPLES.map((principle, i) => (
            <li
              key={principle}
              data-reveal="up"
              style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}
            >
              <Check aria-hidden="true" />
              {principle}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

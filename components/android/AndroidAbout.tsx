import { Check } from "lucide-react";
import { ScrollReveal } from "@/components/reactbits/ScrollReveal";
import { CountUp } from "@/components/reactbits/CountUp";
import { ANDROID_PRINCIPLES, ANDROID_STATS } from "@/lib/content";

const BUILD_FACTS = [
  {
    title: "Kotlin · Jetpack Compose",
    copy: "Antarmuka Material 3 dengan palet terang #F2F5FC dan ink #111A35.",
  },
  {
    title: "Room di perangkat",
    copy: "AutoMigration 1 → 4 tanpa fallback penghapusan. Data tetap lokal.",
  },
  {
    title: "ML Kit Latin",
    copy: "OCR dibundel di APK untuk Panda Tap 2.0—tanpa mengunduh model.",
  },
  {
    title: "Tanpa izin internet",
    copy: "INTERNET dan ACCESS_NETWORK_STATE dihapus dari manifest Android.",
  },
];

export function AndroidAbout() {
  return (
    <section id="tentang" className="section aabout">
      <div className="aabout-bg" aria-hidden="true" />
      <div className="container-x">
        <div className="aabout-head" data-reveal="down">
          <span className="label-mono">01 — Tentang Panda Android</span>
          <span className="label-mono no-rule aabout-head-meta">
            Untuk Android · 10+
          </span>
        </div>

        <ScrollReveal
          className="aabout-statement"
          end="bottom 66%"
          segments={[
            {
              text: "Panda Android adalah ",
            },
            { text: "buku besar pribadi", className: "aabout-hl" },
            {
              text: " yang sama, ditulis ulang dengan Kotlin dan Jetpack Compose. Semua catatan tinggal di ",
            },
            {
              text: "Room di perangkatmu",
              className: "aabout-hl aabout-hl--mint",
            },
            {
              text: "—tanpa server, tanpa izin internet, dan ",
            },
            {
              text: "tanpa login.",
              className: "serif-it aabout-em",
            },
          ]}
        />

        <div className="aabout-grid">
          <div className="aabout-stats">
            {ANDROID_STATS.map((stat, i) => (
              <div
                key={stat.label}
                className="aabout-stat"
                data-reveal="up"
                style={{ "--rd": `${i * 90}ms` } as React.CSSProperties}
              >
                <span className="aabout-stat-num">
                  <CountUp
                    value={stat.value}
                    prefix={stat.prefix}
                    suffix={stat.suffix}
                  />
                </span>
                <div className="aabout-stat-copy">
                  <b>{stat.label}</b>
                  <p>{stat.note}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="aabout-card" data-reveal="scale">
            <div className="aabout-card-top">
              <span className="label-mono no-rule">Di dalam APK</span>
              <span className="aabout-version">v1.0.1</span>
            </div>
            <ul className="aabout-facts">
              {BUILD_FACTS.map((fact) => (
                <li key={fact.title}>
                  <Check aria-hidden="true" />
                  <span>
                    <b>{fact.title}</b>
                    <small>{fact.copy}</small>
                  </span>
                </li>
              ))}
            </ul>
            <div className="aabout-card-foot">
              <img
                src="/brand/panda-mark-ink.webp"
                alt=""
                width={56}
                height={56}
                loading="lazy"
                decoding="async"
              />
              <p>
                Panda Android 1.0.1 · versionCode 10
                <br />
                minSdk 29 · compileSdk 36 · targetSdk 36
              </p>
            </div>
          </div>
        </div>

        <ul className="aabout-principles">
          {ANDROID_PRINCIPLES.map((principle, i) => (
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

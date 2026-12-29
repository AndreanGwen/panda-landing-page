import {
  HardDrive,
  Landmark,
  LockKeyhole,
  UserRoundX,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { FAQS, SPEC_ROWS } from "@/lib/content";

const POINTS = [
  {
    Icon: HardDrive,
    title: "Tersimpan lokal",
    copy: "SwiftData di iPhone-mu, bukan di cloud.",
  },
  {
    Icon: Landmark,
    title: "Tanpa koneksi bank",
    copy: "Saldo kamu isi sendiri; tidak ada akses rekening.",
  },
  {
    Icon: LockKeyhole,
    title: "Backup terenkripsi",
    copy: "Arsip .pandabackup dengan kata sandi milikmu.",
  },
  {
    Icon: UserRoundX,
    title: "Tanpa akun",
    copy: "Tidak perlu daftar, login, atau verifikasi.",
  },
];

export function Privacy() {
  return (
    <section id="privasi" className="section privacy">
      <div className="privacy-bg" aria-hidden="true" />
      <div className="container-x">
        <div className="privacy-grid">
          <div className="privacy-left">
            <span className="label-mono" data-reveal="down">
              06 — Privasi
            </span>
            <h2 className="h-section privacy-title" data-reveal="up">
              Datamu tetap
              <br />
              <em className="serif-it tone-mint">milikmu.</em>
            </h2>
            <p
              className="lead privacy-lead"
              data-reveal="up"
              style={{ "--rd": "90ms" } as React.CSSProperties}
            >
              Tidak ada server Panda, tidak ada akun, tidak ada yang mengintip.
              Semua yang kamu catat tetap di iPhone-mu—dan kamu yang memegang
              kuncinya.
            </p>

            <ul className="privacy-points">
              {POINTS.map(({ Icon, title, copy }, i) => (
                <li
                  key={title}
                  data-reveal="up"
                  style={{ "--rd": `${120 + i * 70}ms` } as React.CSSProperties}
                >
                  <span className="privacy-point-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <b>{title}</b>
                    <small>{copy}</small>
                  </span>
                </li>
              ))}
            </ul>

            <div className="privacy-mascot" data-reveal="scale">
              <div className="privacy-mascot-glow" aria-hidden="true" />
              <img
                src="/brand/mascot-sleeping.webp"
                alt="Maskot Panda tertidur nyenyak memeluk bambu"
                width={640}
                height={640}
                loading="lazy"
                decoding="async"
              />
              <p>
                <span className="label-mono no-rule tone-mint">
                  Tidur nyenyak.
                </span>
                Tidak ada yang mengintip catatanmu.
              </p>
            </div>
          </div>

          <div
            className="privacy-right"
            data-reveal="up"
            style={{ "--rd": "80ms" } as React.CSSProperties}
          >
            <div className="privacy-faq-head">
              <span className="label-mono no-rule">Tanya jawab</span>
              <span className="label-mono no-rule">05 pertanyaan</span>
            </div>
            <Accordion
              type="single"
              collapsible
              defaultValue="faq-0"
              className="privacy-accordion"
            >
              {FAQS.map((faq, i) => (
                <AccordionItem key={faq.q} value={`faq-${i}`}>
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

        <div className="spec" data-reveal="up">
          <div className="spec-head">
            <span className="label-mono">Spesifikasi singkat</span>
            <span className="label-mono no-rule">Panda untuk iPhone</span>
          </div>
          <dl className="spec-grid">
            {SPEC_ROWS.map((row) => (
              <div className="spec-row" key={row.k}>
                <dt>{row.k}</dt>
                <dd>{row.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

import {
  HardDrive,
  LockKeyhole,
  ShieldCheck,
  UserRoundX,
  WifiOff,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ANDROID_FAQS, ANDROID_SPEC_ROWS } from "@/lib/content";

const POINTS = [
  {
    Icon: WifiOff,
    title: "Tanpa izin internet",
    copy: "INTERNET dan ACCESS_NETWORK_STATE dihapus dari manifest.",
  },
  {
    Icon: HardDrive,
    title: "Room di perangkat",
    copy: "Akun, transaksi, Inbox, dan pengaturan tinggal lokal.",
  },
  {
    Icon: LockKeyhole,
    title: "Backup .pandabackup",
    copy: "Arsip terenkripsi yang kompatibel dengan Panda iOS.",
  },
  {
    Icon: UserRoundX,
    title: "Tanpa akun",
    copy: "Tidak perlu daftar, login, atau verifikasi apa pun.",
  },
];

export function AndroidPrivacy() {
  return (
    <section id="privasi" className="section apriv">
      <div className="apriv-bg" aria-hidden="true" />
      <div className="container-x">
        <div className="apriv-grid">
          <div className="apriv-left">
            <span className="label-mono" data-reveal="down">
              05 — Privasi
            </span>
            <h2 className="h-section apriv-title" data-reveal="up">
              Datamu tetap
              <br />
              <em className="serif-it tone-mint">milikmu.</em>
            </h2>
            <p
              className="lead apriv-lead"
              data-reveal="up"
              style={{ "--rd": "90ms" } as React.CSSProperties}
            >
              Tidak ada server Panda, tidak ada akun, tidak ada izin internet.
              Semua yang kamu catat tinggal di Room pada perangkatmu—dan kamu
              yang memegang kuncinya.
            </p>

            <ul className="apriv-points">
              {POINTS.map(({ Icon, title, copy }, i) => (
                <li
                  key={title}
                  data-reveal="up"
                  style={{ "--rd": `${120 + i * 70}ms` } as React.CSSProperties}
                >
                  <span className="apriv-point-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <span>
                    <b>{title}</b>
                    <small>{copy}</small>
                  </span>
                </li>
              ))}
            </ul>

            <div className="apriv-card" data-reveal="scale">
              <img
                src="/brand/panda-mark-ink.webp"
                alt=""
                width={96}
                height={96}
                loading="lazy"
                decoding="async"
              />
              <p>
                <span className="label-mono no-rule tone-mint">
                  Tidur nyenyak.
                </span>
                Tidak ada yang mengintip catatanmu—bahkan aplikasi ini tidak
                punya izin untuk tersambung ke internet.
              </p>
            </div>
          </div>

          <div
            className="apriv-right"
            data-reveal="up"
            style={{ "--rd": "80ms" } as React.CSSProperties}
          >
            <div className="apriv-faq-head">
              <span className="label-mono no-rule">Tanya jawab</span>
              <span className="label-mono no-rule">05 pertanyaan</span>
            </div>
            <Accordion
              type="single"
              collapsible
              defaultValue="afaq-0"
              className="apriv-accordion"
            >
              {ANDROID_FAQS.map((faq, i) => (
                <AccordionItem key={faq.q} value={`afaq-${i}`}>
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

        <div className="aspec" data-reveal="up">
          <div className="aspec-head">
            <span className="label-mono">Spesifikasi singkat</span>
            <span className="label-mono no-rule">Panda untuk Android</span>
          </div>
          <dl className="aspec-grid">
            {ANDROID_SPEC_ROWS.map((row) => (
              <div className="aspec-row" key={row.k}>
                <dt>{row.k}</dt>
                <dd>{row.v}</dd>
              </div>
            ))}
          </dl>
          <div className="aspec-foot">
            <ShieldCheck aria-hidden="true" />
            <span>
              Manifest aplikasi mendeklarasikan FOREGROUND_SERVICE dan
              FOREGROUND_SERVICE_MEDIA_PROJECTION untuk tangkapan layar sekali
              pakai; INTERNET dan ACCESS_NETWORK_STATE dihapus.
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

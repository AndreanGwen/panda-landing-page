"use client";

import {
  History,
  House,
  Inbox,
  Layers,
  Orbit,
  SunMoon,
  Type,
} from "lucide-react";
import { AndroidPhone } from "./AndroidPhone";
import {
  BudgetScreen,
  HistoryScreen,
  HomeScreen,
  InboxScreen,
} from "@/components/phone/screens";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "@/components/ui/tabs";

const SCREENS = [
  {
    key: "beranda",
    label: "Beranda",
    Icon: House,
    title: "Semua akun, satu layar.",
    copy: "Total saldo, saldo bebas, dan grafik tren dalam satu layar. Ketuk kartu untuk berpindah akun, atau sembunyikan saldo saat ada yang mengintip.",
    bullets: [
      "Tumpukan kartu untuk 3 akun contoh",
      "Grafik tren 1, 3, 6, 12 bulan atau seluruh riwayat",
      "Ketuk grafik untuk membaca nilainya",
    ],
    phoneLabel: "Contoh layar Beranda Panda Android dalam mode terang",
    screen: <HomeScreen interactive />,
  },
  {
    key: "budget",
    label: "Budget",
    Icon: Orbit,
    title: "Cincin orbital untuk tiap kategori.",
    copy: "Cincin orbital menunjukkan sisa anggaran bulan ini. Pilih kategori lewat cincin atau daftar, lalu atur batas mulai bulan pilihan tanpa mengubah saldo.",
    bullets: [
      "Pengeluaran lintas akun per kategori",
      "Atur atau hentikan batas mulai bulan pilihan",
      "Saldo akun tidak ikut berubah",
    ],
    phoneLabel: "Contoh layar Budget Orbital Panda Android dalam mode terang",
    screen: <BudgetScreen />,
  },
  {
    key: "riwayat",
    label: "Riwayat",
    Icon: History,
    title: "Tahu ke mana uangmu pergi.",
    copy: "Filter, pencarian, penanda, dan Urungkan. Penyesuaian saldo ditandai terpisah agar hitungan tetap jujur.",
    bullets: [
      "Filter & pencarian transaksi tersimpan",
      "Penanda tunggal dan massal serta Urungkan",
      "Grafik detail bisa disentuh dan digeser",
    ],
    phoneLabel: "Contoh layar Riwayat Panda Android dalam mode terang",
    screen: <HistoryScreen />,
  },
  {
    key: "inbox",
    label: "Inbox",
    Icon: Inbox,
    title: "Draft menunggu konfirmasimu.",
    copy: "Draft Panda Tap menunggu konfirmasi. Hanya bidang hasil pembacaan dan sidik jari yang disimpan—screenshot asli bisa tetap tersimpan di galeri.",
    bullets: [
      "BCA mobile, BRImo, dan myBCA",
      "Simpan draft, Batal, atau Catat transaksi",
      "Peringatan duplikat sebelum konfirmasi",
    ],
    phoneLabel: "Contoh layar Inbox Panda Android dalam mode terang",
    screen: <InboxScreen mode="draft" platform="android" />,
  },
] as const;

const NOTES = [
  {
    Icon: SunMoon,
    title: "Tema terang & gelap",
    copy: "Ikut sistem atau pilih sendiri di Pengaturan → Tampilan. Tersimpan lokal.",
  },
  {
    Icon: Layers,
    title: "Kurangi transparansi",
    copy: "Navbar kaca bisa diganti permukaan solid saat kamu butuh kontras penuh.",
  },
  {
    Icon: Type,
    title: "Font besar",
    copy: "Di atas 130%, Quick Menu Prisma beralih ke daftar tombol yang mudah dijangkau.",
  },
];

const PALETTE = [
  { name: "Ocean", from: "#101E46", to: "#284F9C" },
  { name: "Coral", from: "#492A52", to: "#BC4E4C" },
  { name: "Mint", from: "#0C334B", to: "#087668" },
  { name: "Violet", from: "#272050", to: "#7250B7" },
];

export function AndroidGallery() {
  return (
    <section id="tampilan" className="section agal">
      <div className="container-x">
        <div className="agal-head">
          <span className="label-mono" data-reveal="down">
            04 — Tampilan
          </span>
          <h2 className="h-section agal-title" data-reveal="up">
            Palet terang.
            <br />
            <em className="serif-it tone-blue">Nuansa yang sama.</em>
          </h2>
          <p
            className="lead agal-lead"
            data-reveal="up"
            style={{ "--rd": "100ms" } as React.CSSProperties}
          >
            Panda Android memakai kanvas terang #F2F5FC dan ink #111A35,
            ditemani palet kartu Ocean, Coral, Mint, dan Violet. Mode gelap
            tetap tersedia dan mengikuti pengaturan sistem atau pilihanmu.
          </p>
        </div>

        <div className="agal-shell" data-reveal="up">
          <Tabs defaultValue="beranda" className="agal-tabs-root">
            <TabsList aria-label="Pilih layar Panda Android" className="agal-tabs">
              {SCREENS.map(({ key, label, Icon }) => (
                <TabsTrigger key={key} value={key} className="agal-trigger">
                  <Icon aria-hidden="true" className="size-4" />
                  {label}
                </TabsTrigger>
              ))}
            </TabsList>

            {SCREENS.map(({ key, title, copy, bullets, phoneLabel, screen }, i) => (
              <TabsContent key={key} value={key} forceMount className="agal-panel">
                <div className="agal-phone-col">
                  <div className="agal-phone-wrap">
                    <AndroidPhone className="agal-phone" label={phoneLabel}>
                      {screen}
                    </AndroidPhone>
                  </div>
                </div>
                <div className="agal-info">
                  <span className="agal-index">
                    0{i + 1} / 0{SCREENS.length}
                  </span>
                  <h3 className="agal-screen-title">{title}</h3>
                  <p className="agal-screen-copy">{copy}</p>
                  <ul className="agal-bullets">
                    {bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                  <span className="agal-hint">
                    Data contoh · layar Beranda bisa diklik
                  </span>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>

        <div className="agal-strip">
          {NOTES.map(({ Icon, title, copy }, i) => (
            <div
              key={title}
              className="agal-note"
              data-reveal="up"
              style={{ "--rd": `${i * 70}ms` } as React.CSSProperties}
            >
              <span className="agal-note-icon">
                <Icon aria-hidden="true" />
              </span>
              <b>{title}</b>
              <p>{copy}</p>
            </div>
          ))}
          <div
            className="agal-note agal-note--palette"
            data-reveal="up"
            style={{ "--rd": "210ms" } as React.CSSProperties}
          >
            <span className="agal-note-icon">
              <Orbit aria-hidden="true" />
            </span>
            <b>Palet kartu</b>
            <ul className="agal-swatches">
              {PALETTE.map((swatch) => (
                <li key={swatch.name}>
                  <i
                    style={{
                      background: `linear-gradient(130deg, ${swatch.from}, ${swatch.to})`,
                    }}
                    aria-hidden="true"
                  />
                  {swatch.name}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

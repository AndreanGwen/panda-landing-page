import { RevealEngine } from "@/components/RevealEngine";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Intro } from "@/components/Intro";
import { SiteHeader } from "@/components/SiteHeader";
import { Dock } from "@/components/Dock";
import { Hero } from "@/components/sections/Hero";
import { Ticker } from "@/components/sections/Ticker";
import { About } from "@/components/sections/About";
import { FeatureBento } from "@/components/sections/FeatureBento";
import { PandaTap } from "@/components/sections/PandaTap";
import { Story } from "@/components/sections/Story";
import { Tema } from "@/components/sections/Tema";
import { Privacy } from "@/components/sections/Privacy";
import { GithubCta } from "@/components/sections/GithubCta";
import { Closing } from "@/components/sections/Closing";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { REPO_URL } from "@/lib/content";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Panda",
  alternateName: "Panda — Keuangan pribadi untuk iPhone",
  operatingSystem: "iOS 17 atau lebih baru",
  applicationCategory: "FinanceApplication",
  applicationSubCategory: "Personal finance",
  description:
    "Aplikasi keuangan pribadi untuk iPhone: akun, pengeluaran, riwayat, langganan, goal tabungan, Panda Tap, ekspor CSV, dan backup terenkripsi. Lokal, tanpa login, tanpa backend.",
  url: REPO_URL,
  sameAs: [REPO_URL],
  downloadUrl: REPO_URL,
  isAccessibleForFree: true,
  inLanguage: "id",
  featureList: [
    "Saldo semua akun dalam satu tumpukan kartu",
    "Riwayat pengeluaran per bulan, hari, akun, dan kategori",
    "Langganan bulanan dengan pencatatan pembayaran",
    "Goal tabungan dengan alokasi virtual",
    "Panda Tap: draf pengeluaran dari bukti pembayaran lewat Pintasan iOS",
    "Sembunyikan saldo dengan ikon mata",
    "Backup & restore terenkripsi (.pandabackup)",
    "Ekspor laporan CSV",
    "Mode terang dan gelap",
  ],
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <SmoothScroll />
      <RevealEngine />
      <Intro />
      <SiteHeader />

      <main id="konten">
        <Hero />
        <Ticker />
        <About />
        <FeatureBento />
        <PandaTap />
        <Story />
        <Tema />
        <Privacy />
        <GithubCta />
        <Closing />
      </main>

      <SiteFooter />
      <Dock />
    </>
  );
}

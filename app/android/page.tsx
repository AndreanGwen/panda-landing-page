import type { Metadata, Viewport } from "next";
import { AndroidHero } from "@/components/android/AndroidHero";
import { AndroidTicker } from "@/components/android/AndroidTicker";
import { AndroidAbout } from "@/components/android/AndroidAbout";
import { AndroidBento } from "@/components/android/AndroidBento";
import { AndroidTap } from "@/components/android/AndroidTap";
import { AndroidGallery } from "@/components/android/AndroidGallery";
import { AndroidPrivacy } from "@/components/android/AndroidPrivacy";
import { AndroidCta } from "@/components/android/AndroidCta";
import { AndroidClosing } from "@/components/android/AndroidClosing";
import {
  ANDROID_FAQS,
  APK_SHA256,
  APK_URL,
  APK_VERSION,
  REPO_URL,
} from "@/lib/content";

const title = "Panda untuk Android";
const description =
  "Panda untuk Android: catat pengeluaran, kelola akun, langganan, budget, dan goal tabungan dari ponsel Android. Lokal di Room, tanpa izin internet, Panda Tap 2.0 di Pengaturan Cepat. Unduh APK 1.0.1.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/android/" },
  openGraph: {
    title: `${title} — uang rapi, pikiran tenang.`,
    description,
    url: "/android/",
    images: [
      {
        url: "/og-android.png",
        width: 1200,
        height: 630,
        alt: "Panda untuk Android — aplikasi keuangan pribadi lokal, tanpa izin internet.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} · Panda`,
    description,
    images: ["/og-android.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#f2f5fc",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: `${title} · Panda`,
      description,
      url: `${siteUrl}/android/`,
      inLanguage: "id",
      isPartOf: { "@type": "WebSite", name: "Panda", url: siteUrl },
      about: {
        "@type": "SoftwareApplication",
        name: "Panda Android",
        operatingSystem: "Android 10 atau lebih baru",
        softwareVersion: APK_VERSION,
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: title,
          item: `${siteUrl}/android/`,
        },
      ],
    },
    {
      "@type": "SoftwareApplication",
      name: "Panda Android",
      alternateName: "Panda — Keuangan pribadi untuk Android",
      operatingSystem: "Android 10 atau lebih baru",
      applicationCategory: "FinanceApplication",
      applicationSubCategory: "Personal finance",
      softwareVersion: APK_VERSION,
      description:
        "Aplikasi keuangan pribadi untuk Android: akun, pengeluaran, riwayat, langganan, goal tabungan, Budget Orbital, Panda Tap 2.0 lewat Pengaturan Cepat atau Bagikan, Quick Menu Prisma, backup terenkripsi .pandabackup, dan ekspor CSV. Lokal di Room, tanpa izin internet.",
      url: REPO_URL,
      sameAs: [REPO_URL],
      downloadUrl: APK_URL,
      installUrl: APK_URL,
      isAccessibleForFree: true,
      inLanguage: "id",
      identifier: `sha256:${APK_SHA256}`,
      featureList: [
        "Saldo semua akun dalam satu tumpukan kartu",
        "Riwayat dengan filter, pencarian, penanda, dan Urungkan",
        "Langganan bulanan dengan pencatatan pembayaran",
        "Goal tabungan dengan alokasi virtual",
        "Budget per kategori dengan cincin orbital",
        "Panda Tap 2.0 lewat Pengaturan Cepat dan menu Bagikan",
        "Quick Menu Prisma dengan empat pintasan",
        "Navigasi kaca: refraksi Android 13+, blur Android 12, transparan 10–11",
        "Backup & restore terenkripsi .pandabackup yang kompatibel dengan iOS",
        "Ekspor laporan CSV",
        "Tanpa izin INTERNET di manifest",
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: ANDROID_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function AndroidPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div id="atas" className="and-page">
        <main id="konten">
          <AndroidHero />
          <AndroidTicker />
          <AndroidAbout />
          <AndroidBento />
          <AndroidTap />
          <AndroidGallery />
          <AndroidPrivacy />
          <AndroidCta />
          <AndroidClosing />
        </main>
      </div>
    </>
  );
}

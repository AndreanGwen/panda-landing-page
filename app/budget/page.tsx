import type { Metadata } from "next";
import { BudgetHero } from "@/components/budget/BudgetHero";
import { BudgetTicker } from "@/components/budget/BudgetTicker";
import { BudgetFlow } from "@/components/budget/BudgetFlow";
import { BudgetGuide } from "@/components/budget/BudgetGuide";
import { BudgetRules } from "@/components/budget/BudgetRules";
import { BudgetCta } from "@/components/budget/BudgetCta";
import { BUDGET_FAQS } from "@/components/budget/content";

const title = "Budget per kategori";
const description =
  "Atur batas pengeluaran bulanan di Panda dan lihat sisa anggaran setiap kategori dari semua akun. Coba simulasi Budget Orbital.";
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/budget/" },
  openGraph: { title, description, url: "/budget/", images: ["/og.png"] },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.png"],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      name: `${title} · Panda`,
      description,
      url: `${siteUrl}/budget/`,
      inLanguage: "id",
      isPartOf: { "@type": "WebSite", name: "Panda", url: siteUrl },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Beranda", item: siteUrl },
        {
          "@type": "ListItem",
          position: 2,
          name: title,
          item: `${siteUrl}/budget/`,
        },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: BUDGET_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function BudgetPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div id="atas" className="bud-page">
        <main id="konten">
          <BudgetHero />
          <BudgetTicker />
          <BudgetFlow />
          <BudgetGuide />
          <BudgetRules />
          <BudgetCta />
        </main>
      </div>
    </>
  );
}

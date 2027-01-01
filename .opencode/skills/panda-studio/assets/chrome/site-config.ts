/**
 * Single source of truth for a new site: brand, navigation, intro, dock,
 * footer. Copy this file to `lib/site-config.ts` and edit it FIRST.
 *
 * The example values below mirror the Panda project so the kit works out
 * of the box — replace every string, href and icon with the new brand's.
 */

export type DockIconName =
  | "info"
  | "grid"
  | "hand"
  | "clock"
  | "sunmoon"
  | "shield"
  | "piggybank"
  | "orbit"
  | "layers"
  | "list"
  | "scale"
  | "home";

export type NavSection = { id: string; label: string };
export type NavPage = { href: string; label: string; badge?: string };

/** In-page section entry for the dock (home or a sub-page). */
export type DockSection = {
  id: string;
  label: string;
  icon: DockIconName;
};

/** Route link entry for the dock. */
export type DockLink = {
  href: string;
  label: string;
  icon: DockIconName;
};

export type FooterLink = {
  label: string;
  href: string;
  external?: boolean;
};

export const siteConfig = {
  name: "Panda",
  logoIcon: "/brand/panda-icon.webp",
  repoUrl: "https://github.com/AndreanGwen/panda-ios-finance-app",
  /** Anchor/href used by the logo on the home page. */
  homeHref: "#beranda",
  homePath: "/",

  intro: {
    tagline: "Keuangan pribadi · lokal di iPhone",
    words: ["Akun", "Riwayat", "Langganan", "Goal"],
    metaLeft: "Untuk iPhone · iOS 17+",
    metaRight: "Lokal · Privat · Open source",
    skipLabel: "Klik di mana saja untuk melewati",
  },

  nav: {
    groupLabels: { sections: "Section", pages: "Halaman" },
    /** Anchor ids on the home page, in display order. */
    sections: [
      { id: "tentang", label: "Tentang" },
      { id: "fitur", label: "Fitur" },
      { id: "panda-tap", label: "Panda Tap" },
      { id: "sehari", label: "Sehari" },
      { id: "tema", label: "Tampilan" },
    ] satisfies NavSection[],
    /** Standalone pages shown in the second navbar cluster. */
    pages: [{ href: "/budget", label: "Budget", badge: "Baru" }] satisfies NavPage[],
    cta: { label: "Coba demo", anchor: "panda-tap" },
    githubLabel: "GitHub",
  },

  dock: {
    homeSections: [
      { id: "tentang", label: "Tentang", icon: "info" },
      { id: "fitur", label: "Fitur", icon: "grid" },
      { id: "panda-tap", label: "Panda Tap", icon: "hand" },
      { id: "sehari", label: "Sehari", icon: "clock" },
      { id: "tema", label: "Tampilan", icon: "sunmoon" },
      { id: "privasi", label: "Privasi", icon: "shield" },
    ] satisfies DockSection[],
    /** Route links shown on the home page (after the divider). */
    homeLinks: [
      { href: "/budget", label: "Budget per kategori", icon: "piggybank" },
    ] satisfies DockLink[],
    /** Sections of sub-pages, keyed by pathname without trailing slash. */
    pageSections: {
      "/budget": [
        { id: "simulasi", label: "Simulasi", icon: "orbit" },
        { id: "cara-kerja", label: "Cara kerja", icon: "layers" },
        { id: "panduan", label: "Panduan", icon: "list" },
        { id: "aturan", label: "Aturan", icon: "scale" },
      ],
    } as Record<string, DockSection[]>,
    /** Route links shown on sub-pages (after the divider). */
    pageLinks: [
      { href: "/", label: "Beranda", icon: "home" },
      { href: "/#fitur", label: "Fitur", icon: "grid" },
    ] satisfies DockLink[],
    githubLabel: "GitHub",
  },

  footer: {
    tagline:
      "Aplikasi keuangan pribadi untuk iPhone. Lokal, privat, dan sumber terbuka.",
    columns: [
      {
        title: "Section",
        links: [
          { label: "Tentang", href: "#tentang" },
          { label: "Fitur", href: "#fitur" },
          { label: "Panda Tap", href: "#panda-tap" },
          { label: "Sehari", href: "#sehari" },
          { label: "Tampilan", href: "#tema" },
          { label: "Privasi", href: "#privasi" },
        ] satisfies FooterLink[],
      },
      {
        title: "Halaman",
        links: [
          { label: "Budget kategori", href: "/budget" },
          { label: "Sumber terbuka", href: "#github" },
        ] satisfies FooterLink[],
      },
    ],
    bottomLeft: "© 2026 Panda · Untuk iPhone · iOS 17 atau lebih baru",
    note: "Angka dan transaksi di situs ini adalah data contoh.",
    backToTop: { label: "Kembali ke atas", homeHref: "#beranda", otherHref: "#atas" },
  },
} as const;

export type SiteConfig = typeof siteConfig;

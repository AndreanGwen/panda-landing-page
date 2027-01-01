"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import {
  ANDROID_NAV_ITEMS,
  ANDROID_URL,
  REPO_URL,
  NAV_ITEMS,
} from "@/lib/content";

export function SiteFooter() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const isAndroid = pathname === "/android" || pathname === "/android/";
  const inPage = isHome || isAndroid;
  const items = isAndroid ? ANDROID_NAV_ITEMS : NAV_ITEMS;
  const logoHref = inPage ? "#beranda" : "/";
  const topHref = isHome ? "#beranda" : "#atas";

  return (
    <footer className="site-footer">
      <div className="container-x">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo href={logoHref} />
            <p>
              {isAndroid
                ? "Aplikasi keuangan pribadi untuk Android. Lokal, privat, tanpa izin internet."
                : "Aplikasi keuangan pribadi untuk iPhone. Lokal, privat, dan sumber terbuka."}
            </p>
          </div>

          <nav className="footer-nav" aria-label="Navigasi footer">
            <div>
              <span className="label-mono no-rule">Section</span>
              {items.map((item) =>
                inPage ? (
                  <a key={item.id} href={`#${item.id}`}>
                    {item.label}
                  </a>
                ) : (
                  <Link key={item.id} href={`/#${item.id}`}>
                    {item.label}
                  </Link>
                )
              )}
            </div>
            <div>
              <span className="label-mono no-rule">Halaman</span>
              <Link href="/budget">Budget kategori</Link>
              {isAndroid ? (
                <Link href="/">Panda untuk iOS</Link>
              ) : (
                <Link href={ANDROID_URL}>Panda untuk Android</Link>
              )}
              {inPage ? (
                <a href={isAndroid ? "#unduh" : "#github"}>
                  {isAndroid ? "Unduh APK" : "Sumber terbuka"}
                </a>
              ) : (
                <Link href="/#github">Sumber terbuka</Link>
              )}
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>
            {isAndroid
              ? "© 2026 Panda · Untuk Android · Android 10 atau lebih baru"
              : "© 2026 Panda · Untuk iPhone · iOS 17 atau lebih baru"}
          </span>
          <span className="footer-note">
            Angka dan transaksi di situs ini adalah data contoh.
          </span>
          <a href={topHref} className="footer-top-link">
            Kembali ke atas <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

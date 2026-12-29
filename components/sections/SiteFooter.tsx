import { ArrowUp, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/Logo";
import { REPO_URL, NAV_ITEMS } from "@/lib/content";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container-x">
        <div className="footer-top">
          <div className="footer-brand">
            <Logo />
            <p>
              Aplikasi keuangan pribadi untuk iPhone. Lokal, privat, dan sumber
              terbuka.
            </p>
          </div>

          <nav className="footer-nav" aria-label="Navigasi footer">
            <div>
              <span className="label-mono no-rule">Jelajahi</span>
              {NAV_ITEMS.slice(0, 4).map((item) => (
                <a key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </div>
            <div>
              <span className="label-mono no-rule">Proyek</span>
              <a href={REPO_URL} target="_blank" rel="noopener noreferrer">
                GitHub <ArrowUpRight aria-hidden="true" />
              </a>
              <a href="#tema">Tampilan</a>
              <a href="#privasi">Privasi</a>
              <a href="#github">Sumber terbuka</a>
            </div>
          </nav>
        </div>

        <div className="footer-bottom">
          <span>© 2026 Panda · Untuk iPhone · iOS 17 atau lebih baru</span>
          <span className="footer-note">
            Angka dan transaksi di situs ini adalah data contoh.
          </span>
          <a href="#beranda" className="footer-top-link">
            Kembali ke atas <ArrowUp aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

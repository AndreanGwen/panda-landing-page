# Panda — landing page

Landing page statis untuk **Panda**, aplikasi keuangan pribadi untuk iPhone dan Android. Proyek web mandiri: berkas aplikasi iOS/Android tidak diperlukan untuk menjalankan atau menyebarkan situs ini. Seluruh angka, transaksi, dan layar di dalam mockup adalah **data contoh** yang disusun ulang dari tampilan aplikasi Panda.

- `/` — beranda Panda untuk iPhone (tema gelap, intro sinematik).
- `/budget/` — halaman Budget per kategori (tema gelap).
- `/android/` — halaman Panda untuk Android (tema terang/putih), dengan tombol **Android ⇄ iOS** di header, sheet seluler, footer, dan dock.

![Pratinjau desktop](preview/desktop.jpg)

![Pratinjau halaman Budget](preview/budget.jpg)

![Pratinjau halaman Android](preview/android.jpg)

## Menjalankan

Gunakan Node.js 22 atau lebih baru.

```sh
npm ci
npm run dev        # http://localhost:3000
npm run lint       # ESLint (flat config, next/core-web-vitals + TypeScript)
npm run typecheck  # tsc --noEmit
npm run build      # ekspor statis ke out/
```

Untuk pratinjau lokal hasil build:

```sh
python3 -m http.server 4373 --bind 127.0.0.1 --directory out
```

Unggah **isi** direktori `out/` ke hosting statis. Ekspor memakai `trailingSlash: true`, jadi `/budget` dan `/android` tersedia sebagai `/budget/` dan `/android/` (`out/<halaman>/index.html`) dan aman di hosting statis mana pun. Saat deploy, setel `NEXT_PUBLIC_SITE_URL` (mis. `https://domainmu.id`) sebelum `npm run build` agar URL kanonis, Open Graph, `sitemap.xml`, dan `robots.txt` memakai domain yang benar. Tanpa variabel itu, build memakai `http://localhost:3000`.

## Creative direction

Tema gelap adalah default: kanvas near-black (`#06070a`), permukaan berlapis, tipografi ivory kontras tinggi, hairline, grain halus, dan aksen warna yang diambil dari bahasa desain aplikasi—biru saldo, mint (Tambah), koral (Kurangi), ungu (Sesuaikan/Goal), serta emas untuk pencapaian. Warna hanya dipakai secara fungsional, bukan dekoratif berlebihan.

- **Tipografi** — Bricolage Grotesque (display), Instrument Sans (UI/body), Instrument Serif italic (aksen editorial), JetBrains Mono (label, data, terminal). Semua disajikan lokal lewat Fontsource.
- **Token** — seluruh warna, radius, easing, dan font didefinisikan di `app/globals.css` lalu dipetakan ke tema Tailwind v4 (`@theme inline`) dan token shadcn/ui.
- **Struktur visual** — tiap section punya pendekatan berbeda: hero editorial dua kolom dengan dua iPhone dan kartu mengambang, ticker kinetik miring, manifesto berbasis scroll, bento interaktif (dengan kartu pratinjau Budget ber-spotlight), demo ponsel interaktif, cerita horizontal yang di-pin, panggung tema terang/gelap, FAQ akordeon, CTA GitHub dengan latar Threads, lalu penutup berskala besar. Halaman `/budget` memakai bahasa yang sama dengan komposisi sendiri: konsol orbital, mixer akun, panduan sticky, ledger aturan, dan CTA.
- **Halaman Android (tema terang)** — `/android/` adalah sisi terang dari sistem yang sama: kanvas `#F2F5FC`, kartu putih, ink `#111A35`, serta aksen Ocean/Coral/Mint/Violet dari palet terang aplikasi Android (`Theme.kt`). Token global ditimpa lewat `app/styles/light.css` (scope `html.theme-light` dan `html:has(.and-page)` untuk mode tanpa-JS); chrome bersama—header kaca putih, sheet, dock, footer, ticker, tooltip, dan tombol—ikut berganti. Panggung demo Panda Tap dan kartu platform iOS memakai panel gradient ocean gelap sebagai kontras terkendali.

## Alur halaman

1. **Intro merek** (`components/Intro.tsx`) — kartu judul sinematik: koin logo, cincin yang menggambar, wordmark bermasker, kata bergilir, lalu dissolve saat hero mulai masuk. Hanya tampil sekali per sesi tab, dilewati jika ada hash atau `prefers-reduced-motion`; klik/tombol apa pun melewatinya.
2. **Header dua kubu** (`components/SiteHeader.tsx`) — bar transparan yang menjadi pil kaca saat menggulir. Navigasi dibagi menjadi dua kelompok yang dipisahkan garis: **Section** (Tentang, Fitur, Panda Tap, Sehari, Tampilan — anchor di beranda, atau `/#…` saat berada di halaman lain) dan **Halaman** (pill Budget dengan badge "Baru" yang aktif di `/budget`). Di seluler, Sheet menampilkan dua kelompok yang sama dengan label "Section" dan "Halaman". Tombol GitHub, CTA demo, dan scroll-spy tetap tersedia.
3. **Hero** (`components/sections/Hero.tsx`) — headline 4 baris dengan aksen serif mint, iPhone Beranda interaktif (pilih kartu akun, sembunyikan saldo) yang miring 3D mengikuti pointer, iPhone Goal di belakangnya, tiga kartu mengambang, orbit, Threads, dan dot-grid interaktif.
4. **Ticker** (`Ticker.tsx`) — marquee dua baris yang kecepatannya bereaksi terhadap kecepatan gulir.
5. **Tentang** (`About.tsx`) — pernyataan yang menyala kata demi kata saat digulir, angka 0 / 0 / 100% dengan CountUp, maskot Welcome, dan segel berputar.
6. **Fitur** (`FeatureBento.tsx`) — empat ubin hidup: tumpukan kartu akun, grafik + daftar transaksi beranimasi, pembayaran langganan, dan slider alokasi goal yang mengubah cincin progres.
7. **Panda Tap** (`PandaTap.tsx`) — demo interaktif: ketuk dua kali (tombol atau klik ganda iPhone) → pindai → draft Inbox → catat/batalkan → saldo BCA berubah.
8. **Sehari bersama Panda** (`Story.tsx`) — empat panel layar penuh (07:00, 12:30, 19:00, 21:00) yang bergulir horizontal selama section di-pin (GSAP ScrollTrigger); otomatis menjadi tumpukan vertikal di tablet/ponsel dan saat reduced motion.
9. **Tampilan** (`Tema.tsx`) — pilih Terang/Gelap dan saksikan ponsel, langit, dan catatan berubah.
10. **Privasi** (`Privacy.tsx`) — poin privasi, maskot Sleeping, akordeon FAQ, dan ledger spesifikasi.
11. **Sumber terbuka** (`GithubCta.tsx`, `Closing.tsx`) — CTA GitHub utama dengan terminal + tombol salin, maskot Success, lalu penutup "Panda" raksasa dengan marquee.
12. **Footer** (`SiteFooter.tsx`) dan **Dock** (`Dock.tsx`) — footer global dengan kolom Section dan Halaman; dock melayang ala macOS dengan perbesaran + tooltip Radix. Dock sadar-rute: di beranda menampilkan section + pintasan Budget + Android; di `/budget` menampilkan section halaman itu + Beranda/Fitur + Android; di `/android` menampilkan section Android + Budget + iOS.
13. **Tombol platform Android ⇄ iOS** — pil di klaster CTA header (`components/icons/PlatformIcons.tsx`) yang berpindah antara `/` dan `/android/`, tersedia juga di sheet seluler, tautan footer, dan dock. `components/ThemeSync.tsx` menyinkronkan kelas `theme-light` + meta `theme-color` mengikuti rute, didahului skrip boot pre-paint dan fallback CSS `:has(.and-page)` untuk tanpa-JS.
14. **Halaman `/budget`** (`app/budget/`, `components/budget/`) — halaman mandiri untuk fitur **Budget per kategori**:
    - **Hero & Budget Orbital** — headline "Berapa lagi yang bisa kamu pakai?" + konsol interaktif: tiga cincin kategori konsentris, pemilih kategori, slider batas bulanan (Rp100rb–Rp1,5jt), readout sisa/melebihi batas dengan angka beranimasi, badge status (Aman / Mendekati batas / Melebihi batas), tombol atur ulang; cincin berubah koral saat melewati batas.
    - **Satu batas, semua akun** — mixer interaktif: aktif/nonaktifkan pengeluaran dari BCA, DANA, dan Tunai untuk melihat total kategori Makan terhadap batas Rp1.000.000 (TiltedCard + SpotlightCard + ScrollReveal).
    - **Mulai dari Beranda** — panduan tiga langkah dengan kolom kiri sticky dan dial progres; tiap langkah punya visual kartu sendiri (pilih kategori, catat dari beberapa akun, reset bulan depan).
    - **Aturan & tanya jawab** — ledger "Dihitung / Tidak dihitung", callout "Lewat batas bukan berarti gagal", dan akordeon 6 pertanyaan (FAQPage JSON-LD).
    - **CTA penutup** — "Atur batasnya, bukan hidupmu." dengan Threads, tombol kembali ke fitur, simulasi ulang, dan GitHub.
    - Metadata sendiri (canonical `/budget/`, Open Graph, BreadcrumbList + FAQPage JSON-LD) dan tidak memutar intro beranda.

### Halaman `/android/` (`app/android/`, `components/android/`)

- **Hero & mockup** — headline "Uang rapi. Panda untuk Android." dengan ponsel Android graphite (kamera punch-hole), Beranda interaktif + Budget Orbital, kartu mengambang Pengaturan Cepat / Tanpa izin internet / Budget, Threads, dan dot-grid terang.
- **Tentang** — pernyataan scroll-reveal, angka 0 izin internet / 0 login / 100% lokal (CountUp), kartu fakta APK (Kotlin · Jetpack Compose, Room, ML Kit Latin, tanpa INTERNET), dan prinsip.
- **Fitur khas Android** (`AndroidBento.tsx`) — empat ubin hidup: ilustrasi panel Pengaturan Cepat, ledger izin manifest, simulator navigasi kaca (13+ refraksi tepi / 12 blur / 10–11 transparan / Solid) yang bisa diklik, dan Quick Menu Prisma yang membuka/menutup seperti kipas dengan kilau 6 detik.
- **Panda Tap 2.0** (`AndroidTap.tsx`) — demo interaktif dengan panel ocean: pemicu Pengaturan Cepat atau Bagikan → Panda, pindai satu gambar, draft Inbox (salinan panduan Android), catat/batal, dan saldo BCA berubah.
- **Tampilan** (`AndroidGallery.tsx`) — galeri tab shadcn: Beranda, Budget (layar Budget Orbital baru), Riwayat, dan Inbox dalam bingkai ponsel Android; plus catatan tema, Kurangi transparansi, font besar, dan palet kartu.
- **Privasi & spesifikasi** (`AndroidPrivacy.tsx`) — poin privasi, akordeon 5 FAQ (FAQPage JSON-LD), dan ledger 10 baris spesifikasi (versi 1.0.1, Android 10+, backup `.pandabackup` v1, CSV, rilis APK).
- **Unduh** (`AndroidCta.tsx`) — tombol **Unduh APK v1.0.1** ke folder Google Drive (tab baru, `noopener noreferrer`), tombol GitHub, kartu checksum SHA-256 dengan tombol salin, dan dua kartu platform (iOS ocean vs Android putih).
- **Penutup** (`AndroidClosing.tsx`) — marquee "Make it Panda", wordmark raksasa dengan mark ink, tautan kembali ke iOS, dan kembali ke atas.

## Integrasi React Bits

Komponen React Bits tidak disalin mentah; masing-masing dibangun ulang agar menyatu dengan bahasa visual Panda dan ditempatkan di `components/reactbits/`:

| Komponen | Peran di situs |
|---|---|
| Split Text (pola) | reveal baris hero bermasker + stagger kata/kartu |
| Scroll Reveal | pernyataan "Tentang" dengan GSAP ScrollTrigger, sorotan warna |
| Scroll Velocity | ticker beranda & budget, boost sesuai kecepatan gulir |
| Count Up | angka 0 / 0 / 100% di bagian Tentang |
| Spotlight Card | ubin bento + kartu pratinjau Budget, serta mixer di `/budget` (sorotan kursor + tepi menyala) |
| Tilted Card | kemiringan 3D iPhone hero dan kartu mixer Budget mengikuti pointer |
| Dock | dock navigasi dengan pembesaran pegas + Tooltip shadcn/ui |
| Animated List | daftar transaksi di ubin Riwayat |
| Glare Hover (pola) | kilau sapuan pada tombol GitHub, demo, dan CTA |
| Threads | kanvas 2D helai biru→ungu→koral di hero dan CTA |
| Dot Grid | dua lapis CSS dengan sorotan mengikuti kursor di hero |

Semua komponen menghormati `prefers-reduced-motion`, berhenti saat di luar layar/tab tersembunyi, dan memakai DPR terbatas.

## Integrasi shadcn/ui

Fondasi UI ada di `components/ui/` dengan gaya baru yang disesuaikan: `button`, `badge` (label hero & budget), `card`, `separator`, `accordion` (FAQ beranda & budget), `tabs` (pemilih tema), `sheet` (menu seluler dua kelompok), `tooltip` (dock), dan `navigation-menu` (dua kelompok navigasi header). Token `--background`, `--card`, `--primary`, `--border`, `--ring`, dan lainnya dipetakan di `app/globals.css`; `components.json` disertakan untuk alur shadcn CLI.

## Aksesibilitas & performa

- Audit axe (WCAG 2 A/AA + best practice) pada build produksi: **0 pelanggaran**.
- Skip link, landmark semantik, fokus terlihat, Radix untuk pola ARIA (dialog, tab, akordeon, tooltip).
- `prefers-reduced-motion`: intro dilewati, GSAP pin & Lenis dimatikan, cerita menjadi vertikal, Threads menjadi bidikan diam, semua konten langsung terbaca.
- Reveal berbasis CSS + IntersectionObserver dengan atribut `data-revealed` sehingga aman terhadap re-render React dan tetap terbaca tanpa JavaScript.
- Aset gambar sudah dioptimalkan ke WebP (mascot 35–47 KB), font lokal, tanpa backend/analitik. Hasil ekspor statis ± 2,8 MB.
- Metadata lengkap: judul, deskripsi, Open Graph/Twitter (`public/og.png`, `/android/` memakai `public/og-android.png`), JSON-LD `SoftwareApplication`/`WebPage`/`BreadcrumbList`/`FAQPage`, `sitemap.xml` (termasuk `/android/`), `robots.txt`, ikon, dan `theme-color` per halaman.
- Pendukung `prefers-reduced-motion` dan tanpa-JS di `/android/`: tema terang tetap aktif lewat `html:has(.and-page)`, keempat panel galeri tampil tanpa tab, dan seluruh konten terbaca tanpa hidrasi.

## Aset

- `public/brand/panda-icon.webp` — ikon aplikasi asli (`design/Panda-Icon-v2.png` dari repo Panda), dipangkas dan dioptimalkan.
- `public/brand/panda-mark-light.webp` — turunan garis ivory dari ikon yang sama untuk latar gelap.
- `public/brand/panda-mark-ink.webp` — turunan garis ink `#111A35` untuk latar terang halaman Android.
- `public/brand/mascot-*.webp` — maskot Chibi asli dari `PandaMascots` repo Panda (Welcome, Success, Sleeping), diperkecil ke 640 px.
- Layar ponsel di `components/phone/screens.tsx` dibangun ulang dengan CSS container query (`cqw`): Beranda (terang & gelap), Riwayat, Langganan, Goal, **Budget Orbital** (mengacu `design/Panda-Budget-Light.png`), dan Inbox/Panda Tap dengan salinan panduan iOS/Android.

## Struktur proyek

```text
app/
  layout.tsx          metadata, viewport, skrip boot intro, font, chrome global
                      (SmoothScroll, RevealEngine, SiteHeader, SiteFooter, Dock)
  page.tsx            komposisi beranda + Intro + JSON-LD
  budget/page.tsx     halaman /budget + metadata + JSON-LD (Breadcrumb, FAQ)
  android/page.tsx    halaman /android + metadata terang + JSON-LD (WebPage, App, FAQ)
  globals.css         token desain, reveal, reduced motion
  styles/             CSS per section + phone.css + rb.css + budget.css +
                      light.css (tema terang) + android.css (section Android)
  robots.ts, sitemap.ts, icon.png, apple-icon.png
components/
  Intro, SiteHeader, Dock, SmoothScroll, RevealEngine, ThemeSync, Logo, GitHubButton
  icons/              GithubIcon, PlatformIcons (Android, Apple)
  sections/           Hero, Ticker, About, FeatureBento, PandaTap, Story, Tema,
                      Privacy, GithubCta, Closing, SiteFooter
  budget/             BudgetHero, BudgetOrbital, BudgetTicker, BudgetFlow,
                      BudgetGuide, BudgetRules, BudgetCta, FlipValue, content
  android/            AndroidPhone, AndroidHero, AndroidTicker, AndroidAbout,
                      AndroidBento, AndroidTap, AndroidGallery, AndroidPrivacy,
                      AndroidCta, AndroidClosing
  reactbits/          SpotlightCard, TiltedCard, Threads, ScrollVelocity,
                      ScrollReveal, CountUp, AnimatedList, InteractiveDotGrid
  phone/              Phone + screens (Beranda, Riwayat, Langganan, Goal, Budget, Inbox)
  ui/                 komponen shadcn/ui yang disesuaikan
hooks/useActiveSection.ts
lib/                  content (teks & data), gsap, smooth (Lenis), utils
public/brand/         ikon & maskot WebP
public/og.png         gambar Open Graph 1200×630 (iOS)
public/og-android.png gambar Open Graph 1200×630 (Android, tema terang)
preview/              tangkapan layar beranda, budget, dan android (desktop + mobile)
```

## Interaksi

- Navigasi header, dock, menu seluler, dan tautan footer menggulir mulus (Lenis + `scroll-margin-top`), dengan penanda section aktif.
- Di iPhone hero: pilih kartu akun, ketuk ikon mata untuk menyembunyikan saldo dan grafik.
- Bento: pindah kartu akun, sembunyikan saldo, tekan **Bayar** pada langganan, geser slider alokasi goal hingga 100%.
- Panda Tap: tombol **Ketuk dua kali** atau klik ganda ponsel; di layar draft pilih **Catat transaksi** atau **Batal**, lalu **Ulangi demo**.
- Tampilan: beralih Terang/Gelap; CTA GitHub membuka tab baru dengan `rel="noopener noreferrer"`; tombol **Salin** menyalin perintah `git clone`.
- Halaman `/budget`: pilih kategori di Budget Orbital, geser batas bulanan, atur ulang; di mixer "Satu batas, semua akun" ketuk BCA/DANA/Tunai untuk memasukkan atau mengeluarkan pengeluarannya; panduan sticky mengikuti langkah yang sedang dibaca; FAQ akordeon.
- Halaman `/android`: pil **iOS** di header/sheet/footer/dock kembali ke beranda gelap; di bento, pilih versi Android untuk simulator navigasi kaca dan buka/tutup kipas Quick Menu Prisma; di demo Panda Tap, pilih **Ketuk Panda Tap** atau **Bagikan → Panda**, lalu **Catat transaksi** / **Batal** / **Ulangi demo**; tab galeri menampilkan Beranda, Budget, Riwayat, Inbox; tombol salin menyalin checksum SHA-256 APK; **Unduh APK** membuka folder Google Drive di tab baru.
- Navigasi antar-halaman memakai Next Link + Lenis: tautan section dari `/budget` mendarat tepat di section beranda (memperhitungkan tinggi header), tombol kembali browser memulihkan posisi, dan pin GSAP cerita horizontal dipasang ulang dengan benar.
- Intro dan seluruh animasi menghormati preferensi kurangi gerakan.

## Teknologi

Next.js 16 (App Router, ekspor statis) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Radix) · Motion · GSAP ScrollTrigger · Lenis · Lucide Icons · Fontsource.

## Skill reusable: Panda Studio

Gaya desain, token, komponen React Bits, chrome dua-kubu, blueprint section, dan checklist QA proyek ini dikemas menjadi skill OpenCode **`panda-studio`**:

- Salinan proyek (ikut ter-commit): `.opencode/skills/panda-studio/`
- Salinan global (otomatis tersedia di proyek lain): `~/.config/opencode/skills/panda-studio/`

Panggil di sesi baru dengan `@panda-studio` atau cukup minta "pakai skill Panda Studio". Isi: `SKILL.md` (playbook), `references/` (design system, motion, blueprint section, setup stack, QA & pitfalls, copywriting), dan `assets/` (tokens CSS, komponen core/reactbits/ui/chrome siap salin, skrip QA Playwright + axe).

# Panda — landing page

Landing page statis untuk **Panda**, aplikasi keuangan pribadi untuk iPhone. Proyek web mandiri: berkas aplikasi iOS tidak diperlukan untuk menjalankan atau menyebarkan situs ini. Seluruh angka, transaksi, dan layar di dalam mockup adalah **data contoh** yang disusun ulang dari tampilan SwiftUI Panda.

![Pratinjau desktop](preview/desktop.jpg)

![Pratinjau halaman Budget](preview/budget.jpg)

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

Unggah **isi** direktori `out/` ke hosting statis. Ekspor memakai `trailingSlash: true`, jadi `/budget` tersedia sebagai `/budget/` (`out/budget/index.html`) dan aman di hosting statis mana pun. Saat deploy, setel `NEXT_PUBLIC_SITE_URL` (mis. `https://domainmu.id`) sebelum `npm run build` agar URL kanonis, Open Graph, `sitemap.xml`, dan `robots.txt` memakai domain yang benar. Tanpa variabel itu, build memakai `http://localhost:3000`.

## Creative direction

Tema gelap adalah default: kanvas near-black (`#06070a`), permukaan berlapis, tipografi ivory kontras tinggi, hairline, grain halus, dan aksen warna yang diambil dari bahasa desain aplikasi—biru saldo, mint (Tambah), koral (Kurangi), ungu (Sesuaikan/Goal), serta emas untuk pencapaian. Warna hanya dipakai secara fungsional, bukan dekoratif berlebihan.

- **Tipografi** — Bricolage Grotesque (display), Instrument Sans (UI/body), Instrument Serif italic (aksen editorial), JetBrains Mono (label, data, terminal). Semua disajikan lokal lewat Fontsource.
- **Token** — seluruh warna, radius, easing, dan font didefinisikan di `app/globals.css` lalu dipetakan ke tema Tailwind v4 (`@theme inline`) dan token shadcn/ui.
- **Struktur visual** — tiap section punya pendekatan berbeda: hero editorial dua kolom dengan dua iPhone dan kartu mengambang, ticker kinetik miring, manifesto berbasis scroll, bento interaktif (dengan kartu pratinjau Budget ber-spotlight), demo ponsel interaktif, cerita horizontal yang di-pin, panggung tema terang/gelap, FAQ akordeon, CTA GitHub dengan latar Threads, lalu penutup berskala besar. Halaman `/budget` memakai bahasa yang sama dengan komposisi sendiri: konsol orbital, mixer akun, panduan sticky, ledger aturan, dan CTA.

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
12. **Footer** (`SiteFooter.tsx`) dan **Dock** (`Dock.tsx`) — footer global dengan kolom Section dan Halaman; dock melayang ala macOS dengan perbesaran + tooltip Radix. Dock sadar-rute: di beranda menampilkan section + pintasan Budget, di `/budget` menampilkan section halaman itu + jalan pulang ke Beranda/Fitur.
13. **Halaman `/budget`** (`app/budget/`, `components/budget/`) — halaman mandiri untuk fitur **Budget per kategori**:
    - **Hero & Budget Orbital** — headline "Berapa lagi yang bisa kamu pakai?" + konsol interaktif: tiga cincin kategori konsentris, pemilih kategori, slider batas bulanan (Rp100rb–Rp1,5jt), readout sisa/melebihi batas dengan angka beranimasi, badge status (Aman / Mendekati batas / Melebihi batas), tombol atur ulang; cincin berubah koral saat melewati batas.
    - **Satu batas, semua akun** — mixer interaktif: aktif/nonaktifkan pengeluaran dari BCA, DANA, dan Tunai untuk melihat total kategori Makan terhadap batas Rp1.000.000 (TiltedCard + SpotlightCard + ScrollReveal).
    - **Mulai dari Beranda** — panduan tiga langkah dengan kolom kiri sticky dan dial progres; tiap langkah punya visual kartu sendiri (pilih kategori, catat dari beberapa akun, reset bulan depan).
    - **Aturan & tanya jawab** — ledger "Dihitung / Tidak dihitung", callout "Lewat batas bukan berarti gagal", dan akordeon 6 pertanyaan (FAQPage JSON-LD).
    - **CTA penutup** — "Atur batasnya, bukan hidupmu." dengan Threads, tombol kembali ke fitur, simulasi ulang, dan GitHub.
    - Metadata sendiri (canonical `/budget/`, Open Graph, BreadcrumbList + FAQPage JSON-LD) dan tidak memutar intro beranda.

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
- Metadata lengkap: judul, deskripsi, Open Graph/Twitter (`public/og.png`), JSON-LD `SoftwareApplication`, `sitemap.xml`, `robots.txt`, ikon, dan `theme-color`.

## Aset

- `public/brand/panda-icon.webp` — ikon aplikasi asli (`design/Panda-Icon-v2.png` dari repo Panda), dipangkas dan dioptimalkan.
- `public/brand/panda-mark-light.webp` — turunan garis ivory dari ikon yang sama untuk latar gelap.
- `public/brand/mascot-*.webp` — maskot Chibi asli dari `PandaMascots` repo Panda (Welcome, Success, Sleeping), diperkecil ke 640 px.
- Layar iPhone di `components/phone/screens.tsx` dibangun ulang dengan CSS container query (`cqw`) berdasarkan tampilan SwiftUI: Beranda (terang & gelap), Riwayat, Langganan, Goal, Inbox/Panda Tap.

## Struktur proyek

```text
app/
  layout.tsx          metadata, viewport, skrip boot intro, font, chrome global
                      (SmoothScroll, RevealEngine, SiteHeader, SiteFooter, Dock)
  page.tsx            komposisi beranda + Intro + JSON-LD
  budget/page.tsx     halaman /budget + metadata + JSON-LD (Breadcrumb, FAQ)
  globals.css         token desain, reveal, reduced motion
  styles/             CSS per section + phone.css + rb.css + budget.css
  robots.ts, sitemap.ts, icon.png, apple-icon.png
components/
  Intro, SiteHeader, Dock, SmoothScroll, RevealEngine, Logo, GitHubButton
  sections/           Hero, Ticker, About, FeatureBento, PandaTap, Story, Tema,
                      Privacy, GithubCta, Closing, SiteFooter
  budget/             BudgetHero, BudgetOrbital, BudgetTicker, BudgetFlow,
                      BudgetGuide, BudgetRules, BudgetCta, FlipValue, content
  reactbits/          SpotlightCard, TiltedCard, Threads, ScrollVelocity,
                      ScrollReveal, CountUp, AnimatedList, InteractiveDotGrid
  phone/              Phone + screens (Beranda, Riwayat, Langganan, Goal, Inbox)
  ui/                 komponen shadcn/ui yang disesuaikan
hooks/useActiveSection.ts
lib/                  content (teks & data), gsap, smooth (Lenis), utils
public/brand/         ikon & maskot WebP
public/og.png         gambar Open Graph 1200×630
preview/              tangkapan layar beranda + budget
```

## Interaksi

- Navigasi header, dock, menu seluler, dan tautan footer menggulir mulus (Lenis + `scroll-margin-top`), dengan penanda section aktif.
- Di iPhone hero: pilih kartu akun, ketuk ikon mata untuk menyembunyikan saldo dan grafik.
- Bento: pindah kartu akun, sembunyikan saldo, tekan **Bayar** pada langganan, geser slider alokasi goal hingga 100%.
- Panda Tap: tombol **Ketuk dua kali** atau klik ganda ponsel; di layar draft pilih **Catat transaksi** atau **Batal**, lalu **Ulangi demo**.
- Tampilan: beralih Terang/Gelap; CTA GitHub membuka tab baru dengan `rel="noopener noreferrer"`; tombol **Salin** menyalin perintah `git clone`.
- Halaman `/budget`: pilih kategori di Budget Orbital, geser batas bulanan, atur ulang; di mixer "Satu batas, semua akun" ketuk BCA/DANA/Tunai untuk memasukkan atau mengeluarkan pengeluarannya; panduan sticky mengikuti langkah yang sedang dibaca; FAQ akordeon.
- Navigasi antar-halaman memakai Next Link + Lenis: tautan section dari `/budget` mendarat tepat di section beranda (memperhitungkan tinggi header), tombol kembali browser memulihkan posisi, dan pin GSAP cerita horizontal dipasang ulang dengan benar.
- Intro dan seluruh animasi menghormati preferensi kurangi gerakan.

## Teknologi

Next.js 16 (App Router, ekspor statis) · React 19 · TypeScript · Tailwind CSS v4 · shadcn/ui (Radix) · Motion · GSAP ScrollTrigger · Lenis · Lucide Icons · Fontsource.

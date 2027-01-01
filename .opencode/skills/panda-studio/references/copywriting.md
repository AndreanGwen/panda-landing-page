# Copy & Content

The writing carries as much of the "premium studio" feel as the visuals. Rules below are written for Indonesian with notes for English.

## 1. Voice

- **Calm, concrete, quietly confident.** Talk like a thoughtful product designer, not a growth marketer. No exclamation marks, no "revolusioner / solusi terbaik / SEO fluff", no emoji.
- **Second person, lowercase "kamu"** in Indonesian (consistent; never mix "Anda"). English: "you", contractions welcome.
- **Verbs over adjectives.** "Catat pengeluaran, pantau saldo" beats "pengalaman pengelolaan keuangan yang komprehensif".
- **Say what it isn't, then what it is.** "Bukan bank, bukan aplikasi anggaran yang bikin pusing. Buku besar pribadi yang tinggal di iPhone-mu." Contrast sharpens positioning.
- **Short declaratives + one lyrical line.** Body copy is plain; one serif-italic phrase per heading can carry emotion ("rapikan.", "Pikiran tenang.", "bukan hidupmu.").
- **Honest about limits.** State facts plainly (offline, no bank connection, data example, backup password cannot be recovered). Trust is part of the premium feel.

## 2. Headline formulas

| Pattern | Example |
| --- | --- |
| Problem question + brand promise + italic verb | "Uang berantakan? / Panda yang / *rapikan.*" |
| Feature name + number + italic noun | "Dua ketukan. / *Satu catatan.*" |
| Statement + "sesukamu" freedom | "Terang atau gelap, / *sesukamu.*" |
| Rule + twist | "Atur batasnya, / *bukan hidupmu.*" |
| Possessive trust | "Datamu tetap / *milikmu.*" |
| Narrative arc | "Dari kopi pagi / sampai *mimpi malam.*" |
| Question the user actually asks | "Berapa lagi yang bisa / *kamu pakai?*" |
| Section headline: plain + count | "Satu aplikasi. / *Kendali penuh.*" |

- 2–4 words per line, 2–3 lines desktop; accent phrase always last, wrapped in the serif italic.
- Keep the `<h1>` short enough for 4 lines at desktop hero scale and 3–4 lines on 390px mobile. Avoid a single dangling word.

## 3. Structure labels

- Numbered eyebrows in order: `01 — Tentang`, `02 — Fitur`, `03 — Panda Tap`, `04 — Sehari bersama Panda`, `05 — Tampilan`, `06 — Privasi`, `07 — Sumber terbuka`. Sub-pages restart their own numbering (`02 — Cara kerja`, …).
- Stage labels: `Demo interaktif · Data contoh`, `Simulasi · data contoh`.
- Mono chips: 2–4 words, uppercase, e.g. `TANPA LOGIN`, `RESET TIAP TANGGAL 1`.

## 4. Buttons & links

- Primary: verb first, 1–3 words — "Coba demo", "Coba simulasi", "View on GitHub", "Kembali ke fitur X".
- Secondary: quieter phrase with arrow — "Semua fitur", "Coba simulasi lagi", "Kembali ke atas".
- Never "Klik di sini" / "Learn more" without context. Hover arrows animate; labels stay short.
- Micro-labels inside CTAs: tag "interaktif", hint "atau klik ganda iPhone".

## 5. Microcopy patterns

- Empty/status: outcome first — "Sudah dicatat", "Draft dibatalkan", "Melebihi batas", "Target tercapai!".
- Helper notes under interactive widgets: explain the rule + reassure — "Saldo tetap bisa kamu gunakan—transaksi tetap tercatat.", "Uangnya tetap di akun—hanya saldo bebas yang berkurang."
- Disclaimers: short, honest, one sentence — "Tidak ada OCR di web ini—alur di atas adalah simulasi berdasarkan perilaku aplikasi.", "Angka dan transaksi di situs ini adalah data contoh."
- Intro tagline: `{category} · {locality}` — "Keuangan pribadi · lokal di iPhone".

## 6. Factual integrity

- Only state numbers and claims that exist in the project source/docs (features, limits, rules, platform, licence). If something is a simulation, label it "simulasi · data contoh".
- Do not display GitHub stars, contributors, downloads, "dipercaya 10.000+ pengguna", awards, or made-up testimonials. Open-source links go to the repository page (`target="_blank" rel="noopener noreferrer"`).
- Pricing: only "gratis & sumber terbuka" if the repo/licence supports it.
- FAQ answers must match the product rules the interactive demos show.

## 7. Language & typography details

- Indonesian: sentence case for headings, title case avoided; keep English technical terms that users know (iPhone, goal, backup, CSV, open source) but italicise none.
- Numbers: `Rp12.450.000` (dot thousands), `Rp35.000`, percentages `65%`, times `07:00`, dates "29 Desember 2026".
- Dashes: em dash without spaces (`—`) inside sentences; middle dot (`·`) for meta separators.
- Tags/labels uppercase in CSS; write them normal-case in data files.
- Alt text: describe the visual + purpose in one sentence; decorative `alt=""`.

## 8. Content inventory template (fill before design)

```md
## Brand
- Name / tagline / one-line description / repo URL / licence
## Pages
- / (sections: …)
- /sub/ (sections: …)
## Facts (verifiable)
- Features: …
- Rules / limits: …
- Platform / requirements: …
## Assets
- Logo, illustrations/mascots, icons, OG image source
## Interactive truths (what demos may show)
- e.g. budget limit slider 100k–1.5M, reset monthly, over-limit turns red, balance still usable
## Open questions
- …
```

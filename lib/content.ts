export const REPO_URL = "https://github.com/AndreanGwen/panda-ios-finance-app";
export const REPO_CLONE_URL = `${REPO_URL}.git`;

export type NavItem = { id: string; label: string; short: string };

export const NAV_ITEMS: NavItem[] = [
  { id: "tentang", label: "Tentang", short: "Tentang" },
  { id: "fitur", label: "Fitur", short: "Fitur" },
  { id: "panda-tap", label: "Panda Tap", short: "Panda Tap" },
  { id: "sehari", label: "Sehari", short: "Sehari" },
  { id: "tema", label: "Tampilan", short: "Tampilan" },
  { id: "privasi", label: "Privasi", short: "Privasi" },
];

export const PRINCIPLES = [
  "Tanpa login",
  "Tanpa iklan",
  "Tanpa langganan",
  "Tanpa koneksi bank",
];

export const STATS = [
  {
    value: 0,
    prefix: "",
    suffix: "",
    label: "Login yang diperlukan",
    note: "Buka aplikasi, langsung pakai.",
  },
  {
    value: 0,
    prefix: "",
    suffix: "",
    label: "Data yang dikirim ke cloud",
    note: "Semua catatan tinggal di iPhone-mu.",
  },
  {
    value: 100,
    prefix: "",
    suffix: "%",
    label: "Fungsi inti tetap jalan offline",
    note: "Mencatat tanpa sinyal pun bisa.",
  },
];

export type Account = {
  abbr: string;
  name: string;
  kind: string;
  display: string;
  tint: string;
};

export const ACCOUNTS: Account[] = [
  { abbr: "BC", name: "BCA", kind: "Bank", display: "Rp8.250.000", tint: "blue" },
  { abbr: "BR", name: "BRI", kind: "Bank", display: "Rp3.000.000", tint: "violet" },
  { abbr: "DA", name: "DANA", kind: "Digital", display: "Rp1.200.000", tint: "teal" },
];

export type SampleTransaction = {
  title: string;
  category: string;
  when: string;
  amount: number;
  icon: "coffee" | "flazz" | "data" | "bag" | "music";
};

export const SAMPLE_TRANSACTIONS: SampleTransaction[] = [
  { title: "Kopi Sore", category: "Cash", when: "Hari ini", amount: 35000, icon: "coffee" },
  { title: "Top up Flazz", category: "Flazz", when: "Hari ini", amount: 150000, icon: "flazz" },
  { title: "Paket Data", category: "Paket Data", when: "Kemarin", amount: 50000, icon: "data" },
  { title: "Belanja bulanan", category: "Tokopedia", when: "Senin", amount: 420000, icon: "bag" },
  { title: "Spotify", category: "Langganan", when: "Minggu", amount: 55000, icon: "music" },
];

export const SPEND_BARS = [
  { month: "Jul", value: 1.2 },
  { month: "Agu", value: 1.62 },
  { month: "Sep", value: 1.38 },
  { month: "Okt", value: 1.94 },
  { month: "Nov", value: 1.56 },
  { month: "Des", value: 1.85 },
];

export type SampleSubscription = {
  name: string;
  price: string;
  tone: "mint" | "coral" | "violet" | "blue";
  paid: boolean;
};

export const SAMPLE_SUBSCRIPTIONS: SampleSubscription[] = [
  { name: "Spotify", price: "Rp55.000", tone: "mint", paid: true },
  { name: "iCloud+", price: "Rp39.000", tone: "blue", paid: false },
  { name: "Netflix", price: "Rp186.000", tone: "coral", paid: true },
];

export const GOAL = {
  name: "Liburan ke Bali",
  target: 12_500_000,
  allocated: 8_000_000,
  free: 9_950_000,
  extraMax: 4_500_000,
};

export const TICKER_ITEMS = [
  "Akun",
  "Riwayat",
  "Langganan",
  "Goal",
  "Panda Tap",
  "Backup Terenkripsi",
  "Ekspor CSV",
];

export const TICKER_SUB = [
  "Lokal di iPhone",
  "Tanpa login",
  "Tanpa iklan",
  "Tanpa cloud",
  "Sumber terbuka",
  "iOS 17+",
];

export const FAQS = [
  {
    q: "Di mana data keuanganku disimpan?",
    a: "Di iPhone-mu sendiri. Panda menyimpan akun, transaksi, langganan, dan goal memakai SwiftData lokal, jadi kamu bisa mencatat pengeluaran tanpa login dan tanpa koneksi internet.",
  },
  {
    q: "Apakah Panda terhubung ke rekening bank?",
    a: "Tidak. Kamu memasukkan saldo sendiri. Panda Tap hanya membaca bukti pembayaran yang kamu tampilkan lewat Pintasan iPhone, langsung di perangkat. Saldo baru berubah setelah kamu menyetujui draft di Inbox.",
  },
  {
    q: "Bagaimana jika ganti iPhone atau ponselnya hilang?",
    a: "Buat cadangan dari Pengaturan → Backup & Restore. Panda membungkus seluruh data—termasuk Inbox dan pengaturan—ke dalam satu arsip terenkripsi .pandabackup. Simpan di lokasi pilihanmu, seperti iCloud Drive, dan simpan kata sandinya secara terpisah. Panda tidak dapat memulihkan kata sandi yang hilang.",
  },
  {
    q: "Bisakah ekspor laporan ke spreadsheet?",
    a: "Bisa. Ekspor CSV menghasilkan transaksi.csv dan ringkasan.csv berisi angka asli untuk diolah lebih lanjut. CSV hanya untuk laporan; pemulihan data hanya menerima arsip .pandabackup.",
  },
  {
    q: "Apakah Panda gratis?",
    a: "Kode sumbernya terbuka di GitHub dan bisa kamu pelajari atau bangun sendiri dengan Xcode. Di dalam aplikasi tidak ada akun, iklan, atau langganan.",
  },
];

export const SPEC_ROWS = [
  { k: "Login & akun", v: "Tidak diperlukan" },
  { k: "Penyimpanan", v: "Lokal di iPhone · SwiftData" },
  { k: "Koneksi bank", v: "Tidak ada—saldo kamu isi sendiri" },
  { k: "Internet", v: "Tidak wajib untuk mencatat" },
  { k: "Backup", v: "Arsip terenkripsi .pandabackup" },
  { k: "Laporan", v: "Ekspor transaksi.csv & ringkasan.csv" },
  { k: "Harga", v: "Gratis · sumber terbuka" },
  { k: "Perangkat", v: "iPhone · iOS 17 atau lebih baru" },
];

export const STORY = [
  {
    time: "07:00",
    index: "01",
    title: "Pagi yang tenang.",
    accent: "blue",
    body: "Buka Panda, dan semuanya sudah di tempatnya. Total saldo dari semua akun, saldo bebas, dan grafik tren—tanpa login, tanpa menunggu sinkronisasi.",
    chips: ["Total saldo", "Saldo bebas", "Tren 1 bulan"],
    screen: "home" as const,
  },
  {
    time: "12:30",
    index: "02",
    title: "Makan siang, tercatat.",
    accent: "coral",
    body: "Bukti pembayaran masih di layar. Ketuk dua kali bagian belakang iPhone, dan draft pengeluaran muncul di Inbox lengkap dengan nominal, biaya, dan akun.",
    chips: ["BCA mobile · BRImo · myBCA", "Dibaca di perangkat"],
    screen: "inbox" as const,
  },
  {
    time: "19:00",
    index: "03",
    title: "Langganan tanpa kejutan.",
    accent: "mint",
    body: "Total komitmen bulanan terlihat jelas, begitu juga siapa yang sudah dibayar. Satu ketukan Bayar mencatat pengeluarannya ke akun yang kamu pilih.",
    chips: ["Total aktif", "Status bayar", "Riwayat otomatis"],
    screen: "subscriptions" as const,
  },
  {
    time: "21:00",
    index: "04",
    title: "Mimpi makin dekat.",
    accent: "violet",
    body: "Sisihkan sebagian saldo untuk tujuanmu. Uangnya tetap aman di akun, saldo bebas menunjukkan yang masih bebas dipakai, dan setiap progres dirayakan.",
    chips: ["Alokasi virtual", "Saldo bebas", "Perayaan target"],
    screen: "goal" as const,
  },
];

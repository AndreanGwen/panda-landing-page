export const OVER_COLOR = "#ff7a6e";

export type BudgetCategory = {
  id: string;
  name: string;
  spent: number;
  limit: number;
  color: string;
  tone: "mint" | "violet" | "blue";
};

export const BUDGET_CATEGORIES: BudgetCategory[] = [
  { id: "makan", name: "Makan", spent: 650_000, limit: 1_000_000, color: "#69e8c7", tone: "mint" },
  { id: "transport", name: "Transport", spent: 225_000, limit: 500_000, color: "#b9a4ff", tone: "violet" },
  { id: "hiburan", name: "Hiburan", spent: 350_000, limit: 300_000, color: "#7f99ff", tone: "blue" },
];

export const BUDGET_LIMIT_MIN = 100_000;
export const BUDGET_LIMIT_MAX = 1_500_000;
export const BUDGET_LIMIT_STEP = 25_000;

/** Sources used by the "Satu batas, semua akun" mixer. */
export const BUDGET_SOURCES = [
  {
    id: "bca",
    name: "BCA",
    kind: "Bank",
    note: "Makan siang & kopi",
    amount: 450_000,
    color: "#7f99ff",
    icon: "bank" as const,
    defaultOn: true,
  },
  {
    id: "dana",
    name: "DANA",
    kind: "Dompet digital",
    note: "Pesan antar",
    amount: 200_000,
    color: "#69e8c7",
    icon: "digital" as const,
    defaultOn: true,
  },
  {
    id: "cash",
    name: "Tunai",
    kind: "Cash",
    note: "Jajan pasar",
    amount: 150_000,
    color: "#b9a4ff",
    icon: "cash" as const,
    defaultOn: false,
  },
];

export const BUDGET_MIXER_LIMIT = 1_000_000;

export const BUDGET_STEPS = [
  {
    n: "01",
    title: "Pilih bulan dan kategori",
    text: "Di Beranda Panda, buka Budget bulan ini → Kelola. Pilih bulan, lalu ketuk Atur budget bulanan atau Atur batas jika sudah punya budget. Pilih kategori, isi batasnya, lalu ketuk Simpan.",
  },
  {
    n: "02",
    title: "Catat seperti biasa",
    text: "Misalnya, kamu bayar makan Rp450.000 lewat bank dan Rp200.000 lewat dompet digital. Jika keduanya masuk kategori Makan, totalnya Rp650.000. Dari batas Rp1.000.000, kamu masih punya Rp350.000.",
  },
  {
    n: "03",
    title: "Cek lagi bulan depan",
    text: "Setiap tanggal 1, hitungan dimulai lagi tanpa membawa sisa bulan lalu. Batas tetap berlaku sampai kamu mengubah atau menghentikannya. Perubahan berlaku mulai bulan yang dipilih dan riwayat bulan sebelumnya tetap sama.",
  },
];

export const BUDGET_INCLUDED = [
  "Pengeluaran sesuai kategori & tanggal transaksi",
  "Pembayaran langganan",
  "Draft Panda Tap setelah dikonfirmasi di Inbox",
];

export const BUDGET_EXCLUDED = [
  "Penyesuaian saldo",
  "Alokasi goal tabungan",
  "Draft Panda Tap yang belum dikonfirmasi",
];

export const BUDGET_FAQS = [
  {
    q: "Kapan anggaran direset?",
    a: "Setiap tanggal 1, hitungan pengeluaran dimulai lagi dari nol. Sisa anggaran bulan lalu tidak dibawa ke bulan berikutnya.",
  },
  {
    q: "Apakah batasnya harus diatur ulang setiap bulan?",
    a: "Tidak. Batas yang sudah kamu buat tetap berlaku sampai kamu mengubah atau menghentikannya.",
  },
  {
    q: "Kalau batas diubah, apakah bulan lalu ikut berubah?",
    a: "Tidak. Perubahan berlaku mulai bulan yang dipilih, sedangkan riwayat bulan sebelumnya tetap sama.",
  },
  {
    q: "Transaksi apa saja yang dihitung?",
    a: "Panda menghitung pengeluaran sesuai kategori dan tanggal transaksi, termasuk pembayaran langganan. Draft Panda Tap di Inbox baru masuk setelah kamu konfirmasi. Penyesuaian saldo dan alokasi tabungan tidak ikut dihitung.",
  },
  {
    q: "Apa yang terjadi kalau pengeluaran melewati batas?",
    a: "Cincin kategori berubah merah dan statusnya menjadi “Melebihi batas”. Transaksi tetap tercatat, dan saldo tetap bisa kamu gunakan.",
  },
  {
    q: "Apakah budget mengurangi saldo akun?",
    a: "Tidak. Budget hanya batas dan pengingat bulanan. Saldo akun tidak dipindahkan atau dikurangi saat kamu mengatur budget.",
  },
];

export const BUDGET_TICKER_ITEMS = [
  "Reset tiap tanggal 1",
  "Semua akun dihitung",
  "Langganan ikut terhitung",
  "Saldo tetap milikmu",
  "Sisa terlihat jelas",
  "Riwayat bulan lalu tetap sama",
];

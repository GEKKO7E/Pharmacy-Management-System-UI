import { useState } from "react";
import {
  LayoutDashboard, Pill, FolderOpen, Stethoscope, Users, FileText,
  ShoppingCart, Package, BarChart2, Settings, LogOut, Bell, Search,
  Plus, Eye, Pencil, Trash2, X, ChevronDown, ChevronUp, TrendingUp, TrendingDown,
  AlertTriangle, CheckCircle, Clock, Filter, Download, ChevronRight,
  Activity, DollarSign, UserCheck, ClipboardList, ChevronsUpDown, RefreshCw, BellOff
} from "lucide-react";
import {
  LineChart, Line, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from "recharts";

type Page =
  | "login" | "dashboard" | "obat" | "kategori" | "dokter"
  | "pasien" | "resep" | "transaksi" | "stok" | "laporan" | "pengaturan";

// ─── DATA ────────────────────────────────────────────────────────────────────

const salesData = [
  { month: "Jan", penjualan: 42000000, pendapatan: 12600000 },
  { month: "Feb", penjualan: 38000000, pendapatan: 11400000 },
  { month: "Mar", penjualan: 55000000, pendapatan: 16500000 },
  { month: "Apr", penjualan: 61000000, pendapatan: 18300000 },
  { month: "Mei", penjualan: 49000000, pendapatan: 14700000 },
  { month: "Jun", penjualan: 72000000, pendapatan: 21600000 },
  { month: "Jul", penjualan: 68000000, pendapatan: 20400000 },
];

const stockData = [
  { name: "Paracetamol", stok: 240 },
  { name: "Amoxicillin", stok: 45 },
  { name: "Ibuprofen", stok: 180 },
  { name: "Cetirizine", stok: 12 },
  { name: "Metformin", stok: 320 },
  { name: "Omeprazole", stok: 95 },
];

const categoryPieData = [
  { name: "Antibiotik", value: 28, color: "#2563eb" },
  { name: "Analgesik", value: 22, color: "#10b981" },
  { name: "Antihipertensi", value: 18, color: "#f59e0b" },
  { name: "Vitamin", value: 16, color: "#8b5cf6" },
  { name: "Lainnya", value: 16, color: "#64748b" },
];

const obatData = [
  { id: "OBT-001", nama: "Paracetamol 500mg", kategori: "Analgesik", jenis: "Tablet", harga: 3500, suhu: "15-30°C", stok: 240, status: "tersedia" },
  { id: "OBT-002", nama: "Amoxicillin 500mg", kategori: "Antibiotik", jenis: "Tablet", harga: 8500, suhu: "15-25°C", stok: 45, status: "menipis" },
  { id: "OBT-003", nama: "Ibuprofen 400mg", kategori: "Analgesik", jenis: "Tablet", harga: 5000, suhu: "15-30°C", stok: 180, status: "tersedia" },
  { id: "OBT-004", nama: "Cetirizine 10mg", kategori: "Antihistamin", jenis: "Tablet", harga: 4500, suhu: "15-30°C", stok: 12, status: "habis" },
  { id: "OBT-005", nama: "OBH Combi Batuk", kategori: "Antitusif", jenis: "Cair", harga: 22000, suhu: "15-25°C", stok: 88, status: "tersedia" },
  { id: "OBT-006", nama: "Metformin 500mg", kategori: "Antidiabetik", jenis: "Tablet", harga: 6000, suhu: "15-30°C", stok: 320, status: "tersedia" },
  { id: "OBT-007", nama: "Omeprazole 20mg", kategori: "Antasida", jenis: "Tablet", harga: 9500, suhu: "15-25°C", stok: 95, status: "tersedia" },
  { id: "OBT-008", nama: "Sirup Parasetamol", kategori: "Analgesik", jenis: "Cair", harga: 18000, suhu: "15-30°C", stok: 32, status: "menipis" },
];

const kategoriData = [
  { id: "KAT-001", nama: "Analgesik", deskripsi: "Obat pereda nyeri", jumlah: 24 },
  { id: "KAT-002", nama: "Antibiotik", deskripsi: "Obat untuk infeksi bakteri", jumlah: 18 },
  { id: "KAT-003", nama: "Antihistamin", deskripsi: "Obat alergi", jumlah: 12 },
  { id: "KAT-004", nama: "Antidiabetik", deskripsi: "Obat diabetes", jumlah: 15 },
  { id: "KAT-005", nama: "Antasida", deskripsi: "Obat gangguan lambung", jumlah: 9 },
  { id: "KAT-006", nama: "Antitusif", deskripsi: "Obat batuk dan flu", jumlah: 21 },
];

const dokterData = [
  { id: "DOK-001", nama: "dr. Ahmad Fauzi, Sp.PD", telepon: "081234567890" },
  { id: "DOK-002", nama: "dr. Sari Dewi, Sp.A", telepon: "082345678901" },
  { id: "DOK-003", nama: "dr. Budi Santoso, Sp.JP", telepon: "083456789012" },
  { id: "DOK-004", nama: "dr. Rina Putri, Sp.OG", telepon: "084567890123" },
  { id: "DOK-005", nama: "dr. Hendra Wijaya, GP", telepon: "085678901234" },
];

const pasienData = [
  { id: "PAS-001", nama: "Budi Prasetyo", kelamin: "Laki-laki", umur: 42, telepon: "081111222333", alamat: "Jl. Sudirman No. 12, Jakarta" },
  { id: "PAS-002", nama: "Siti Rahayu", kelamin: "Perempuan", umur: 35, telepon: "082222333444", alamat: "Jl. Gatot Subroto No. 45, Jakarta" },
  { id: "PAS-003", nama: "Agus Kurniawan", kelamin: "Laki-laki", umur: 58, telepon: "083333444555", alamat: "Jl. Thamrin No. 7, Jakarta" },
  { id: "PAS-004", nama: "Dewi Lestari", kelamin: "Perempuan", umur: 27, telepon: "084444555666", alamat: "Jl. Kuningan No. 23, Jakarta" },
  { id: "PAS-005", nama: "Rizal Maulana", kelamin: "Laki-laki", umur: 31, telepon: "085555666777", alamat: "Jl. Rasuna Said No. 89, Jakarta" },
];

const resepData = [
  { id: "RES-001", pasien: "Budi Prasetyo", dokter: "dr. Ahmad Fauzi, Sp.PD", tanggal: "2026-06-28", catatan: "3x sehari sesudah makan", status: "Diproses" },
  { id: "RES-002", pasien: "Siti Rahayu", dokter: "dr. Sari Dewi, Sp.A", tanggal: "2026-06-29", catatan: "2x sehari pagi dan malam", status: "Selesai" },
  { id: "RES-003", pasien: "Agus Kurniawan", dokter: "dr. Budi Santoso, Sp.JP", tanggal: "2026-06-30", catatan: "1x sehari malam", status: "Menunggu" },
  { id: "RES-004", pasien: "Dewi Lestari", dokter: "dr. Ahmad Fauzi, Sp.PD", tanggal: "2026-07-01", catatan: "3x sehari sebelum makan", status: "Selesai" },
];

const transaksiData = [
  { id: "TRX-001", pasien: "Budi Prasetyo", apoteker: "Apt. Dewi Sartika", tanggal: "2026-07-01 09:15", total: 135000, metode: "Tunai", status: "Lunas" },
  { id: "TRX-002", pasien: "Siti Rahayu", apoteker: "Apt. Rendra Putra", tanggal: "2026-07-01 10:30", total: 87500, metode: "Transfer", status: "Lunas" },
  { id: "TRX-003", pasien: "Agus Kurniawan", apoteker: "Apt. Dewi Sartika", tanggal: "2026-07-01 11:45", total: 215000, metode: "Kartu Debit", status: "Pending" },
  { id: "TRX-004", pasien: "Dewi Lestari", apoteker: "Apt. Rendra Putra", tanggal: "2026-07-01 13:00", total: 63000, metode: "Tunai", status: "Lunas" },
  { id: "TRX-005", pasien: "Rizal Maulana", apoteker: "Apt. Dewi Sartika", tanggal: "2026-07-01 14:20", total: 48500, metode: "QRIS", status: "Lunas" },
];

const stokLog = [
  { obat: "Paracetamol 500mg", stokSaatIni: 240, jumlah: 100, jenis: "Penambahan", tanggal: "2026-07-01", keterangan: "Restock bulanan" },
  { obat: "Amoxicillin 500mg", stokSaatIni: 45, jumlah: -15, jenis: "Pengurangan", tanggal: "2026-06-30", keterangan: "Penjualan" },
  { obat: "Cetirizine 10mg", stokSaatIni: 12, jumlah: 50, jenis: "Koreksi", tanggal: "2026-06-29", keterangan: "Koreksi stok fisik" },
  { obat: "OBH Combi Batuk", stokSaatIni: 88, jumlah: 24, jenis: "Penambahan", tanggal: "2026-06-28", keterangan: "Restock dari distributor" },
];

const recentActivity = [
  { icon: "transaksi", text: "Transaksi baru TRX-005 dari Rizal Maulana", time: "14:20" },
  { icon: "resep", text: "Resep RES-004 telah selesai diproses", time: "13:45" },
  { icon: "stok", text: "Stok Cetirizine 10mg hampir habis (12 unit)", time: "12:00" },
  { icon: "pasien", text: "Pasien baru terdaftar: Rizal Maulana", time: "11:30" },
  { icon: "transaksi", text: "Transaksi TRX-003 menunggu konfirmasi", time: "11:45" },
];

// ─── HELPERS ─────────────────────────────────────────────────────────────────

function fmt(n: number) {
  return new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(n);
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    tersedia: "bg-emerald-100 text-emerald-700",
    menipis: "bg-amber-100 text-amber-700",
    habis: "bg-red-100 text-red-700",
    Selesai: "bg-emerald-100 text-emerald-700",
    Diproses: "bg-blue-100 text-blue-700",
    Menunggu: "bg-amber-100 text-amber-700",
    Lunas: "bg-emerald-100 text-emerald-700",
    Pending: "bg-amber-100 text-amber-700",
    Penambahan: "bg-blue-100 text-blue-700",
    Pengurangan: "bg-red-100 text-red-700",
    Koreksi: "bg-purple-100 text-purple-700",
  };
  const dots: Record<string, string> = {
    tersedia: "bg-emerald-500", menipis: "bg-amber-500", habis: "bg-red-500",
    Selesai: "bg-emerald-500", Diproses: "bg-blue-500", Menunggu: "bg-amber-500",
    Lunas: "bg-emerald-500", Pending: "bg-amber-500",
  };
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${map[status] || "bg-gray-100 text-gray-600"}`}>
      {dots[status] && <span className={`w-1.5 h-1.5 rounded-full ${dots[status]}`} />}
      {status}
    </span>
  );
}

// ─── SIDEBAR ─────────────────────────────────────────────────────────────────

const menuItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "obat", label: "Kelola Obat", icon: Pill },
  { id: "kategori", label: "Kategori Obat", icon: FolderOpen },
  { id: "dokter", label: "Dokter", icon: Stethoscope },
  { id: "pasien", label: "Pasien", icon: Users },
  { id: "resep", label: "Resep Dokter", icon: ClipboardList },
  { id: "transaksi", label: "Transaksi", icon: ShoppingCart },
  { id: "stok", label: "Manajemen Stok", icon: Package },
  { id: "laporan", label: "Laporan", icon: BarChart2 },
  { id: "pengaturan", label: "Pengaturan", icon: Settings },
];

function Sidebar({ page, setPage, onLogout }: { page: Page; setPage: (p: Page) => void; onLogout: () => void }) {
  return (
    <aside className="w-64 shrink-0 h-screen flex flex-col sticky top-0" style={{ background: "var(--sidebar)" }}>
      <div className="px-6 py-5 border-b" style={{ borderColor: "var(--sidebar-border)" }}>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center">
            <Pill size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">PharmaCare</p>
            <p className="text-slate-400 text-xs">Management System</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto py-4 px-3">
        <p className="text-slate-500 text-[10px] font-semibold uppercase tracking-widest px-3 mb-2">Menu Utama</p>
        {menuItems.map(({ id, label, icon: Icon }) => {
          const active = page === id;
          return (
            <button
              key={id}
              onClick={() => setPage(id as Page)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl mb-0.5 text-sm transition-all duration-150 text-left ${
                active
                  ? "bg-blue-600 text-white font-medium shadow-md shadow-blue-900/30"
                  : "text-slate-300 hover:bg-slate-700/60 hover:text-white"
              }`}
            >
              <Icon size={17} />
              {label}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t" style={{ borderColor: "var(--sidebar-border)" }}>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm text-slate-300 hover:bg-red-500/20 hover:text-red-400 transition-all duration-150"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </aside>
  );
}

// ─── TOP BAR ─────────────────────────────────────────────────────────────────

function TopBar({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 sticky top-0 z-10">
      <div>
        <h1 className="text-base font-semibold text-foreground">{title}</h1>
        {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      <div className="flex items-center gap-3">
        <div className="relative">
          <Bell size={18} className="text-slate-500" />
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[9px] flex items-center justify-center font-bold">3</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-blue-700 flex items-center justify-center">
          <span className="text-white text-xs font-semibold">AD</span>
        </div>
        <div className="hidden md:block">
          <p className="text-xs font-semibold text-foreground">Admin Apotek</p>
          <p className="text-[10px] text-muted-foreground">Super Administrator</p>
        </div>
      </div>
    </header>
  );
}

// ─── STAT CARD ────────────────────────────────────────────────────────────────

function StatCard({ label, value, icon: Icon, color, trend, trendVal }: {
  label: string; value: string; icon: React.ElementType;
  color: string; trend?: "up" | "down"; trendVal?: string;
}) {
  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div className={`w-11 h-11 rounded-xl flex items-center justify-center ${color}`}>
          <Icon size={20} className="text-white" />
        </div>
        {trend && (
          <span className={`flex items-center gap-1 text-xs font-medium ${trend === "up" ? "text-emerald-600" : "text-red-500"}`}>
            {trend === "up" ? <TrendingUp size={13} /> : <TrendingDown size={13} />}
            {trendVal}
          </span>
        )}
      </div>
      <div>
        <p className="text-2xl font-bold text-foreground">{value}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
      </div>
    </div>
  );
}

// ─── LOGIN PAGE ───────────────────────────────────────────────────────────────

function LoginPage({ onLogin }: { onLogin: () => void }) {
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState(false);

  function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    if (user === "admin" && pass === "admin123") {
      onLogin();
    } else {
      setErr(true);
      setTimeout(() => setErr(false), 2500);
    }
  }

  return (
    <div className="min-h-screen flex" style={{ fontFamily: "Inter, Poppins, sans-serif" }}>
      {/* Left panel */}
      <div className="w-full lg:w-[480px] flex flex-col justify-center px-10 py-12 bg-white">
        <div className="max-w-sm mx-auto w-full">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-11 h-11 rounded-xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200">
              <Pill size={22} className="text-white" />
            </div>
            <div>
              <p className="text-base font-bold text-foreground">PharmaCare</p>
              <p className="text-xs text-muted-foreground">Pharmacy Management System</p>
            </div>
          </div>

          <h2 className="text-2xl font-bold text-foreground mb-1">Selamat Datang</h2>
          <p className="text-sm text-muted-foreground mb-8">Masuk ke akun Anda untuk melanjutkan</p>

          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Username</label>
              <input
                type="text"
                value={user}
                onChange={e => setUser(e.target.value)}
                placeholder="Masukkan username"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Password</label>
              <input
                type="password"
                value={pass}
                onChange={e => setPass(e.target.value)}
                placeholder="Masukkan password"
                className="w-full px-4 py-3 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            {err && (
              <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-red-600 text-xs flex items-center gap-2">
                <AlertTriangle size={14} /> Username atau password salah.
              </div>
            )}

            <button
              type="submit"
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all duration-150 shadow-md shadow-blue-200 mt-2"
            >
              Masuk
            </button>
          </form>

          <p className="text-xs text-center text-muted-foreground mt-8">
            &copy; 2026 PharmaCare.
          </p>
        </div>
      </div>

      {/* Right panel */}
      <div className="hidden lg:flex flex-1 bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 relative overflow-hidden flex-col items-center justify-center p-16">
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <div key={i} className="absolute rounded-full border border-white/30"
              style={{ width: 200 + i * 100, height: 200 + i * 100, top: "50%", left: "50%", transform: "translate(-50%,-50%)" }} />
          ))}
        </div>

        <div className="relative z-10 text-center max-w-md">
          <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur flex items-center justify-center mx-auto mb-8 shadow-2xl">
            <Pill size={44} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4 leading-snug">
            Pharmacy Management System
          </h2>
          <p className="text-blue-200 text-sm leading-relaxed mb-10">
            Kelola apotek Anda dengan efisien — dari stok obat, resep dokter, hingga laporan penjualan dalam satu platform terintegrasi.
          </p>

          <div className="grid grid-cols-3 gap-4">
            {[
              { label: "Transaksi Hari Ini", val: "128", icon: ShoppingCart },
              { label: "Total Obat", val: "1,240", icon: Pill },
              { label: "Pasien Aktif", val: "892", icon: Users },
            ].map(({ label, val, icon: Icon }) => (
              <div key={label} className="bg-white/10 backdrop-blur rounded-2xl p-4 text-white">
                <Icon size={18} className="mb-2 opacity-80" />
                <p className="text-xl font-bold">{val}</p>
                <p className="text-xs text-blue-200 mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

// ─── NOTIFIKASI STOK (reusable, stateful) ────────────────────────────────────

function NotifikasiStok() {
  const lowStock = obatData.filter(o => o.status !== "tersedia");
  const [dismissed, setDismissed] = useState<string[]>([]);
  const [restocked, setRestocked] = useState<string[]>([]);

  const visible = lowStock.filter(o => !dismissed.includes(o.id));

  return (
    <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="font-semibold text-foreground text-sm">Notifikasi Stok</h3>
          <p className="text-xs text-muted-foreground">Obat dengan stok menipis</p>
        </div>
        {dismissed.length > 0 && (
          <button onClick={() => setDismissed([])}
            className="text-[10px] text-blue-600 hover:underline">
            Reset
          </button>
        )}
      </div>

      {visible.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-6 text-center gap-2">
          <CheckCircle size={28} className="text-emerald-400" />
          <p className="text-xs font-medium text-muted-foreground">Semua notifikasi telah ditangani</p>
        </div>
      ) : (
        <div className="flex flex-col gap-2">
          {visible.map(o => {
            const done = restocked.includes(o.id);
            return (
              <div key={o.id} className={`rounded-xl border px-3 py-2.5 transition ${
                done ? "bg-emerald-50 border-emerald-100" :
                o.status === "habis" ? "bg-red-50 border-red-100" : "bg-amber-50 border-amber-100"
              }`}>
                <div className="flex items-center justify-between mb-1.5">
                  <div>
                    <p className="text-xs font-semibold text-foreground">{o.nama}</p>
                    <p className="text-[10px] text-muted-foreground">{o.kategori}</p>
                  </div>
                  <div className="text-right">
                    <p className={`text-sm font-bold ${
                      done ? "text-emerald-600" :
                      o.status === "habis" ? "text-red-600" : "text-amber-600"
                    }`}>{o.stok} unit</p>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {!done ? (
                    <button onClick={() => setRestocked(p => [...p, o.id])}
                      className="flex-1 flex items-center justify-center gap-1 py-1 rounded-lg bg-white border border-current text-[10px] font-medium text-blue-600 hover:bg-blue-50 transition">
                      <RefreshCw size={10} /> Order Restock
                    </button>
                  ) : (
                    <span className="flex-1 flex items-center justify-center gap-1 py-1 rounded-lg bg-emerald-100 text-[10px] font-medium text-emerald-700">
                      <CheckCircle size={10} /> Restock Dipesan
                    </span>
                  )}
                  <button onClick={() => setDismissed(p => [...p, o.id])}
                    className="w-6 h-6 rounded-lg bg-white border border-border flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-red-50 transition">
                    <BellOff size={10} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

// ─── DASHBOARD ────────────────────────────────────────────────────────────────

function Dashboard() {
  return (
    <div className="p-6 flex flex-col gap-6">
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <StatCard label="Total Obat" value="1,240" icon={Pill} color="bg-blue-600" trend="up" trendVal="+5%" />
        <StatCard label="Total Pasien" value="892" icon={Users} color="bg-emerald-500" trend="up" trendVal="+12%" />
        <StatCard label="Total Dokter" value="18" icon={Stethoscope} color="bg-violet-500" />
        <StatCard label="Total Transaksi" value="128" icon={ShoppingCart} color="bg-amber-500" trend="up" trendVal="+8%" />
        <StatCard label="Obat Hampir Habis" value="7" icon={AlertTriangle} color="bg-red-500" trend="down" trendVal="-2" />
        <StatCard label="Pendapatan Hari Ini" value="Rp 4,2 Jt" icon={DollarSign} color="bg-cyan-600" trend="up" trendVal="+18%" />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 bg-card rounded-2xl p-5 shadow-sm border border-border">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="font-semibold text-foreground text-sm">Grafik Penjualan</h3>
              <p className="text-xs text-muted-foreground">Januari – Juli 2026</p>
            </div>
            <span className="bg-blue-50 text-blue-600 text-xs font-medium px-3 py-1 rounded-full">2026</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000000}Jt`} />
              <Tooltip formatter={(v: number) => fmt(v)} />
              <Legend />
              <Line type="monotone" dataKey="penjualan" stroke="#2563eb" strokeWidth={2.5} dot={false} name="Penjualan" />
              <Line type="monotone" dataKey="pendapatan" stroke="#10b981" strokeWidth={2.5} dot={false} name="Pendapatan" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <NotifikasiStok />
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground text-sm mb-1">Stok Obat</h3>
          <p className="text-xs text-muted-foreground mb-4">Per unit saat ini</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={stockData} layout="vertical" barSize={10}>
              <XAxis type="number" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} width={90} />
              <Tooltip />
              <Bar dataKey="stok" fill="#2563eb" radius={[0, 6, 6, 0]} name="Stok" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground text-sm mb-1">Distribusi Kategori</h3>
          <p className="text-xs text-muted-foreground mb-2">Berdasarkan jumlah obat</p>
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={categoryPieData} cx="50%" cy="50%" innerRadius={45} outerRadius={70} dataKey="value" paddingAngle={3}>
                {categoryPieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2">
            {categoryPieData.map(c => (
              <div key={c.name} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ background: c.color }} />
                {c.name}
              </div>
            ))}
          </div>
        </div>

        <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground text-sm mb-1">Aktivitas Terbaru</h3>
          <p className="text-xs text-muted-foreground mb-4">Hari ini, 1 Juli 2026</p>
          <div className="flex flex-col gap-3">
            {recentActivity.map((a, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center shrink-0 mt-0.5">
                  <Activity size={13} className="text-blue-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground leading-snug">{a.text}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{a.time} WIB</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── KELOLA OBAT ──────────────────────────────────────────────────────────────

type ObatItem = typeof obatData[0];

function ObatModal({ obat, onClose, onSave }: {
  obat: ObatItem | null;
  onClose: () => void;
  onSave: (data: ObatItem) => void;
}) {
  const isEdit = obat !== null;
  const [form, setForm] = useState<ObatItem>(
    obat ?? { id: `OBT-00${obatData.length + 1}`, nama: "", kategori: kategoriData[0].nama, jenis: "Tablet", harga: 0, suhu: "", stok: 0, status: "tersedia" }
  );

  function set<K extends keyof ObatItem>(key: K, val: ObatItem[K]) {
    setForm(prev => ({ ...prev, [key]: val }));
  }

  function handleSave() {
    const status = form.stok === 0 ? "habis" : form.stok <= 20 ? "menipis" : "tersedia";
    onSave({ ...form, status });
  }

  const inputCls = "w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{isEdit ? "Edit Data Obat" : "Tambah Obat Baru"}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition"><X size={16} /></button>
        </div>

        <div className="px-6 py-5 flex flex-col gap-4 max-h-[70vh] overflow-y-auto">
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Nama Obat</label>
            <input value={form.nama} onChange={e => set("nama", e.target.value)}
              placeholder="cth. Paracetamol 500mg" className={inputCls} />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Harga (Rp)</label>
              <input type="number" value={form.harga} onChange={e => set("harga", Number(e.target.value))}
                placeholder="cth. 3500" className={inputCls} />
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Jumlah Stok</label>
              <input type="number" value={form.stok} onChange={e => set("stok", Number(e.target.value))}
                placeholder="cth. 100" className={inputCls} />
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Suhu Penyimpanan</label>
            <input value={form.suhu} onChange={e => set("suhu", e.target.value)}
              placeholder="cth. 15-30°C" className={inputCls} />
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Kategori</label>
            <select value={form.kategori} onChange={e => set("kategori", e.target.value)} className={inputCls}>
              {kategoriData.map(k => <option key={k.id}>{k.nama}</option>)}
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Jenis Obat</label>
            <div className="flex gap-3">
              {["Tablet", "Cair"].map(j => (
                <button key={j} type="button" onClick={() => set("jenis", j)}
                  className={`flex-1 py-2.5 rounded-xl border text-sm font-medium transition ${form.jenis === j ? "bg-blue-600 text-white border-blue-600" : "border-border text-muted-foreground hover:bg-muted"}`}>
                  {j}
                </button>
              ))}
            </div>
          </div>

          {form.jenis === "Tablet" ? (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">Dosis (mg)</label>
                <input placeholder="cth. 500" className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">Jumlah Tablet</label>
                <input placeholder="cth. 10" className={inputCls} />
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">Volume (ml)</label>
                <input placeholder="cth. 100" className={inputCls} />
              </div>
              <div>
                <label className="text-xs font-semibold text-foreground block mb-1.5">Mengandung Alkohol</label>
                <select className={inputCls}>
                  <option>Tidak</option>
                  <option>Ya</option>
                </select>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition">Batal</button>
          <button onClick={handleSave} className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-md shadow-blue-200">
            {isEdit ? "Simpan Perubahan" : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}

type SortKey = keyof Pick<ObatItem, "nama" | "kategori" | "harga" | "stok">;

function SortIcon({ col, sortKey, dir }: { col: SortKey; sortKey: SortKey | null; dir: "asc" | "desc" }) {
  if (sortKey !== col) return <ChevronsUpDown size={11} className="opacity-30" />;
  return dir === "asc" ? <ChevronUp size={11} className="text-blue-600" /> : <ChevronDown size={11} className="text-blue-600" />;
}

function KelolaObat() {
  const [data, setData] = useState<ObatItem[]>(obatData);
  const [modal, setModal] = useState<{ open: boolean; obat: ObatItem | null }>({ open: false, obat: null });
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState("");
  const [filterJenis, setFilterJenis] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [sortKey, setSortKey] = useState<SortKey | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [showFilterKat, setShowFilterKat] = useState(false);
  const [showFilterJenis, setShowFilterJenis] = useState(false);
  const [showFilterStatus, setShowFilterStatus] = useState(false);

  function toggleSort(key: SortKey) {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  }

  const filtered = data
    .filter(o =>
      (o.nama.toLowerCase().includes(search.toLowerCase()) || o.kategori.toLowerCase().includes(search.toLowerCase())) &&
      (!filterKategori || o.kategori === filterKategori) &&
      (!filterJenis || o.jenis === filterJenis) &&
      (!filterStatus || o.status === filterStatus)
    )
    .sort((a, b) => {
      if (!sortKey) return 0;
      const av = a[sortKey]; const bv = b[sortKey];
      const cmp = typeof av === "number" ? av - (bv as number) : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });

  function openAdd() { setModal({ open: true, obat: null }); }
  function openEdit(o: ObatItem) { setModal({ open: true, obat: o }); }
  function closeModal() { setModal({ open: false, obat: null }); }

  function handleSave(updated: ObatItem) {
    setData(prev => modal.obat ? prev.map(o => o.id === updated.id ? updated : o) : [...prev, updated]);
    closeModal();
  }

  function handleDelete(id: string) { setData(prev => prev.filter(o => o.id !== id)); }

  function exportCSV() {
    const headers = ["ID Obat", "Nama Obat", "Kategori", "Jenis", "Harga", "Suhu", "Stok", "Status"];
    const rows = filtered.map(o => [o.id, o.nama, o.kategori, o.jenis, o.harga, o.suhu, o.stok, o.status]);
    const csv = [headers, ...rows].map(r => r.join(",")).join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "data-obat.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  const sortableCols: { label: string; key: SortKey }[] = [
    { label: "Nama Obat", key: "nama" },
    { label: "Kategori", key: "kategori" },
    { label: "Harga", key: "harga" },
    { label: "Stok", key: "stok" },
  ];

  const staticCols = ["ID Obat", "Jenis", "Suhu", "Status", "Aksi"];

  return (
    <div className="p-6 flex flex-col gap-5" onClick={() => { setShowFilterKat(false); setShowFilterJenis(false); setShowFilterStatus(false); }}>
      {modal.open && <ObatModal obat={modal.obat} onClose={closeModal} onSave={handleSave} />}

      <div className="flex flex-wrap items-center gap-3">
        <button onClick={openAdd} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-200">
          <Plus size={15} /> Tambah Obat
        </button>
        <div className="relative flex-1 min-w-52">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari nama obat atau kategori..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
        </div>

        {/* Filter Kategori */}
        <div className="relative" onClick={e => e.stopPropagation()}>
          <button onClick={() => { setShowFilterKat(p => !p); setShowFilterJenis(false); setShowFilterStatus(false); }}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm transition ${filterKategori ? "bg-blue-50 border-blue-300 text-blue-700" : "border-border bg-white text-muted-foreground hover:bg-muted"}`}>
            <Filter size={13} /> {filterKategori || "Kategori"} <ChevronDown size={12} />
          </button>
          {showFilterKat && (
            <div className="absolute top-full mt-1 left-0 bg-white border border-border rounded-xl shadow-lg z-20 min-w-40 py-1">
              <button onClick={() => { setFilterKategori(""); setShowFilterKat(false); }} className="w-full text-left px-4 py-2 text-xs hover:bg-muted text-muted-foreground">Semua</button>
              {[...new Set(data.map(o => o.kategori))].map(k => (
                <button key={k} onClick={() => { setFilterKategori(k); setShowFilterKat(false); }}
                  className={`w-full text-left px-4 py-2 text-xs hover:bg-muted ${filterKategori === k ? "text-blue-600 font-semibold" : "text-foreground"}`}>{k}</button>
              ))}
            </div>
          )}
        </div>

        {/* Filter Jenis */}
        <div className="relative" onClick={e => e.stopPropagation()}>
          <button onClick={() => { setShowFilterJenis(p => !p); setShowFilterKat(false); setShowFilterStatus(false); }}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm transition ${filterJenis ? "bg-blue-50 border-blue-300 text-blue-700" : "border-border bg-white text-muted-foreground hover:bg-muted"}`}>
            <Filter size={13} /> {filterJenis || "Jenis"} <ChevronDown size={12} />
          </button>
          {showFilterJenis && (
            <div className="absolute top-full mt-1 left-0 bg-white border border-border rounded-xl shadow-lg z-20 min-w-32 py-1">
              <button onClick={() => { setFilterJenis(""); setShowFilterJenis(false); }} className="w-full text-left px-4 py-2 text-xs hover:bg-muted text-muted-foreground">Semua</button>
              {["Tablet", "Cair"].map(j => (
                <button key={j} onClick={() => { setFilterJenis(j); setShowFilterJenis(false); }}
                  className={`w-full text-left px-4 py-2 text-xs hover:bg-muted ${filterJenis === j ? "text-blue-600 font-semibold" : "text-foreground"}`}>{j}</button>
              ))}
            </div>
          )}
        </div>

        {/* Filter Status */}
        <div className="relative" onClick={e => e.stopPropagation()}>
          <button onClick={() => { setShowFilterStatus(p => !p); setShowFilterKat(false); setShowFilterJenis(false); }}
            className={`flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-sm transition ${filterStatus ? "bg-blue-50 border-blue-300 text-blue-700" : "border-border bg-white text-muted-foreground hover:bg-muted"}`}>
            <Filter size={13} /> {filterStatus || "Status"} <ChevronDown size={12} />
          </button>
          {showFilterStatus && (
            <div className="absolute top-full mt-1 left-0 bg-white border border-border rounded-xl shadow-lg z-20 min-w-36 py-1">
              <button onClick={() => { setFilterStatus(""); setShowFilterStatus(false); }} className="w-full text-left px-4 py-2 text-xs hover:bg-muted text-muted-foreground">Semua</button>
              {["tersedia", "menipis", "habis"].map(s => (
                <button key={s} onClick={() => { setFilterStatus(s); setShowFilterStatus(false); }}
                  className={`w-full text-left px-4 py-2 text-xs hover:bg-muted capitalize ${filterStatus === s ? "text-blue-600 font-semibold" : "text-foreground"}`}>{s}</button>
              ))}
            </div>
          )}
        </div>

        <button onClick={exportCSV} className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-white text-sm text-muted-foreground hover:bg-muted transition ml-auto">
          <Download size={13} /> Export CSV
        </button>
      </div>

      {(filterKategori || filterJenis || filterStatus) && (
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-muted-foreground">Filter aktif:</span>
          {[filterKategori, filterJenis, filterStatus].filter(Boolean).map(f => (
            <span key={f} className="bg-blue-50 text-blue-700 text-xs font-medium px-2.5 py-1 rounded-full border border-blue-200 flex items-center gap-1">
              {f}
              <button onClick={() => {
                if (f === filterKategori) setFilterKategori("");
                if (f === filterJenis) setFilterJenis("");
                if (f === filterStatus) setFilterStatus("");
              }}><X size={10} /></button>
            </span>
          ))}
          <button onClick={() => { setFilterKategori(""); setFilterJenis(""); setFilterStatus(""); }} className="text-xs text-red-500 hover:underline">Hapus semua</button>
        </div>
      )}

      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-border">
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">ID Obat</th>
              {sortableCols.map(({ label, key }) => (
                <th key={key} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">
                  <button onClick={() => toggleSort(key)} className="flex items-center gap-1 hover:text-foreground transition">
                    {label} <SortIcon col={key} sortKey={sortKey} dir={sortDir} />
                  </button>
                </th>
              ))}
              {staticCols.map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={9} className="px-4 py-10 text-center text-sm text-muted-foreground">Tidak ada data yang cocok</td></tr>
            ) : filtered.map((o, i) => (
              <tr key={o.id} className={`border-b border-border last:border-0 hover:bg-slate-50/60 transition ${i % 2 === 0 ? "" : "bg-slate-50/30"}`}>
                <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{o.id}</td>
                <td className="px-4 py-3 font-medium text-foreground">{o.nama}</td>
                <td className="px-4 py-3 text-muted-foreground">{o.kategori}</td>
                <td className="px-4 py-3 text-foreground">{fmt(o.harga)}</td>
                <td className="px-4 py-3 font-semibold text-foreground">{o.stok}</td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-1 rounded-lg font-medium ${o.jenis === "Tablet" ? "bg-blue-50 text-blue-600" : "bg-cyan-50 text-cyan-600"}`}>{o.jenis}</span>
                </td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{o.suhu}</td>
                <td className="px-4 py-3"><StatusBadge status={o.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => openEdit(o)} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition">
                      <Eye size={13} />
                    </button>
                    <button onClick={() => openEdit(o)} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => handleDelete(o.id)} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 text-muted-foreground hover:text-red-500 transition">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-3 border-t border-border bg-slate-50 flex items-center justify-between">
          <p className="text-xs text-muted-foreground">Menampilkan {filtered.length} dari {data.length} data</p>
        </div>
      </div>
    </div>
  );
}

// ─── KATEGORI ────────────────────────────────────────────────────────────────

type KategoriItem = typeof kategoriData[0];

function KategoriModal({ item, onClose, onSave }: {
  item: KategoriItem | null;
  onClose: () => void;
  onSave: (k: KategoriItem) => void;
}) {
  const isEdit = item !== null;
  const [form, setForm] = useState<KategoriItem>(
    item ?? { id: `KAT-00${Math.random().toString(36).slice(2, 5).toUpperCase()}`, nama: "", deskripsi: "", jumlah: 0 }
  );
  const inputCls = "w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{isEdit ? "Edit Kategori" : "Tambah Kategori Baru"}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition"><X size={16} /></button>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Nama Kategori</label>
            <input value={form.nama} onChange={e => setForm(p => ({ ...p, nama: e.target.value }))}
              placeholder="cth. Antibiotik" className={inputCls} />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Deskripsi</label>
            <input value={form.deskripsi} onChange={e => setForm(p => ({ ...p, deskripsi: e.target.value }))}
              placeholder="cth. Obat untuk infeksi bakteri" className={inputCls} />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Jumlah Obat</label>
            <input type="number" value={form.jumlah} onChange={e => setForm(p => ({ ...p, jumlah: Number(e.target.value) }))}
              placeholder="cth. 18" className={inputCls} />
          </div>
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition">Batal</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-md shadow-blue-200">
            {isEdit ? "Simpan Perubahan" : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}

function KategoriObat() {
  const [data, setData] = useState<KategoriItem[]>(kategoriData);
  const [modal, setModal] = useState<{ open: boolean; item: KategoriItem | null }>({ open: false, item: null });
  const [search, setSearch] = useState("");
  const [sortKey, setSortKey] = useState<"nama" | "jumlah" | null>(null);
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");

  function toggleSort(key: "nama" | "jumlah") {
    if (sortKey === key) setSortDir(d => d === "asc" ? "desc" : "asc");
    else { setSortKey(key); setSortDir("asc"); }
  }

  const filtered = data
    .filter(k => k.nama.toLowerCase().includes(search.toLowerCase()) || k.deskripsi.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      if (!sortKey) return 0;
      const cmp = sortKey === "jumlah" ? a.jumlah - b.jumlah : a.nama.localeCompare(b.nama);
      return sortDir === "asc" ? cmp : -cmp;
    });

  function handleSave(k: KategoriItem) {
    setData(prev => modal.item ? prev.map(x => x.id === k.id ? k : x) : [...prev, k]);
    setModal({ open: false, item: null });
  }

  function exportCSV() {
    const csv = ["ID Kategori,Nama,Deskripsi,Jumlah Obat", ...filtered.map(k => `${k.id},${k.nama},${k.deskripsi},${k.jumlah}`)].join("\n");
    const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
    a.download = "kategori-obat.csv"; a.click();
  }

  return (
    <div className="p-6 flex flex-col gap-5">
      {modal.open && <KategoriModal item={modal.item} onClose={() => setModal({ open: false, item: null })} onSave={handleSave} />}
      <div className="flex items-center gap-3 flex-wrap">
        <button onClick={() => setModal({ open: true, item: null })} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-200">
          <Plus size={15} /> Tambah Kategori
        </button>
        <div className="relative flex-1 min-w-48">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari kategori..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
        </div>
        <button onClick={exportCSV} className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-border bg-white text-sm text-muted-foreground hover:bg-muted transition ml-auto">
          <Download size={13} /> Export CSV
        </button>
      </div>

      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-border">
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">ID Kategori</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">
                <button onClick={() => toggleSort("nama")} className="flex items-center gap-1 hover:text-foreground transition">
                  Nama Kategori
                  {sortKey === "nama" ? (sortDir === "asc" ? <ChevronUp size={11} className="text-blue-600" /> : <ChevronDown size={11} className="text-blue-600" />) : <ChevronsUpDown size={11} className="opacity-30" />}
                </button>
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">Deskripsi</th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">
                <button onClick={() => toggleSort("jumlah")} className="flex items-center gap-1 hover:text-foreground transition">
                  Jumlah Obat
                  {sortKey === "jumlah" ? (sortDir === "asc" ? <ChevronUp size={11} className="text-blue-600" /> : <ChevronDown size={11} className="text-blue-600" />) : <ChevronsUpDown size={11} className="opacity-30" />}
                </button>
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">Aksi</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={5} className="px-4 py-10 text-center text-sm text-muted-foreground">Tidak ada data yang cocok</td></tr>
            ) : filtered.map((k, i) => (
              <tr key={k.id} className={`border-b border-border last:border-0 hover:bg-slate-50/60 transition ${i % 2 === 0 ? "" : "bg-slate-50/30"}`}>
                <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{k.id}</td>
                <td className="px-4 py-3 font-medium text-foreground">{k.nama}</td>
                <td className="px-4 py-3 text-muted-foreground">{k.deskripsi}</td>
                <td className="px-4 py-3">
                  <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-full">{k.jumlah} obat</span>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => setModal({ open: true, item: k })} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => setData(prev => prev.filter(x => x.id !== k.id))} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 text-muted-foreground hover:text-red-500 transition">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        <div className="px-4 py-3 border-t border-border bg-slate-50">
          <p className="text-xs text-muted-foreground">Total {filtered.length} kategori</p>
        </div>
      </div>
    </div>
  );
}

// ─── DOKTER ───────────────────────────────────────────────────────────────────

type DokterItem = typeof dokterData[0];

function DokterModal({ dokter, onClose, onSave }: {
  dokter: DokterItem | null;
  onClose: () => void;
  onSave: (d: DokterItem) => void;
}) {
  const isEdit = dokter !== null;
  const [form, setForm] = useState<DokterItem>(
    dokter ?? { id: `DOK-00${dokterData.length + 1}`, nama: "", telepon: "" }
  );
  const inputCls = "w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">{isEdit ? "Edit Data Dokter" : "Tambah Dokter Baru"}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition"><X size={16} /></button>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Nama Dokter</label>
            <input value={form.nama} onChange={e => setForm(p => ({ ...p, nama: e.target.value }))}
              placeholder="cth. dr. Ahmad Fauzi, Sp.PD" className={inputCls} />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Nomor Telepon</label>
            <input value={form.telepon} onChange={e => setForm(p => ({ ...p, telepon: e.target.value }))}
              placeholder="cth. 081234567890" className={inputCls} />
          </div>
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition">Batal</button>
          <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-md shadow-blue-200">
            {isEdit ? "Simpan Perubahan" : "Simpan"}
          </button>
        </div>
      </div>
    </div>
  );
}

function PageDokter() {
  const [data, setData] = useState<DokterItem[]>(dokterData);
  const [modal, setModal] = useState<{ open: boolean; dokter: DokterItem | null }>({ open: false, dokter: null });

  function handleSave(d: DokterItem) {
    setData(prev => modal.dokter ? prev.map(x => x.id === d.id ? d : x) : [...prev, d]);
    setModal({ open: false, dokter: null });
  }

  return (
    <div className="p-6 flex flex-col gap-5">
      {modal.open && <DokterModal dokter={modal.dokter} onClose={() => setModal({ open: false, dokter: null })} onSave={handleSave} />}
      <div className="flex items-center gap-3">
        <button onClick={() => setModal({ open: true, dokter: null })} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-200">
          <Plus size={15} /> Tambah Dokter
        </button>
      </div>
      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-border">
              {["ID Dokter", "Nama Dokter", "Nomor Telepon", "Aksi"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((d, i) => (
              <tr key={d.id} className={`border-b border-border last:border-0 hover:bg-slate-50/60 transition ${i % 2 === 0 ? "" : "bg-slate-50/30"}`}>
                <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{d.id}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center">
                      <span className="text-white text-xs font-bold">{d.nama.split(" ")[1]?.[0] || "D"}</span>
                    </div>
                    <span className="font-medium text-foreground">{d.nama}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-muted-foreground">{d.telepon}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => setModal({ open: true, dokter: d })} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => setData(prev => prev.filter(x => x.id !== d.id))} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 text-muted-foreground hover:text-red-500 transition">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── PASIEN ───────────────────────────────────────────────────────────────────

type PasienItem = typeof pasienData[0];

function PasienModal({ pasien, viewOnly, onClose, onSave }: {
  pasien: PasienItem | null;
  viewOnly?: boolean;
  onClose: () => void;
  onSave: (p: PasienItem) => void;
}) {
  const isEdit = pasien !== null;
  const [form, setForm] = useState<PasienItem>(
    pasien ?? { id: `PAS-00${pasienData.length + 1}`, nama: "", kelamin: "Laki-laki", umur: 0, telepon: "", alamat: "" }
  );
  const inputCls = `w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition${viewOnly ? " pointer-events-none opacity-70" : ""}`;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">
            {viewOnly ? "Detail Pasien" : isEdit ? "Edit Data Pasien" : "Tambah Pasien Baru"}
          </h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition"><X size={16} /></button>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Nama Lengkap</label>
            <input value={form.nama} onChange={e => setForm(p => ({ ...p, nama: e.target.value }))} readOnly={viewOnly}
              placeholder="cth. Budi Prasetyo" className={inputCls} />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Jenis Kelamin</label>
              <select value={form.kelamin} onChange={e => setForm(p => ({ ...p, kelamin: e.target.value }))} disabled={viewOnly} className={inputCls}>
                <option>Laki-laki</option>
                <option>Perempuan</option>
              </select>
            </div>
            <div>
              <label className="text-xs font-semibold text-foreground block mb-1.5">Umur</label>
              <input type="number" value={form.umur} onChange={e => setForm(p => ({ ...p, umur: Number(e.target.value) }))} readOnly={viewOnly}
                placeholder="cth. 35" className={inputCls} />
            </div>
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Nomor Telepon</label>
            <input value={form.telepon} onChange={e => setForm(p => ({ ...p, telepon: e.target.value }))} readOnly={viewOnly}
              placeholder="cth. 081234567890" className={inputCls} />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Alamat</label>
            <input value={form.alamat} onChange={e => setForm(p => ({ ...p, alamat: e.target.value }))} readOnly={viewOnly}
              placeholder="cth. Jl. Sudirman No. 12, Jakarta" className={inputCls} />
          </div>
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition">
            {viewOnly ? "Tutup" : "Batal"}
          </button>
          {!viewOnly && (
            <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-md shadow-blue-200">
              {isEdit ? "Simpan Perubahan" : "Simpan"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PagePasien() {
  const [data, setData] = useState<PasienItem[]>(pasienData);
  const [modal, setModal] = useState<{ open: boolean; pasien: PasienItem | null; viewOnly?: boolean }>({ open: false, pasien: null });
  const [search, setSearch] = useState("");

  const filtered = data.filter(p => p.nama.toLowerCase().includes(search.toLowerCase()));

  function handleSave(p: PasienItem) {
    setData(prev => modal.pasien ? prev.map(x => x.id === p.id ? p : x) : [...prev, p]);
    setModal({ open: false, pasien: null });
  }

  return (
    <div className="p-6 flex flex-col gap-5">
      {modal.open && <PasienModal pasien={modal.pasien} viewOnly={modal.viewOnly} onClose={() => setModal({ open: false, pasien: null })} onSave={handleSave} />}
      <div className="flex items-center gap-3">
        <button onClick={() => setModal({ open: true, pasien: null })} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-200">
          <Plus size={15} /> Tambah Pasien
        </button>
        <div className="relative flex-1 max-w-72">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Cari pasien..."
            className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-white border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
        </div>
      </div>
      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-border">
              {["ID Pasien", "Nama", "Jenis Kelamin", "Umur", "Telepon", "Alamat", "Aksi"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {filtered.map((p, i) => (
              <tr key={p.id} className={`border-b border-border last:border-0 hover:bg-slate-50/60 transition ${i % 2 === 0 ? "" : "bg-slate-50/30"}`}>
                <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{p.id}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${p.kelamin === "Laki-laki" ? "bg-blue-100" : "bg-pink-100"}`}>
                      <span className={`text-xs font-bold ${p.kelamin === "Laki-laki" ? "text-blue-600" : "text-pink-600"}`}>{p.nama[0]}</span>
                    </div>
                    <span className="font-medium text-foreground">{p.nama}</span>
                  </div>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2 py-1 rounded-lg font-medium ${p.kelamin === "Laki-laki" ? "bg-blue-50 text-blue-600" : "bg-pink-50 text-pink-600"}`}>{p.kelamin}</span>
                </td>
                <td className="px-4 py-3 text-foreground">{p.umur} th</td>
                <td className="px-4 py-3 text-muted-foreground">{p.telepon}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs max-w-[160px] truncate">{p.alamat}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => setModal({ open: true, pasien: p, viewOnly: true })} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition">
                      <Eye size={13} />
                    </button>
                    <button onClick={() => setModal({ open: true, pasien: p })} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => setData(prev => prev.filter(x => x.id !== p.id))} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 text-muted-foreground hover:text-red-500 transition">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── RESEP ────────────────────────────────────────────────────────────────────

type ResepItem = typeof resepData[0];

function ResepModal({ resep, viewOnly, onClose, onSave }: {
  resep: ResepItem | null;
  viewOnly?: boolean;
  onClose: () => void;
  onSave: (r: ResepItem) => void;
}) {
  const isEdit = resep !== null;
  const [form, setForm] = useState<ResepItem>(
    resep ?? { id: `RES-00${resepData.length + 1}`, pasien: pasienData[0].nama, dokter: dokterData[0].nama, tanggal: new Date().toISOString().slice(0, 10), catatan: "", status: "Menunggu" }
  );
  const inputCls = `w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition${viewOnly ? " pointer-events-none opacity-70" : ""}`;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">
            {viewOnly ? "Detail Resep" : isEdit ? "Edit Resep" : "Tambah Resep Baru"}
          </h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition"><X size={16} /></button>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Pasien</label>
            <select value={form.pasien} onChange={e => setForm(p => ({ ...p, pasien: e.target.value }))} disabled={viewOnly} className={inputCls}>
              {pasienData.map(p => <option key={p.id}>{p.nama}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Dokter</label>
            <select value={form.dokter} onChange={e => setForm(p => ({ ...p, dokter: e.target.value }))} disabled={viewOnly} className={inputCls}>
              {dokterData.map(d => <option key={d.id}>{d.nama}</option>)}
            </select>
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Tanggal Resep</label>
            <input type="date" value={form.tanggal} onChange={e => setForm(p => ({ ...p, tanggal: e.target.value }))} readOnly={viewOnly} className={inputCls} />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Catatan Penggunaan</label>
            <input value={form.catatan} onChange={e => setForm(p => ({ ...p, catatan: e.target.value }))} readOnly={viewOnly}
              placeholder="cth. 3x sehari sesudah makan" className={inputCls} />
          </div>
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Status</label>
            <select value={form.status} onChange={e => setForm(p => ({ ...p, status: e.target.value }))} disabled={viewOnly} className={inputCls}>
              <option>Menunggu</option>
              <option>Diproses</option>
              <option>Selesai</option>
            </select>
          </div>
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition">
            {viewOnly ? "Tutup" : "Batal"}
          </button>
          {!viewOnly && (
            <button onClick={() => onSave(form)} className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-md shadow-blue-200">
              {isEdit ? "Simpan Perubahan" : "Simpan"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PageResep() {
  const [data, setData] = useState<ResepItem[]>(resepData);
  const [modal, setModal] = useState<{ open: boolean; resep: ResepItem | null; viewOnly?: boolean }>({ open: false, resep: null });

  function handleSave(r: ResepItem) {
    setData(prev => modal.resep ? prev.map(x => x.id === r.id ? r : x) : [...prev, r]);
    setModal({ open: false, resep: null });
  }

  return (
    <div className="p-6 flex flex-col gap-5">
      {modal.open && <ResepModal resep={modal.resep} viewOnly={modal.viewOnly} onClose={() => setModal({ open: false, resep: null })} onSave={handleSave} />}
      <div className="flex items-center gap-3">
        <button onClick={() => setModal({ open: true, resep: null })} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-200">
          <Plus size={15} /> Tambah Resep
        </button>
      </div>
      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-border">
              {["ID Resep", "Pasien", "Dokter", "Tanggal Resep", "Catatan Penggunaan", "Status", "Aksi"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((r, i) => (
              <tr key={r.id} className={`border-b border-border last:border-0 hover:bg-slate-50/60 transition ${i % 2 === 0 ? "" : "bg-slate-50/30"}`}>
                <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{r.id}</td>
                <td className="px-4 py-3 font-medium text-foreground">{r.pasien}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{r.dokter}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{r.tanggal}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{r.catatan}</td>
                <td className="px-4 py-3"><StatusBadge status={r.status} /></td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <button onClick={() => setModal({ open: true, resep: r, viewOnly: true })} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition">
                      <Eye size={13} />
                    </button>
                    <button onClick={() => setModal({ open: true, resep: r })} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-blue-50 text-muted-foreground hover:text-blue-600 transition">
                      <Pencil size={13} />
                    </button>
                    <button onClick={() => setData(prev => prev.filter(x => x.id !== r.id))} className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-50 text-muted-foreground hover:text-red-500 transition">
                      <Trash2 size={13} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── TRANSAKSI ────────────────────────────────────────────────────────────────

function TransaksiDetail({ trx, onClose }: { trx: typeof transaksiData[0]; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Detail Transaksi {trx.id}</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition"><X size={16} /></button>
        </div>
        <div className="px-6 py-5 flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs text-muted-foreground mb-1">Pasien</p>
              <p className="font-semibold text-foreground text-sm">{trx.pasien}</p>
            </div>
            <div className="bg-slate-50 rounded-xl p-4">
              <p className="text-xs text-muted-foreground mb-1">Apoteker</p>
              <p className="font-semibold text-foreground text-sm">{trx.apoteker}</p>
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-muted-foreground mb-3">DAFTAR OBAT</p>
            <div className="flex flex-col gap-2">
              {[
                { nama: "Paracetamol 500mg", qty: 2, harga: 3500 },
                { nama: "Amoxicillin 500mg", qty: 1, harga: 8500 },
                { nama: "OBH Combi Batuk", qty: 1, harga: 22000 },
              ].map(item => (
                <div key={item.nama} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.nama}</p>
                    <p className="text-xs text-muted-foreground">x{item.qty} @ {fmt(item.harga)}</p>
                  </div>
                  <p className="text-sm font-semibold text-foreground">{fmt(item.qty * item.harga)}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-blue-50 rounded-xl p-4 flex flex-col gap-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{fmt(trx.total - 5000)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Biaya Layanan</span>
              <span className="font-medium">{fmt(5000)}</span>
            </div>
            <div className="flex justify-between text-sm font-bold border-t border-blue-100 pt-2 mt-1">
              <span className="text-foreground">Total</span>
              <span className="text-blue-600">{fmt(trx.total)}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs text-muted-foreground">Metode Pembayaran</p>
              <p className="text-sm font-semibold text-foreground">{trx.metode}</p>
            </div>
            <StatusBadge status={trx.status} />
          </div>
        </div>
        <div className="px-6 py-4 border-t border-border">
          <button onClick={onClose} className="w-full py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition">Tutup</button>
        </div>
      </div>
    </div>
  );
}

function PageTransaksi() {
  const [detail, setDetail] = useState<typeof transaksiData[0] | null>(null);
  return (
    <div className="p-6 flex flex-col gap-5">
      {detail && <TransaksiDetail trx={detail} onClose={() => setDetail(null)} />}
      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-border">
              {["ID Transaksi", "Pasien", "Apoteker", "Tanggal", "Total", "Metode", "Status", "Aksi"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {transaksiData.map((t, i) => (
              <tr key={t.id} className={`border-b border-border last:border-0 hover:bg-slate-50/60 transition cursor-pointer ${i % 2 === 0 ? "" : "bg-slate-50/30"}`}
                onClick={() => setDetail(t)}>
                <td className="px-4 py-3 text-xs text-muted-foreground font-mono">{t.id}</td>
                <td className="px-4 py-3 font-medium text-foreground">{t.pasien}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{t.apoteker}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{t.tanggal}</td>
                <td className="px-4 py-3 font-semibold text-foreground">{fmt(t.total)}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{t.metode}</td>
                <td className="px-4 py-3"><StatusBadge status={t.status} /></td>
                <td className="px-4 py-3">
                  <button className="flex items-center gap-1 text-xs text-blue-600 hover:underline">
                    Detail <ChevronRight size={12} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── MANAJEMEN STOK ───────────────────────────────────────────────────────────

function TambahStokModal({ onClose }: { onClose: () => void }) {
  const [selected, setSelected] = useState("Paracetamol 500mg");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4">
        <div className="flex items-center justify-between px-6 py-4 border-b border-border">
          <h3 className="font-semibold text-foreground">Tambah Stok Obat</h3>
          <button onClick={onClose} className="w-8 h-8 rounded-lg hover:bg-muted flex items-center justify-center transition"><X size={16} /></button>
        </div>
        <div className="px-6 py-5 flex flex-col gap-4">
          <div>
            <label className="text-xs font-semibold text-foreground block mb-1.5">Nama Obat</label>
            <select value={selected} onChange={e => setSelected(e.target.value)}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
              {obatData.map(o => <option key={o.id}>{o.nama}</option>)}
            </select>
          </div>
          <div className="bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-3 flex items-center justify-between">
            <p className="text-xs text-muted-foreground">Stok Saat Ini</p>
            <p className="font-bold text-emerald-700">{obatData.find(o => o.nama === selected)?.stok || 0} unit</p>
          </div>
          {[
            { label: "Jumlah Stok Baru", placeholder: "cth. 50" },
            { label: "Alasan Penambahan", placeholder: "cth. Restock bulanan dari distributor" },
            { label: "Tanggal", placeholder: "", type: "date" },
          ].map(f => (
            <div key={f.label}>
              <label className="text-xs font-semibold text-foreground block mb-1.5">{f.label}</label>
              <input type={f.type || "text"} placeholder={f.placeholder}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
            </div>
          ))}
        </div>
        <div className="flex gap-3 px-6 py-4 border-t border-border">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl border border-border text-sm font-medium text-muted-foreground hover:bg-muted transition">Batal</button>
          <button onClick={onClose} className="flex-1 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 transition shadow-md shadow-blue-200">Simpan</button>
        </div>
      </div>
    </div>
  );
}

function ManajemenStok() {
  const [showModal, setShowModal] = useState(false);
  return (
    <div className="p-6 flex flex-col gap-5">
      {showModal && <TambahStokModal onClose={() => setShowModal(false)} />}
      <div className="flex items-center gap-3">
        <button onClick={() => setShowModal(true)} className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2.5 rounded-xl transition shadow-md shadow-blue-200">
          <Plus size={15} /> Tambah Stok
        </button>
      </div>
      <div className="bg-card rounded-2xl shadow-sm border border-border overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-border">
              {["Nama Obat", "Stok Saat Ini", "Jumlah Perubahan", "Jenis Perubahan", "Tanggal", "Keterangan"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {stokLog.map((s, i) => (
              <tr key={i} className={`border-b border-border last:border-0 hover:bg-slate-50/60 transition ${i % 2 === 0 ? "" : "bg-slate-50/30"}`}>
                <td className="px-4 py-3 font-medium text-foreground">{s.obat}</td>
                <td className="px-4 py-3 font-semibold text-foreground">{s.stokSaatIni}</td>
                <td className="px-4 py-3">
                  <span className={`font-semibold ${s.jumlah > 0 ? "text-emerald-600" : "text-red-500"}`}>
                    {s.jumlah > 0 ? "+" : ""}{s.jumlah}
                  </span>
                </td>
                <td className="px-4 py-3"><StatusBadge status={s.jenis} /></td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{s.tanggal}</td>
                <td className="px-4 py-3 text-muted-foreground text-xs">{s.keterangan}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── LAPORAN ──────────────────────────────────────────────────────────────────

function Laporan() {
  return (
    <div className="p-6 flex flex-col gap-6">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground text-sm mb-1">Grafik Penjualan Bulanan</h3>
          <p className="text-xs text-muted-foreground mb-4">Jan – Jul 2026</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000000}Jt`} />
              <Tooltip formatter={(v: number) => fmt(v)} />
              <Bar dataKey="penjualan" fill="#2563eb" radius={[6, 6, 0, 0]} name="Penjualan" />
              <Bar dataKey="pendapatan" fill="#10b981" radius={[6, 6, 0, 0]} name="Pendapatan" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground text-sm mb-1">Obat Terlaris</h3>
          <p className="text-xs text-muted-foreground mb-4">Berdasarkan volume penjualan</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={[
              { nama: "Paracetamol", terjual: 520 },
              { nama: "Amoxicillin", terjual: 310 },
              { nama: "Ibuprofen", terjual: 280 },
              { nama: "OBH Combi", terjual: 240 },
              { nama: "Metformin", terjual: 190 },
            ]} layout="vertical" barSize={14}>
              <XAxis type="number" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="nama" tick={{ fontSize: 10, fill: "#64748b" }} axisLine={false} tickLine={false} width={80} />
              <Tooltip />
              <Bar dataKey="terjual" fill="#10b981" radius={[0, 6, 6, 0]} name="Terjual" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground text-sm mb-1">Distribusi Kategori Obat</h3>
          <p className="text-xs text-muted-foreground mb-2">Persentase per kategori</p>
          <div className="flex items-center gap-6">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie data={categoryPieData} cx="50%" cy="50%" outerRadius={75} dataKey="value" paddingAngle={3}>
                  {categoryPieData.map((entry, i) => <Cell key={i} fill={entry.color} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-col gap-2">
              {categoryPieData.map(c => (
                <div key={c.name} className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm shrink-0" style={{ background: c.color }} />
                  <span className="text-xs text-muted-foreground">{c.name}</span>
                  <span className="text-xs font-semibold text-foreground ml-auto">{c.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground text-sm mb-1">Grafik Pendapatan</h3>
          <p className="text-xs text-muted-foreground mb-4">Tren pendapatan bulanan</p>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={salesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={v => `${v / 1000000}Jt`} />
              <Tooltip formatter={(v: number) => fmt(v)} />
              <Line type="monotone" dataKey="pendapatan" stroke="#2563eb" strokeWidth={3} dot={{ fill: "#2563eb", r: 4 }} name="Pendapatan" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-card rounded-2xl p-5 shadow-sm border border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-semibold text-foreground text-sm">Daftar Obat Stok Menipis</h3>
            <p className="text-xs text-muted-foreground">Obat yang perlu segera direstok</p>
          </div>
          <button className="flex items-center gap-1.5 text-xs text-blue-600 font-medium hover:underline">
            <Download size={12} /> Export
          </button>
        </div>
        <div className="flex flex-col gap-2">
          {obatData.filter(o => o.status !== "tersedia").map(o => (
            <div key={o.id} className="flex items-center gap-4 p-3 rounded-xl bg-slate-50 border border-border">
              <AlertTriangle size={16} className={o.status === "habis" ? "text-red-500" : "text-amber-500"} />
              <div className="flex-1">
                <p className="text-sm font-medium text-foreground">{o.nama}</p>
                <p className="text-xs text-muted-foreground">{o.kategori} • {o.jenis}</p>
              </div>
              <div className="text-right">
                <p className={`text-sm font-bold ${o.status === "habis" ? "text-red-600" : "text-amber-600"}`}>{o.stok} unit</p>
                <StatusBadge status={o.status} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── PENGATURAN ───────────────────────────────────────────────────────────────

function Pengaturan() {
  return (
    <div className="p-6 max-w-2xl flex flex-col gap-6">
      {[
        {
          title: "Informasi Apotek",
          fields: [
            { label: "Nama Apotek", value: "Apotek PharmaCare" },
            { label: "Alamat", value: "Jl. Sudirman No. 88, Jakarta Pusat" },
            { label: "Telepon", value: "021-12345678" },
            { label: "Email", value: "info@pharmacare.id" },
          ]
        },
        {
          title: "Akun Administrator",
          fields: [
            { label: "Nama Lengkap", value: "Admin Apotek" },
            { label: "Username", value: "admin" },
            { label: "Email", value: "admin@pharmacare.id" },
          ]
        }
      ].map(section => (
        <div key={section.title} className="bg-card rounded-2xl p-6 shadow-sm border border-border">
          <h3 className="font-semibold text-foreground mb-5">{section.title}</h3>
          <div className="flex flex-col gap-4">
            {section.fields.map(f => (
              <div key={f.label}>
                <label className="text-xs font-semibold text-foreground block mb-1.5">{f.label}</label>
                <input defaultValue={f.value}
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-50 border border-border text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition" />
              </div>
            ))}
            <button className="self-start bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-5 py-2.5 rounded-xl transition shadow-md shadow-blue-200">
              Simpan Perubahan
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

// ─── PAGE TITLES ──────────────────────────────────────────────────────────────

const pageMeta: Record<Page, { title: string; subtitle?: string }> = {
  login: { title: "" },
  dashboard: { title: "Dashboard", subtitle: "Ringkasan data apotek hari ini, 1 Juli 2026" },
  obat: { title: "Kelola Obat", subtitle: "Manajemen data obat dan persediaan" },
  kategori: { title: "Kategori Obat", subtitle: "Pengelompokan jenis obat" },
  dokter: { title: "Data Dokter", subtitle: "Daftar dokter yang bekerja sama" },
  pasien: { title: "Data Pasien", subtitle: "Rekam data pasien terdaftar" },
  resep: { title: "Resep Dokter", subtitle: "Daftar resep yang masuk" },
  transaksi: { title: "Transaksi Penjualan", subtitle: "Riwayat transaksi penjualan obat" },
  stok: { title: "Manajemen Stok", subtitle: "Kelola perubahan stok obat" },
  laporan: { title: "Laporan", subtitle: "Analitik dan laporan performa apotek" },
  pengaturan: { title: "Pengaturan", subtitle: "Konfigurasi sistem apotek" },
};

// ─── ROOT ─────────────────────────────────────────────────────────────────────

export default function App() {
  const [page, setPage] = useState<Page>("login");

  if (page === "login") {
    return <LoginPage onLogin={() => setPage("dashboard")} />;
  }

  const meta = pageMeta[page];

  return (
    <div className="flex h-screen overflow-hidden" style={{ fontFamily: "Inter, Poppins, sans-serif" }}>
      <Sidebar page={page} setPage={setPage} onLogout={() => setPage("login")} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <TopBar title={meta.title} subtitle={meta.subtitle} />
        <main className="flex-1 overflow-y-auto">
          {page === "dashboard" && <Dashboard />}
          {page === "obat" && <KelolaObat />}
          {page === "kategori" && <KategoriObat />}
          {page === "dokter" && <PageDokter />}
          {page === "pasien" && <PagePasien />}
          {page === "resep" && <PageResep />}
          {page === "transaksi" && <PageTransaksi />}
          {page === "stok" && <ManajemenStok />}
          {page === "laporan" && <Laporan />}
          {page === "pengaturan" && <Pengaturan />}
        </main>
      </div>
    </div>
  );
}

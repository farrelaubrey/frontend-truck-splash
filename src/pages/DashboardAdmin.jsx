import { SidebarAdmin } from "../components/SidebarAdmin";
import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import api from "../api/axios";
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from "chart.js";
import { Bar } from "react-chartjs-2";
import { Search, TrendingUp, Users, FileText, AlertCircle, ArrowRight } from "lucide-react";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

export default function DashboardAdmin() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/admin/dashboard");
      setDashboard(res.data);
    } catch (err) {
      setError("Gagal memuat data dashboard");
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <div className="flex bg-slate-50 min-h-screen items-center justify-center">Memuat dashboard...</div>;
  if (error) return <div className="flex bg-slate-50 min-h-screen items-center justify-center text-red-500">{error}</div>;

  const totalKategori = dashboard?.kategori?.reduce((sum, item) => sum + Number(item.total), 0) || 0;

  const stats = [
    { label: "Total Penyaluran", val: `Rp ${Number(dashboard?.stats?.total_penyaluran || 0).toLocaleString("id-ID")}`, icon: TrendingUp, color: "bg-emerald-500" },
    { label: "UMKM Aktif", val: Number(dashboard?.stats?.umkm_aktif || 0).toLocaleString("id-ID"), icon: Users, color: "bg-blue-500" },
    { label: "Pengajuan Baru", val: dashboard?.stats?.pengajuan_baru || 0, icon: FileText, color: "bg-orange-500" },
    { label: "Menunggu Bayar", val: dashboard?.stats?.pembayaran_menunggu || 0, icon: AlertCircle, color: "bg-purple-500" },
  ];

  const chartData = {
    labels: dashboard?.grafik_performa?.map((item) => item.kategori_bisnis) || [],
    datasets: [{
      label: "Dana (Rp)",
      data: dashboard?.grafik_performa?.map((item) => Number(item.total_dana)) || [],
      backgroundColor: "#10b981",
      borderRadius: 8,
      barThickness: 40,
    }],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: { grid: { display: false }, ticks: { callback: (val) => `${(val / 1000000).toFixed(0)} Jt` } },
      x: { grid: { display: false } }
    }
  };

  return (
    <div className="flex bg-slate-50 min-h-screen">
      <SidebarAdmin />
      <main className="flex-1 ml-64 p-8">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl font-black text-slate-900">Dashboard Admin</h2>
            <p className="text-sm text-slate-400">Ringkasan performa sistem pinjaman</p>
          </div>
          <div className="flex items-center bg-white px-4 py-2 rounded-2xl border border-slate-200 shadow-sm">
            <Search size={18} className="text-slate-400 mr-2" />
            <input placeholder="Cari data..." className="outline-none text-sm w-64" />
          </div>
        </header>

        <section className="grid grid-cols-4 gap-6 mb-8">
          {stats.map((s, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-start gap-4">
              <div className={`${s.color} p-3 rounded-2xl text-white`}><s.icon size={20} /></div>
              <div>
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{s.label}</p>
                <h4 className="text-xl font-black text-slate-900">{s.val}</h4>
              </div>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-3 gap-6 mb-8">
          <div className="col-span-2 bg-white p-8 rounded-3xl border border-slate-100 shadow-sm h-96">
            <h3 className="font-bold text-slate-900 mb-6">Ringkasan Performa</h3>
            <Bar data={chartData} options={chartOptions} />
          </div>
          <div className="bg-slate-900 p-8 rounded-3xl text-white shadow-lg">
            <h3 className="font-bold mb-6">Distribusi Kategori</h3>
            <div className="space-y-6">
              {dashboard?.kategori?.map((item, i) => {
                const p = totalKategori > 0 ? Math.round((Number(item.total) / totalKategori) * 100) : 0;
                return (
                  <div key={i}>
                    <div className="flex justify-between text-xs font-bold mb-2"><span>{item.kategori_bisnis}</span><span className="text-emerald-400">{p}%</span></div>
                    <div className="w-full bg-slate-800 h-2 rounded-full"><div className="bg-emerald-500 h-full rounded-full" style={{ width: `${p}%` }} /></div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <section className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center">
            <h3 className="font-bold text-slate-900">Antrean Verifikasi</h3>
            {/* Menggunakan path yang sama persis dengan App.jsx (huruf kapital) */}
            <Link to="/VerifikasiPengajuan" className="text-xs font-black text-emerald-600 flex items-center gap-1 hover:underline">
              LIHAT SEMUA <ArrowRight size={14} />
            </Link>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest">
              <tr>
                <th className="px-8 py-4 text-left">Nama Usaha</th>
                <th className="px-8 py-4">Kategori</th>
                <th className="px-8 py-4">Jumlah</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody>
              {dashboard?.antrean?.map((r) => (
                <tr key={r.id_pinjaman} className="border-b border-slate-50 last:border-0 hover:bg-slate-50/50">
                  <td className="px-8 py-5 font-bold">{r.nama_bisnis}</td>
                  <td className="px-8 py-5 text-center"><span className="bg-slate-100 px-3 py-1 rounded-lg">{r.kategori_bisnis}</span></td>
                  <td className="px-8 py-5 text-center font-black">Rp {Number(r.jumlah_pinjaman).toLocaleString()}</td>
                  <td className="px-8 py-5 text-center text-xs font-black text-orange-500">{r.status_pengajuan}</td>
                  <td className="px-8 py-5 text-right">
                    {/* Menggunakan path yang sama persis dengan App.jsx */}
                    <button 
                      onClick={() => navigate(`/VerifikasiPengajuanDetail/${r.id_pinjaman}`)}
                      className="bg-emerald-600 text-white px-4 py-2 rounded-xl text-[10px] font-black hover:bg-emerald-700"
                    >
                      VERIFIKASI
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}
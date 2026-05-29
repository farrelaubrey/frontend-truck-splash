import { useNavigate } from "react-router-dom";
import { SidebarAdmin } from "../components/SidebarAdmin";
import {
  Eye,
  Search,
  Filter,
  Calendar,
  Utensils,
  Truck,
  Store,
  ChevronLeft,
  ChevronRight,
  Edit2
} from "lucide-react";

export default function DataPengguna() {
  const navigate = useNavigate();

  // Data disesuaikan dengan Sektor Usaha baru
  const users = [
    {
      id: 1,
      initials: "AS",
      name: "Ahmad Setiadi",
      email: "ahmadsetiadi@email.com",
      sektor: "Kuliner",
      icon: <Utensils size={14} className="text-orange-500" />,
      status: "Aktif",
      color: "bg-emerald-100 text-emerald-600",
    },
    {
      id: 2,
      initials: "BM",
      name: "Budi Mansyur",
      email: "mansyurbudi@gmail.com",
      sektor: "Jasa",
      icon: <Truck size={14} className="text-blue-500" />,
      status: "Nonaktif",
      color: "bg-blue-100 text-blue-600",
    },
    {
      id: 3,
      initials: "CW",
      name: "Citra Wijaya",
      email: "citrawijayashop@gmail.com",
      sektor: "Warung",
      icon: <Store size={14} className="text-purple-500" />,
      status: "Aktif",
      color: "bg-purple-100 text-purple-600",
    },
  ];

  return (
    <div className="flex min-h-screen bg-white">
      <SidebarAdmin />
      <main className="flex-1 ml-64 p-10">
        {/* HEADER SECTION */}
        <div className="flex justify-between items-start mb-8">
          <h1 className="text-2xl font-bold text-slate-800">Manajemen Data Pengguna</h1>
          
          <div className="relative group">
            <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Cari berdasarkan nama, email, atau ID..."
              className="w-[300px] h-10 bg-slate-50 border border-slate-100 rounded-full pl-11 pr-4 text-xs outline-none focus:ring-2 focus:ring-emerald-500/10 transition-all"
            />
          </div>
        </div>

        {/* STATS CARDS */}
        <div className="grid grid-cols-4 gap-6 mb-10">
          {[
            { label: "TOTAL PEMINJAM", val: "1.284", sub: "↗ +12% Bulan ini", color: "text-emerald-500" },
            { label: "STATUS AKTIF", val: "1.102", sub: "85% Retensi", color: "text-emerald-500" },
            { label: "SEKTOR TERBESAR", val: "Kuliner", sub: "412 UMKM", color: "text-slate-400" },
            { label: "PEMINJAM BARU", val: "45", sub: "Menunggu Verifikasi", color: "text-slate-500 font-medium" },
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-xl border border-slate-50 shadow-sm shadow-slate-100/50">
              <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">{item.label}</p>
              <h2 className="text-3xl font-bold text-slate-800 mb-2">{item.val}</h2>
              <p className={`text-[11px] font-bold ${item.color}`}>{item.sub}</p>
            </div>
          ))}
        </div>

        {/* TOOLBAR */}
        <div className="flex justify-between items-center mb-6">
          <div className="flex gap-3">
            <button className="flex items-center gap-2 border border-slate-200 rounded-lg px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">
              <Filter size={14} /> Filter Sektor
            </button>
            <button className="flex items-center gap-2 border border-slate-200 rounded-lg px-4 py-2.5 text-xs font-bold text-slate-700 hover:bg-slate-50">
              <Calendar size={14} /> Urutkan: Terbaru
            </button>
          </div>
          <button className="text-emerald-600 text-[11px] font-bold hover:underline tracking-tight">
            Unduh Laporan CSV
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="text-slate-400 text-[10px] uppercase font-bold tracking-[0.15em] border-b border-slate-50">
                <th className="py-6 font-bold text-left pl-8">Nama Lengkap</th>
                {/* Kolom Peran telah dihapus sesuai instruksi */}
                <th className="py-6 font-bold text-left">Sektor Usaha</th>
                <th className="py-6 font-bold text-center">Status</th>
                <th className="py-6 font-bold text-center pr-8">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/40 transition-colors">
                  <td className="py-5 pl-8">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-xs ${user.color}`}>
                        {user.initials}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-slate-800 leading-tight">{user.name}</h3>
                        <p className="text-[11px] text-slate-400 mt-0.5">{user.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-5">
                    <div className="flex items-center gap-2 text-xs font-bold text-slate-600">
                      {user.icon}
                      {user.sektor}
                    </div>
                  </td>
                  <td className="py-5">
                    <div className="flex items-center justify-center gap-2">
                      <div className={`w-1.5 h-1.5 rounded-full ${user.status === "Aktif" ? "bg-emerald-500" : "bg-slate-300"}`} />
                      <span className={`text-[11px] font-bold ${user.status === "Aktif" ? "text-emerald-600" : "text-slate-400"}`}>
                        {user.status}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 pr-8">
                    <div className="flex justify-center gap-4">
                      <button className="text-slate-300 hover:text-emerald-500 transition-colors">
                        <Eye size={18} />
                      </button>
                      <button
                        onClick={() => navigate(`/DataPengguna/${user.id}`)}
                        className="text-slate-300 hover:text-emerald-500 transition-colors"
                      >
                        <Edit2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* PAGINATION */}
        <div className="flex justify-between items-center mt-10">
          <p className="text-xs text-slate-400">
            Menampilkan <span className="font-bold text-slate-600">1 - 4</span> dari <span className="font-bold text-slate-600">1.284</span> pengguna
          </p>
          <div className="flex gap-1.5">
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-100 text-slate-400 hover:bg-slate-50">
              <ChevronLeft size={16} />
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg bg-emerald-600 text-white text-xs font-bold shadow-md shadow-emerald-200">
              1
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-100 text-slate-500 text-xs font-bold hover:bg-slate-50">
              2
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-100 text-slate-500 text-xs font-bold hover:bg-slate-50">
              3
            </button>
            <span className="px-1 text-slate-300 self-center text-xs">...</span>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-100 text-slate-500 text-xs font-bold hover:bg-slate-50 px-2">
              321
            </button>
            <button className="w-8 h-8 flex items-center justify-center rounded-lg border border-slate-100 text-slate-400 hover:bg-slate-50">
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}
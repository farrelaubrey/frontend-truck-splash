import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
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
const [users, setUsers] = useState([]);
const [summary, setSummary] = useState({
  total_user: 0,
  aktif: 0,
  nonaktif: 0,
});

useEffect(() => {
  fetchUsers();
}, []);

const fetchUsers = async () => {
  try {
    const res = await api.get("/admin/pengguna");

    console.log(res.data);

    setUsers(res.data.users || []);

    setSummary(
      res.data.summary || {
        total_user: 0,
        aktif: 0,
        nonaktif: 0,
      }
    );
  } catch (error) {
    console.log(error);

    setUsers([]);
  }
};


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
            {
              label: "TOTAL PENGGUNA",
              val: summary.total_user,
              sub: "Seluruh pengguna",
              color: "text-emerald-500",
            },
            {
              label: "STATUS AKTIF",
              val: summary.aktif,
              sub: "Akun aktif",
              color: "text-emerald-500",
            },
            {
              label: "STATUS NONAKTIF",
              val: summary.nonaktif,
              sub: "Akun nonaktif",
              color: "text-slate-500",
            },
            {
              label: "TOTAL DATA",
              val: users.length,
              sub: "Data ditampilkan",
              color: "text-slate-500",
            },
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
<tr
  key={user.id_user}
  className="hover:bg-slate-50/40 transition-colors"
>
  <td className="py-5 pl-8">
    <div>
      <h3 className="text-sm font-bold text-slate-800">
        {user.nama_lengkap}
      </h3>

      <p className="text-[11px] text-slate-400">
        {user.email}
      </p>
    </div>
  </td>

<td className="py-5">
  <span className="text-xs font-bold text-slate-600">
    {user.kategori_bisnis}
  </span>
</td>

  <td className="py-5 text-center">
    <span
      className={`text-[11px] font-bold ${
        user.status_akun === "aktif"
          ? "text-emerald-600"
          : "text-slate-400"
      }`}
    >
      {user.status_akun}
    </span>
  </td>

  <td className="py-5 pr-8">
    <div className="flex justify-center gap-4">
      <button className="text-slate-300 hover:text-emerald-500">
        <Eye size={18} />
      </button>

      <button
        onClick={() =>
          navigate(`/DataPengguna/${user.id_user}`)
        }
        className="text-slate-300 hover:text-emerald-500"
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
  Menampilkan
  <span className="font-bold text-slate-600">
    {" "}1 - {users.length}
  </span>
  {" "}dari{" "}
  <span className="font-bold text-slate-600">
    {summary.total_user}
  </span>
  {" "}pengguna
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
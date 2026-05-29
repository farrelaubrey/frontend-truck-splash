import { useNavigate } from "react-router-dom";
import { SidebarAdmin } from "../components/SidebarAdmin";
import { ArrowLeft, Save } from "lucide-react";

export default function DataPenggunaEdit() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* SIDEBAR */}
      <SidebarAdmin />

      {/* CONTENT - ml-64 agar tidak tertutup sidebar */}
      <div className="flex-1 ml-64 p-10">
        
        {/* HEADER */}
        <div className="flex justify-between items-start mb-10">
          <div className="flex items-start gap-6">
            {/* BACK: Disesuaikan dengan App.jsx -> /DataPengguna/1 */}
            <button
              onClick={() => navigate("/DataPengguna/1")}
              className="w-12 h-12 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50 transition shadow-sm"
            >
              <ArrowLeft className="text-slate-600" />
            </button>

            <div>
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                  Ubah Data Profil
                </h1>
                <span className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  Ahmad Setiadi
                </span>
              </div>
              <p className="text-slate-400 font-medium">
                User ID: <span className="text-slate-600 font-bold">FF-2023-08942</span>
              </p>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="flex gap-4">
            {/* BATAL: Kembali ke halaman detail */}
            <button
              onClick={() => navigate("/DataPengguna/1")}
              className="h-14 px-8 rounded-2xl border border-slate-200 bg-white font-black text-sm text-slate-500 hover:bg-slate-50 transition shadow-sm"
            >
              Batal
            </button>

            <button 
              onClick={() => navigate("/DataPengguna/1")}
              className="h-14 px-8 rounded-2xl bg-emerald-600 text-white font-black text-sm flex items-center gap-3 hover:bg-emerald-700 transition shadow-lg shadow-emerald-100"
            >
              <Save size={18} />
              Simpan Perubahan
            </button>
          </div>
        </div>

        {/* FORM CARD */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-12 shadow-sm">
          <h2 className="text-3xl font-black text-slate-900 mb-10 tracking-tight">
            Informasi Pribadi & Bisnis
          </h2>

          <div className="grid grid-cols-2 gap-10 mb-10">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-3 ml-1">
                Nama Lengkap
              </label>
              <input
                type="text"
                defaultValue="Ahmad Setiadi"
                className="w-full h-16 border border-slate-200 rounded-2xl px-6 font-bold text-slate-700 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all bg-slate-50/30"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-3 ml-1">
                Alamat Email
              </label>
              <input
                type="email"
                defaultValue="ahmad.setiadi@email.com"
                className="w-full h-16 border border-slate-200 rounded-2xl px-6 font-bold text-slate-700 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all bg-slate-50/30"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-3 ml-1">
                Nomor Telepon
              </label>
              <input
                type="text"
                defaultValue="+62 812-3456-7890"
                className="w-full h-16 border border-slate-200 rounded-2xl px-6 font-bold text-slate-700 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all bg-slate-50/30"
              />
            </div>

            <div>
              <label className="block text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-3 ml-1">
                Nama Bisnis
              </label>
              <input
                type="text"
                defaultValue="Warung Berkah"
                className="w-full h-16 border border-slate-200 rounded-2xl px-6 font-bold text-slate-700 outline-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all bg-slate-50/30"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-3 ml-1">
              Alamat Bisnis
            </label>
            <textarea
              defaultValue="Jl. Kebon Sirih No.12 Menteng Jakarta Pusat"
              className="w-full h-44 border border-slate-200 rounded-[2rem] p-7 font-bold text-slate-700 outline-none resize-none focus:ring-4 focus:ring-emerald-500/5 focus:border-emerald-500 transition-all bg-slate-50/30"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
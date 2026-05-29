import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { SidebarAdmin } from "../components/SidebarAdmin";
import { ArrowLeft, Pencil, Ban, MoreVertical } from "lucide-react";

export default function DataPenggunaDetail() {
  const navigate = useNavigate();
  const [showModal, setShowModal] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      {/* SIDEBAR - Pastikan komponen ini memiliki z-index yang cukup jika fixed */}
      <SidebarAdmin />

      {/* 
         PERBAIKAN: Tambahkan ml-64 (atau lebar sidebar Anda) 
         agar konten tidak tertutup oleh sidebar yang bersifat fixed.
      */}
      <div className="flex-1 ml-64 p-10 relative">
        
        {/* HEADER */}
        <div className="flex justify-between items-start mb-10">
          {/* LEFT */}
          <div className="flex items-start gap-6">
            <button
              onClick={() => navigate("/DataPengguna")}
              className="w-12 h-12 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50 transition shadow-sm"
            >
              <ArrowLeft size={20} className="text-slate-600" />
            </button>

            <div>
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-5xl font-black text-slate-900 tracking-tight">
                  Ahmad Setiadi
                </h1>
                <span className="bg-green-100 text-green-700 px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">
                  Aktif
                </span>
              </div>
              <p className="text-slate-400 font-medium tracking-wide">
                User ID: <span className="text-slate-600">FF-2023-08942</span>
              </p>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex gap-4">
            <button
              onClick={() => navigate("/DataPengguna/1/edit")}
              className="px-8 py-4 rounded-2xl border border-slate-200 bg-white font-black text-sm flex items-center gap-3 hover:bg-slate-50 transition shadow-sm text-slate-700"
            >
              <Pencil size={18} />
              Ubah Data
            </button>

            <button
              onClick={() => setShowModal(true)}
              className="px-8 py-4 rounded-2xl bg-red-600 text-white font-black text-sm flex items-center gap-3 hover:bg-red-700 transition shadow-md"
            >
              <Ban size={18} />
              Bekukan Akun
            </button>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 text-[10px] uppercase text-slate-400 font-black tracking-[0.15em]">
                <th className="py-6 px-10">Tanggal</th>
                <th>ID Pinjaman</th>
                <th>Jumlah</th>
                <th>Tenor</th>
                <th>Status</th>
                <th className="px-10 text-right"></th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-50">
              <tr className="group hover:bg-slate-50/30 transition-colors cursor-default">
                <td className="py-7 px-10 text-slate-500 font-medium">12 Aug 2023</td>
                <td className="font-bold text-slate-800">#LN-008241</td>
                <td className="font-black text-slate-900 text-lg">Rp 15.000.000</td>
                <td className="text-slate-600 font-bold">12 Bulan</td>
                <td>
                  <span className="bg-green-100 text-green-700 px-3 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-tighter">
                    Aktif
                  </span>
                </td>
                <td className="px-10 text-right">
                  <button
                    className="p-2.5 rounded-xl hover:bg-slate-100 transition-all text-slate-300 hover:text-slate-600"
                  >
                    <MoreVertical size={20} />
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* MODAL PEMBEKUAN */}
        {showModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-[100]">
            <div className="bg-white w-[500px] rounded-[3rem] overflow-hidden shadow-2xl animate-in fade-in zoom-in duration-300">
              <div className="p-12 text-center">
                <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center mx-auto mb-8">
                  <Ban className="text-red-600" size={40} />
                </div>

                <h2 className="text-3xl font-black text-slate-900 mb-4 leading-tight">
                  Bekukan Akun <br/> Ahmad Setiadi?
                </h2>

                <p className="text-slate-500 font-medium mb-10 leading-relaxed px-4">
                  Pengguna tidak akan bisa login atau mengajukan pinjaman sampai status dipulihkan secara manual oleh Admin.
                </p>

                <div className="text-left mb-10">
                  <label className="block text-[10px] uppercase tracking-[0.2em] font-black text-slate-400 mb-3 ml-2">
                    Alasan Pembekuan
                  </label>
                  <select className="w-full h-16 rounded-2xl border border-slate-200 bg-slate-50/50 px-6 font-bold text-slate-700 outline-none focus:ring-2 focus:ring-red-500/20 focus:border-red-500 transition-all appearance-none cursor-pointer">
                    <option>Pilih alasan...</option>
                    <option>Pelanggaran Sistem</option>
                    <option>Dokumen Tidak Valid</option>
                    <option>Kecurigaan Penipuan</option>
                  </select>
                </div>
                
                <div className="flex flex-col gap-4">
                  <button className="h-16 rounded-2xl bg-red-600 text-white font-black hover:bg-red-700 transition shadow-lg shadow-red-200">
                    Ya, Bekukan Akun
                  </button>
                  <button
                    onClick={() => setShowModal(false)}
                    className="h-16 rounded-2xl bg-white border border-slate-200 text-slate-400 font-black hover:bg-slate-50 transition"
                  >
                    Batalkan
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
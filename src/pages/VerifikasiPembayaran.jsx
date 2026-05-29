import { useState } from "react";
import { SidebarAdmin } from "../components/SidebarAdmin";
import { Search, Check, X, FileText, Eye } from "lucide-react";

export default function VerifikasiPembayaran() {
  const [daftarPembayaran, setDaftarPembayaran] = useState([
    {
      idTransaksi: "#TX-2026051501",
      namaPeminjam: "Budi Santoso",
      jumlahBayar: "Rp 1.500.000",
      tanggalBayar: "15 Mei 2026",
      bankTujuan: "BANK MANDIRI",
      urlBukti: "/bukti-transfer-budi.png",
      initials: "BS",
      color: "bg-slate-900 text-white"
    }
  ]);

  const [modalBukti, setModalBukti] = useState({ isOpen: false, url: "" });
  const [modalTolak, setModalTolak] = useState({ isOpen: false, idTx: "", alasan: "" });

  const handleTerima = (idTx) => {
    alert(`Transaksi ${idTx} BERHASIL dikonfirmasi. Sisa tagihan berkurang dan limit otomatis bertambah!`);
    setDaftarPembayaran(daftarPembayaran.filter(item => item.idTransaksi !== idTx));
  };

  const handleTolakSubmit = (e) => {
    e.preventDefault();
    alert(`Transaksi ${modalTolak.idTx} DITOLAK dengan alasan: "${modalTolak.alasan}"`);
    setDaftarPembayaran(daftarPembayaran.filter(item => item.idTransaksi !== modalTolak.idTx));
    setModalTolak({ isOpen: false, idTx: "", alasan: "" });
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <SidebarAdmin />
      
      <main className="flex-1 ml-64 p-10">
        {/* HEADER SECTION */}
        <header className="flex justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-black text-[#0f172a] tracking-tight">Verifikasi Pembayaran</h2>
            <p className="text-slate-400 text-sm font-bold uppercase tracking-[0.2em] mt-1">Konfirmasi bukti transfer mitra UMKM</p>
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input type="text" placeholder="Cari ID Transaksi..." className="bg-white border border-slate-200 rounded-2xl pl-12 pr-6 py-4 text-sm w-80 outline-none focus:ring-4 focus:ring-emerald-500/5 transition-all shadow-sm" />
          </div>
        </header>

        {/* TABEL DATA VERIFIKASI */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
          {daftarPembayaran.length > 0 ? (
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Mitra / ID</th>
                  <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Nominal</th>
                  <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Bank Tujuan</th>
                  <th className="px-8 py-6 text-left text-[10px] font-black text-slate-400 uppercase tracking-widest">Bukti Transfer</th>
                  <th className="px-8 py-6 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest">Aksi Manajemen</th>
                </tr>
              </thead>
              <tbody>
                {daftarPembayaran.map((item, idx) => (
                  <tr key={idx} className="border-b border-slate-50 hover:bg-slate-50/30 transition-colors">
                    <td className="px-8 py-8">
                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-2xl ${item.color} flex items-center justify-center font-black text-sm shadow-sm`}>{item.initials}</div>
                        <div>
                          <p className="text-sm font-black text-[#0f172a]">{item.namaPeminjam}</p>
                          <p className="text-[10px] text-slate-400 font-bold tracking-tight">{item.idTransaksi}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-8">
                      <p className="text-sm font-black text-slate-800">{item.jumlahBayar}</p>
                      <p className="text-[10px] text-slate-400 font-bold">{item.tanggalBayar}</p>
                    </td>
                    <td className="px-8 py-8">
                      {/* Menampilkan Bank Opsi Pilihan */}
                      <span className="text-[10px] font-black bg-blue-50 text-blue-700 px-3 py-1.5 rounded-lg border border-blue-100 tracking-wider">
                        {item.bankTujuan}
                      </span>
                    </td>
                    <td className="px-8 py-8">
                      <button 
                        onClick={() => setModalBukti({ isOpen: true, url: item.urlBukti })}
                        className="flex items-center gap-2 bg-emerald-50 hover:bg-emerald-100 border border-emerald-100/50 px-4 py-2.5 rounded-xl transition-all group"
                      >
                        <FileText size={14} className="text-emerald-600" />
                        <span className="text-[11px] font-black text-emerald-700">Lihat Lampiran</span>
                        <Eye size={12} className="text-emerald-400 group-hover:text-emerald-600 transition-colors" />
                      </button>
                    </td>
                    <td className="px-8 py-8">
                      <div className="flex items-center justify-center gap-3">
                        {/* TOMBOL TOLAK */}
                        <button 
                          onClick={() => setModalTolak({ isOpen: true, idTx: item.idTransaksi, alasan: "" })}
                          className="bg-rose-50 hover:bg-rose-100 text-rose-600 border border-rose-100 p-3 px-4 rounded-xl transition-all flex items-center justify-center gap-1.5 font-black text-[10px] uppercase tracking-wider"
                        >
                          <X size={14} /> Tolak
                        </button>
                        
                        {/* TOMBOL TERIMA */}
                        <button 
                          onClick={() => handleTerima(item.idTransaksi)}
                          className="bg-[#10B981] hover:bg-[#059669] text-white p-3 px-5 rounded-xl transition-all shadow-md shadow-emerald-100 flex items-center justify-center gap-1.5 font-black text-[10px] uppercase tracking-wider"
                        >
                          <Check size={14} /> Terima & Kurangi Tagihan
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          ) : (
            <div className="p-16 text-center">
              <p className="text-slate-400 font-bold text-sm uppercase tracking-widest">Semua pembayaran telah diverifikasi ✨</p>
            </div>
          )}
        </div>

        {/* MODAL 1: PREVIEW LAMPIRAN */}
        {modalBukti.isOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white rounded-[2rem] max-w-md w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-150">
              <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-100">
                <h3 className="font-black text-[#0f172a] text-sm uppercase tracking-wider">Preview Bukti Transfer</h3>
                <button onClick={() => setModalBukti({ isOpen: false, url: "" })} className="text-slate-400 hover:text-slate-600 text-xs font-black bg-slate-50 p-1.5 rounded-full">✕</button>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl overflow-hidden h-72 flex items-center justify-center text-center p-4">
                <div className="text-slate-400">
                  <FileText size={48} className="mx-auto mb-2 text-emerald-500" />
                  <p className="text-xs font-black text-slate-700">File: {modalBukti.url}</p>
                  <p className="text-[10px] mt-1 font-medium">Bukti Transfer Resmi Mandiri <br />a.n Budi Santoso - Rp 1.500.000</p>
                </div>
              </div>
              <button onClick={() => setModalBukti({ isOpen: false, url: "" })} className="w-full mt-4 bg-slate-900 hover:bg-slate-800 text-white py-3 rounded-xl font-black text-xs uppercase tracking-widest">
                Selesai Memeriksa
              </button>
            </div>
          </div>
        )}

        {/* MODAL 2: ALASAN PENOLAKAN */}
        {modalTolak.isOpen && (
          <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <form onSubmit={handleTolakSubmit} className="bg-white rounded-[2rem] max-w-sm w-full p-6 shadow-2xl relative animate-in zoom-in-95 duration-150">
              <h3 className="font-black text-[#0f172a] text-base tracking-tight mb-1">Tolak Bukti Pembayaran</h3>
              <p className="text-[11px] text-slate-400 font-medium mb-4">Berikan alasan penolakan agar sistem mengirim notifikasi ke mitra.</p>
              
              <textarea 
                required
                placeholder="Contoh: Bukti transfer blur atau nominal tidak sesuai..." 
                value={modalTolak.alasan}
                onChange={(e) => setModalTolak({ ...modalTolak, alasan: e.target.value })}
                className="w-full border border-slate-200 rounded-xl p-4 text-xs h-24 outline-none focus:border-rose-500/50 focus:ring-4 focus:ring-rose-500/5 resize-none font-medium"
              />

              <div className="flex gap-3 mt-4">
                <button type="button" onClick={() => setModalTolak({ isOpen: false, idTx: "", alasan: "" })} className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-600 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all">
                  Batal
                </button>
                <button type="submit" className="flex-1 bg-rose-500 hover:bg-rose-600 text-white py-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all shadow-md shadow-rose-100">
                  Kirim & Tolak
                </button>
              </div>
            </form>
          </div>
        )}

      </main>
    </div>
  );
}
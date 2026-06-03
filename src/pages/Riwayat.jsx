import { useState, useEffect } from "react";
import { Sidebar } from "../components/Sidebar";
import api from "../api/axios"; // Pastikan path ke axios instance Anda benar

export default function Riwayat() {
  const [transaksi, setTransaksi] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchRiwayat();
  }, []);

  const fetchRiwayat = async () => {
    try {
      // Pastikan endpoint ini mengarah ke route yang mengembalikan data dari tabel riwayat_aktivitas
      const response = await api.get("/riwayat-transaksi");
      setTransaksi(response.data.data);
    } catch (error) {
      console.error("Gagal mengambil data riwayat:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {/* HEADER SECTION */}
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-1.5 h-10 bg-[#0f172a] rounded-full shadow-sm"></div>
            <div>
              <h2 className="text-2xl font-black text-[#0f172a] tracking-tight">Riwayat Transaksi</h2>
              <p className="text-slate-400 font-medium text-[11px] mt-0.5 uppercase tracking-wider">Laporan arus kas & aktivitas peminjaman</p>
            </div>
          </div>
        </div>

        {/* TABLE SECTION */}
        <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-slate-100">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Tanggal</th>
                <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Deskripsi</th>
                <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Kategori</th>
                <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Jumlah</th>
                <th className="p-5 text-[9px] font-black text-slate-400 uppercase tracking-widest">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {loading ? (
                <tr><td colSpan="5" className="p-10 text-center text-xs font-bold text-slate-400">Memuat data...</td></tr>
              ) : transaksi.length > 0 ? (
                transaksi.map((trx) => (
                  <tr key={trx.id} className="hover:bg-slate-50/30 transition-colors">
                    <td className="p-5">
                      <p className="font-black text-[#0f172a] text-xs">{new Date(trx.created_at).toLocaleDateString('id-ID')}</p>
                      <p className="text-[9px] text-slate-400 font-bold mt-0.5 uppercase">{new Date(trx.created_at).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB</p>
                    </td>
                    <td className="p-5">
                      <p className="font-bold text-[#0f172a] text-xs leading-tight">{trx.keterangan}</p>
                      <p className="text-[9px] text-slate-400 font-black mt-0.5">#{trx.id_referensi}</p>
                    </td>
                    <td className="p-5">
                      <span className={`text-[9px] font-black px-2.5 py-1 rounded-lg uppercase ${
                        trx.tipe_aktivitas === 'Repayment' ? 'bg-blue-50 text-blue-600' : 
                        trx.tipe_aktivitas === 'Disbursement' ? 'bg-green-50 text-green-600' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {trx.tipe_aktivitas}
                      </span>
                    </td>
                    <td className={`p-5 font-black text-sm ${trx.tipe_aktivitas === 'Disbursement' ? 'text-green-600' : 'text-[#0f172a]'}`}>
                      {trx.tipe_aktivitas === 'Disbursement' ? '+' : '-'} Rp {parseInt(trx.nominal).toLocaleString('id-ID')}
                    </td>
                    <td className="p-5">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg border bg-green-50 border-green-100 text-green-600">
                        <span className="w-1.5 h-1.5 rounded-full bg-green-500"></span>
                        <span className="text-[9px] font-black uppercase tracking-wider">{trx.status}</span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr><td colSpan="5" className="p-10 text-center text-xs font-bold text-slate-400">Tidak ada riwayat transaksi.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
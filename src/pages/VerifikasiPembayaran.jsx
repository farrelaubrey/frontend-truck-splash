import { useState, useEffect } from "react";
import { SidebarAdmin } from "../components/SidebarAdmin";
import { Search, Check, X, Eye, AlertCircle } from "lucide-react";
import api from "../api/axios";

export default function VerifikasiPembayaran() {
  const [daftarPembayaran, setDaftarPembayaran] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalBukti, setModalBukti] = useState({ isOpen: false, url: "" });
  const [modalTolak, setModalTolak] = useState({ isOpen: false, id: "", alasan: "" });

  // Base URL untuk mengakses storage Laravel
  const BASE_URL = "http://localhost:8000/storage/";

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await api.get("/admin/pembayaran/list"); 
      setDaftarPembayaran(response.data);
    } catch (error) {
      console.error("Gagal mengambil data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleProses = async (id, action) => {
    try {
      await api.post(`/admin/pembayaran/proses/${id}`, { action });
      // Setelah sukses, ambil data terbaru agar progress di sisi user nanti berubah
      await fetchData(); 
      if (modalTolak.isOpen) setModalTolak({ isOpen: false, id: "", alasan: "" });
    } catch (error) {
      alert("Gagal memproses pembayaran");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F1F5F9]">
      <SidebarAdmin />
      <main className="flex-1 ml-64 p-8">
        <div className="mb-8">
          <h2 className="text-2xl font-extrabold text-slate-900">Verifikasi Pembayaran</h2>
          <p className="text-slate-500 text-sm">Konfirmasi pembayaran mitra yang masuk.</p>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          {loading ? (
            <p className="p-10 text-center">Memuat...</p>
          ) : daftarPembayaran.length === 0 ? (
            <p className="p-10 text-center text-slate-500">Tidak ada bukti transfer yang perlu diverifikasi.</p>
          ) : (
            <table className="w-full">
              <thead className="bg-slate-50 border-b border-slate-100">
                <tr>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase">ID Tagihan</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase">Nominal</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase">Tujuan</th>
                  <th className="px-6 py-4 text-left text-[11px] font-bold text-slate-500 uppercase">Lampiran</th>
                  <th className="px-6 py-4 text-right text-[11px] font-bold text-slate-500 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {daftarPembayaran.map((item) => (
                  <tr key={item.id_tagihan} className="hover:bg-slate-50">
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-slate-900">{item.id_tagihan}</p>
                      <p className="text-[10px] text-slate-400">Status: {item.status_pembayaran}</p>
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm font-bold text-slate-900">Rp {parseInt(item.nominal_transfer || 0).toLocaleString()}</p>
                    </td>
                    <td className="px-6 py-5">
                      <span className="text-[10px] font-bold text-slate-600 bg-slate-100 px-2 py-1 rounded uppercase">
                        {item.rekening_tujuan || "-"}
                      </span>
                    </td>
                    <td className="px-6 py-5">
                      <button 
                        onClick={() => setModalBukti({ isOpen: true, url: item.bukti_transfer })}
                        className="text-indigo-600 font-bold text-xs flex items-center gap-1"
                      >
                        <Eye size={16} /> Lihat Bukti
                      </button>
                    </td>
                    <td className="px-6 py-5 text-right flex justify-end gap-2">
                      <button onClick={() => setModalTolak({ isOpen: true, id: item.id_tagihan })} className="p-2 text-red-500 hover:bg-red-50 rounded-lg"><X size={18} /></button>
                      <button onClick={() => handleProses(item.id_tagihan, 'setujui')} className="bg-emerald-600 text-white px-4 py-2 rounded-lg font-bold text-xs hover:bg-emerald-700">Setujui</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

        {/* Modal Bukti */}
        {modalBukti.isOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4" onClick={() => setModalBukti({ isOpen: false, url: "" })}>
            <div className="bg-white p-2 rounded-2xl max-w-lg w-full" onClick={e => e.stopPropagation()}>
              <img src={`${BASE_URL}${modalBukti.url}`} alt="Bukti Transfer" className="w-full rounded-xl" />
            </div>
          </div>
        )}

        {/* Modal Tolak */}
        {modalTolak.isOpen && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white p-6 rounded-2xl max-w-sm w-full">
              <h3 className="font-bold mb-4">Tolak Pembayaran?</h3>
              <p className="text-sm text-slate-500 mb-6">Tindakan ini akan menghapus bukti transfer dan mengembalikan status ke Belum Bayar.</p>
              <button onClick={() => handleProses(modalTolak.id, 'tolak')} className="w-full bg-red-600 text-white py-2 rounded-xl font-bold">Konfirmasi Penolakan</button>
              <button onClick={() => setModalTolak({ isOpen: false, id: "" })} className="w-full mt-2 py-2 text-slate-500 font-bold">Batal</button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
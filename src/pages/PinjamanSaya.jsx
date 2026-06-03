import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, ArrowRight } from "lucide-react";
import api from "../api/axios";
import { Sidebar } from "../components/Sidebar";
import PinjamanSayaPopUp from "../components/PinjamanSayaPopUp";

export default function PinjamanSaya() {
  const navigate = useNavigate();
  const [isPopUpOpen, setIsPopUpOpen] = useState(false);
  const [selectedPinjaman, setSelectedPinjaman] = useState(null);
  const [pinjamanAktif, setPinjamanAktif] = useState([]);
  const [statusPengajuan, setStatusPengajuan] = useState([]);
  const [loading, setLoading] = useState(true);

  const handleBukaPopUp = (item) => {
    setSelectedPinjaman(item);
    setIsPopUpOpen(true);
  };

  useEffect(() => {
    getDataPinjaman();
  }, []);

  const getDataPinjaman = async () => {
    setLoading(true);
    try {
      const response = await api.get("/pinjaman-saya");
      setPinjamanAktif(response.data.pinjaman_aktif || []);
      setStatusPengajuan(response.data.status_pengajuan || []);
    } catch (error) {
      console.error(error);
      alert("Gagal mengambil data pinjaman");
    } finally {
      setLoading(false);
    }
  };

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number || 0);
  };

  const totalPinjamanAktif = pinjamanAktif.reduce(
    (total, item) => total + Number(item.jumlah_pinjaman || 0),
    0
  );

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto">
        {/* HEADER */}
        <header className="mb-8 bg-[#0F172A] rounded-2xl overflow-hidden flex relative shadow-lg">
          <div className="flex-1 p-10 z-10">
            <span className="text-green-400 font-bold text-[10px] tracking-widest uppercase mb-3 block">Profil Peminjam</span>
            <h2 className="text-3xl font-black text-white mb-3 tracking-tight leading-tight">Kelola Pertumbuhan Bisnis Anda</h2>
            <p className="text-slate-400 max-w-sm text-sm leading-relaxed mb-8 font-medium">Pantau status pinjaman aktif dan progres pengajuan modal usaha Anda secara real-time.</p>
            <div className="flex gap-6">
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl backdrop-blur-md min-w-[180px]">
                <p className="text-slate-400 text-[9px] uppercase font-black tracking-widest mb-1">Total Pinjaman Aktif</p>
                <h4 className="text-xl font-black text-white tracking-tight">{formatRupiah(totalPinjamanAktif)}</h4>
              </div>
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl backdrop-blur-md min-w-[180px]">
                <p className="text-green-400/80 text-[9px] uppercase font-black tracking-widest mb-1">Total Pengajuan</p>
                <h4 className="text-xl font-black text-green-400 tracking-tight">{statusPengajuan.length}</h4>
              </div>
            </div>
          </div>
          <div className="w-1/3 relative hidden lg:block">
            <img src="/pinjamansayafoto.png" alt="Pinjaman" className="absolute inset-0 w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0F172A]"></div>
          </div>
        </header>

        {loading ? (
          <div className="bg-white rounded-2xl p-10 text-center font-bold text-slate-400">Loading...</div>
        ) : (
          <>
            <section className="mb-10">
              <div className="mb-6">
                <h3 className="text-2xl font-black text-[#0f172a] tracking-tight">Pinjaman Aktif</h3>
              </div>

              <div className="grid grid-cols-2 gap-6">
                {pinjamanAktif.map((item) => {
                  const progress = item.progress_persen ?? 0;
                  const tagihanSemua = item.tagihan || [];
                  const lunasCount = tagihanSemua.filter(t => t.status_pembayaran === 'Lunas').length;
                  const nextTagihan = tagihanSemua.find(t => t.status_pembayaran !== 'Lunas') || (tagihanSemua.length > 0 ? tagihanSemua[tagihanSemua.length - 1] : {});
                  
                  return (
                    <div key={item.id_pinjaman} className="bg-white p-7 rounded-2xl border border-slate-100 shadow-md">
                      {item.status_pembayaran === 'Ditolak' && (
                        <div className="bg-rose-50 border border-rose-100 p-4 rounded-xl mb-6">
                          <p className="text-[10px] font-black text-rose-600 uppercase flex items-center gap-1"><AlertCircle size={12}/> Pembayaran Ditolak</p>
                          <p className="text-[11px] text-rose-800 mt-1 italic">"{item.catatan_admin}"</p>
                        </div>
                      )}

                      <div className="flex justify-between items-start mb-6">
                        <div>
                          <h4 className="font-black text-[#0f172a] text-lg">{item.nama_bisnis}</h4>
                          <p className="text-xs text-slate-400 font-medium">{item.kategori_bisnis}</p>
                        </div>
                        <span className="bg-green-100 text-green-700 text-[9px] px-3 py-1 rounded-lg font-black tracking-widest">AKTIF</span>
                      </div>

                      <div className="mb-6">
                        <div className="flex justify-between text-[10px] font-black mb-2">
                          <span className="text-slate-400 uppercase">Progres</span>
                          <span className="text-green-600">{progress}%</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-green-500 h-full rounded-full" style={{ width: `${progress}%` }}></div>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                          <p className="text-[9px] text-slate-400 font-black uppercase mb-1">Cicilan</p>
                          <p className="font-bold text-xs text-[#0f172a]">{lunasCount} / {item.tenor} Bln</p>
                        </div>
                        <div className="bg-rose-50 p-3 rounded-xl border border-rose-100">
                          <p className="text-[9px] text-rose-400 font-black uppercase mb-1">Tempo</p>
                          <p className="font-black text-xs text-rose-600">{nextTagihan.jatuh_tempo ?? "-"}</p>
                        </div>
                      </div>

                      <button
                        onClick={() => handleBukaPopUp(item)}
                        className={`w-full py-3.5 rounded-xl font-black text-xs transition-all ${item.status_pembayaran === 'Ditolak' ? 'bg-rose-600 text-white' : 'bg-[#0f172a] text-white'}`}
                      >
                        {item.status_pembayaran === 'Ditolak' ? 'Kirim Ulang Bukti' : 'Bayar Sekarang'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </section>

            <section className="pb-8">
              <h3 className="text-2xl font-black text-[#0f172a] mb-6">Status Pengajuan</h3>
              <div className="space-y-3">
                {statusPengajuan.map((item) => (
                  <div key={item.id_pinjaman} className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between">
                    <div>
                    <h5 className="font-black text-[#0f172a] text-sm">{item.nama_bisnis}</h5>
                    <p className="text-[9px] text-slate-400 font-bold uppercase">{item.id_pinjaman}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="bg-blue-50 text-blue-600 text-[9px] px-3 py-1.5 rounded-lg font-black uppercase">{item.status_pengajuan}</span>
                      <button onClick={() => navigate(`/status-pengajuan/${item.id_pinjaman}`)} className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50"><ArrowRight size={16} /></button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}
        
        <PinjamanSayaPopUp 
          isOpen={isPopUpOpen} 
          onClose={() => setIsPopUpOpen(false)} 
          pinjamanData={selectedPinjaman} 
          onPaymentSubmit={() => getDataPinjaman()} 
        />
      </main>
    </div>
  );
}
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";
import { Sidebar } from "../components/Sidebar";
import PinjamanSayaPopUp from "../components/PinjamanSayaPopUp";

export default function PinjamanSaya() {
  const navigate = useNavigate();

  // =========================
  // POPUP
  // =========================
  const [isPopUpOpen, setIsPopUpOpen] = useState(false);
  const [selectedIdPengajuan, setSelectedIdPengajuan] =
    useState("");

  // =========================
  // DATA API
  // =========================
  const [pinjamanAktif, setPinjamanAktif] = useState([]);
  const [statusPengajuan, setStatusPengajuan] =
    useState([]);

  const [loading, setLoading] = useState(true);

  // =========================
  // OPEN POPUP
  // =========================
  const handleBukaPopUp = (idPengajuan) => {
    setSelectedIdPengajuan(idPengajuan);
    setIsPopUpOpen(true);
  };

  // =========================
  // GET DATA
  // =========================
  useEffect(() => {
    getDataPinjaman();
  }, []);

  const getDataPinjaman = async () => {
    try {
      const response = await api.get(
        "/api/pinjaman-saya",
      );

      setPinjamanAktif(
        response.data.pinjaman_aktif || []
      );

      setStatusPengajuan(
        response.data.status_pengajuan || []
      );
    } catch (error) {
      console.error(error);

      alert("Gagal mengambil data pinjaman");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // FORMAT RUPIAH
  // =========================
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number || 0);
  };

  // =========================
  // TOTAL
  // =========================
  const totalPinjamanAktif = pinjamanAktif.reduce(
    (total, item) =>
      total + Number(item.jumlah_pinjaman || 0),
    0
  );

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 p-8 overflow-y-auto">

        {/* HEADER */}
        <header className="mb-8 bg-[#0F172A] rounded-2xl overflow-hidden flex relative shadow-lg">
          <div className="flex-1 p-10 z-10">
            <span className="text-green-400 font-bold text-[10px] tracking-widest uppercase mb-3 block">
              Profil Peminjam
            </span>

            <h2 className="text-3xl font-black text-white mb-3 tracking-tight leading-tight">
              Kelola Pertumbuhan Bisnis Anda
            </h2>

            <p className="text-slate-400 max-w-sm text-sm leading-relaxed mb-8 font-medium">
              Pantau status pinjaman aktif dan progres
              pengajuan modal usaha Anda secara real-time.
            </p>

            <div className="flex gap-6">

              {/* TOTAL PINJAMAN */}
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl backdrop-blur-md min-w-[180px]">
                <p className="text-slate-400 text-[9px] uppercase font-black tracking-widest mb-1">
                  Total Pinjaman Aktif
                </p>

                <h4 className="text-xl font-black text-white tracking-tight">
                  {formatRupiah(totalPinjamanAktif)}
                </h4>
              </div>

              {/* TOTAL STATUS */}
              <div className="bg-white/5 border border-white/10 p-5 rounded-xl backdrop-blur-md min-w-[180px]">
                <p className="text-green-400/80 text-[9px] uppercase font-black tracking-widest mb-1">
                  Total Pengajuan
                </p>

                <h4 className="text-xl font-black text-green-400 tracking-tight">
                  {statusPengajuan.length}
                </h4>
              </div>
            </div>
          </div>

          <div className="w-1/3 relative hidden lg:block">
            <img
              src="/pinjamansayafoto.png"
              alt="Pinjaman"
              className="absolute inset-0 w-full h-full object-cover opacity-50"
            />

            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#0F172A]"></div>
          </div>
        </header>

        {/* LOADING */}
        {loading && (
          <div className="bg-white rounded-2xl p-10 text-center font-bold text-slate-400">
            Loading...
          </div>
        )}

        {/* PINJAMAN AKTIF */}
        {!loading && (
          <>
            <section className="mb-10">

              <div className="mb-6">
                <h3 className="text-2xl font-black text-[#0f172a] tracking-tight">
                  Pinjaman Aktif
                </h3>

                <p className="text-slate-400 text-xs font-medium mt-1">
                  Klik bayar sekarang untuk mengunggah
                  bukti transfer cicilan Anda.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6">

                {pinjamanAktif.length === 0 && (
                  <div className="bg-white p-10 rounded-2xl border border-slate-100 text-center col-span-2">
                    <p className="font-bold text-slate-400">
                      Belum ada pinjaman aktif
                    </p>
                  </div>
                )}

                {pinjamanAktif.map((item) => (
                  <div
                    key={item.id_pinjaman}
                    className="bg-white p-7 rounded-2xl border border-slate-100 shadow-md transition-all"
                  >

                    <div className="flex justify-between items-start mb-6">
                      <div>
                        <h4 className="font-black text-[#0f172a] text-lg">
                          {item.nama_bisnis}
                        </h4>

                        <p className="text-xs text-slate-400 font-medium">
                          {item.kategori_bisnis}
                        </p>
                      </div>

                      <span className="bg-green-100 text-green-700 text-[9px] px-3 py-1 rounded-lg font-black tracking-widest">
                        AKTIF
                      </span>
                    </div>

                    {/* PROGRESS */}
                    <div className="mb-6">
                      <div className="flex justify-between text-[10px] font-black mb-2">
                        <span className="text-slate-400 uppercase tracking-wider">
                          Progres
                        </span>

                        <span className="text-green-600">
                          {item.progress ?? 0}%
                        </span>
                      </div>

                      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                        <div
                          className="bg-green-500 h-full rounded-full"
                          style={{
                            width: `${item.progress ?? 0}%`,
                          }}
                        ></div>
                      </div>
                    </div>

                    {/* INFO */}
                    <div className="grid grid-cols-2 gap-4 mb-6">

                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                        <p className="text-[9px] text-slate-400 font-black uppercase mb-1 tracking-wider">
                          Cicilan
                        </p>

                        <p className="font-bold text-xs text-[#0f172a]">
                          {item.cicilan_ke ?? 0} /{" "}
                          {item.tenor} Bln
                        </p>
                      </div>

                      <div className="bg-rose-50 p-3 rounded-xl border border-rose-100">
                        <p className="text-[9px] text-rose-400 font-black uppercase mb-1 tracking-wider">
                          Tempo
                        </p>

                        <p className="font-black text-xs text-rose-600">
                          {item.tempo ?? "-"}
                        </p>
                      </div>
                    </div>

                    {/* BUTTON */}
                    <button
                      onClick={() =>
                        handleBukaPopUp(
                          item.id_pinjaman
                        )
                      }
                      className="w-full bg-[#0f172a] text-white py-3.5 rounded-xl font-black text-xs hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
                    >
                      Bayar Sekarang
                    </button>
                  </div>
                ))}
              </div>
            </section>

            {/* STATUS PENGAJUAN */}
            <section className="pb-8">

              <div className="flex justify-between items-center mb-6">
                <h3 className="text-2xl font-black text-[#0f172a] tracking-tight">
                  Status Pengajuan
                </h3>

                <span className="bg-slate-200 text-[#0f172a] px-3 py-1 rounded-lg text-[9px] font-black tracking-widest uppercase">
                  Total: {statusPengajuan.length}
                </span>
              </div>

              <div className="space-y-3">

                {statusPengajuan.length === 0 && (
                  <div className="bg-white p-10 rounded-2xl border border-slate-100 text-center">
                    <p className="font-bold text-slate-400">
                      Tidak ada status pengajuan
                    </p>
                  </div>
                )}

                {statusPengajuan.map((item) => (
                  <div
                    key={item.id_pinjaman}
                    className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex items-center justify-between"
                  >

                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                        $
                      </div>

                      <div>
                        <h5 className="font-black text-[#0f172a] text-sm">
                          {item.nama_bisnis}
                        </h5>

                        <p className="text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                          {item.id_pinjaman}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-6">
                      <span className="bg-blue-50 text-blue-600 text-[9px] px-3 py-1.5 rounded-lg font-black uppercase tracking-tight">
                        {item.status_pengajuan}
                        <button
                          onClick={() =>
                            navigate(`/status-pengajuan/${item.id_pinjaman}`)
                          }
                          className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center hover:bg-slate-50 transition-all"
                        >
                          →
                        </button>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* POPUP */}
        <PinjamanSayaPopUp
          isOpen={isPopUpOpen}
          onClose={() => setIsPopUpOpen(false)}
          idPengajuan={selectedIdPengajuan}
          onPaymentSubmit={() =>
            console.log("Pembayaran berhasil")
          }
        />

      </main>
    </div>
  );
}
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Sidebar } from "../components/Sidebar";
import { ProductCard } from "../components/ProductCard";
import { Clock, ArrowUpRight } from "lucide-react";
import ModalRincianTagihan from "../components/ModalRincianTagihan";
import api from "../api/axios";

export default function DashboardUser() {
  const [isRincianOpen, setIsRincianOpen] = useState(false);
  const [userName, setUserName] = useState("Pengguna");

  const [limitData, setLimitData] = useState({
    total: 0,
    tersedia: 0,
    terpakai: 0,
  });

  const [tagihan, setTagihan] = useState({
    jumlah: 0,
    hari: 0,
    jatuh_tempo: null,
    exists: false,
    id_tagihan: null,
  });

  const navigate = useNavigate();

  useEffect(() => {
    const userData = localStorage.getItem("user_data");

    if (!userData) {
      navigate("/Login");
      return;
    }

    try {
      JSON.parse(userData);
      loadDashboard();
    } catch (err) {
      console.error(err);
      navigate("/Login");
    }
  }, [navigate]);

  const loadDashboard = async () => {
    try {
      const res = await api.get("/dashboard");

      setUserName(res.data.user?.nama_lengkap || "Pengguna");

      setLimitData({
        total: res.data.limit?.total || 0,
        tersedia: res.data.limit?.tersedia || 0,
        terpakai: res.data.limit?.terpakai || 0,
      });

      if (res.data.tagihan) {
        setTagihan({
          jumlah: res.data.tagihan.jumlah || 0,
          hari: res.data.tagihan.hari || 0,
          jatuh_tempo: res.data.tagihan.jatuh_tempo,
          id_tagihan: res.data.tagihan.id_tagihan,
          exists: true,
        });
      } else {
        setTagihan({
          jumlah: 0,
          hari: 0,
          jatuh_tempo: null,
          id_tagihan: null,
          exists: false,
        });
      }
    } catch (err) {
      console.error("Dashboard Error:", err);
    }
  };

  const progress =
    limitData.total > 0 ? (limitData.terpakai / limitData.total) * 100 : 0;

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 p-8">
        {/* HEADER */}
        <header className="mb-8">
          <h2 className="text-2xl font-black text-[#0f172a]">
            Halo, {userName}
          </h2>
        </header>

        {/* LIMIT */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="col-span-2 bg-[#0f172a] text-white p-7 rounded-2xl">
            <span className="text-green-400 text-[9px] uppercase">
              Limit Tersedia
            </span>

            <h3 className="text-4xl font-black mt-3">
              Rp {Number(limitData.tersedia).toLocaleString("id-ID")}
            </h3>

            <div className="mt-4">
              <div className="text-[10px] text-slate-400 flex justify-between">
                <span>
                  Terpakai: Rp {Number(limitData.terpakai).toLocaleString("id-ID")}
                </span>
                <span>
                  Total: Rp {Number(limitData.total).toLocaleString("id-ID")}
                </span>
              </div>

              <div className="w-full bg-slate-800 h-2 rounded-full mt-2">
                <div
                  className="bg-green-500 h-full rounded-full"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>

          {/* TAGIHAN */}
          <div className="bg-white p-6 rounded-2xl border">
            <div className="flex items-center gap-2 text-rose-500">
              <Clock size={14} />
              <span className="text-[9px] uppercase font-bold">
                Tagihan Terdekat
              </span>
            </div>

            <h3 className="text-2xl font-black mt-3">
              Rp {Number(tagihan.jumlah).toLocaleString("id-ID")}
            </h3>

            <p className="text-[10px] text-slate-400 mt-1">
              Jatuh tempo :
              <span className="text-rose-500 font-bold ml-1">
                {tagihan.exists ? `${Math.round(tagihan.hari)} Hari` : "-"}
              </span>
            </p>

            <button
              onClick={() => setIsRincianOpen(true)}
              className="w-full mt-4 bg-slate-100 py-2 text-[10px] font-bold uppercase rounded-xl"
            >
              Rincian
            </button>

            <Link
              to="/PinjamanSaya"
              className="w-full mt-2 bg-[#0f172a] text-white py-2 text-[10px] font-bold uppercase rounded-xl flex justify-center items-center gap-1"
            >
              Bayar Sekarang
              <ArrowUpRight size={12} />
            </Link>
          </div>
        </div>

        {/* PAKET */}
        <section>
          <h3 className="font-black mb-4">Paket Pinjaman Tersedia</h3>
          <ProductCard />
        </section>

        {/* MODAL */}
        <ModalRincianTagihan
          isOpen={isRincianOpen}
          onClose={() => setIsRincianOpen(false)}
          // Mengirim data yang sudah dipetakan dengan format yang benar
          data={
            tagihan.exists
              ? {
                  id: tagihan.id_tagihan,
                  hari: tagihan.hari,
                  pokok: tagihan.jumlah, // Menggunakan total sebagai pokok sementara
                  biaya: 0, // Set 0 jika data tidak tersedia dari API
                  bulan: 1, // Default periode
                  total: tagihan.jumlah,
                }
              : null
          }
        />
      </main>
    </div>
  );
}
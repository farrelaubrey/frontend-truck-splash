import { useNavigate } from "react-router-dom";

function TampilanUtama() {
  const navigate = useNavigate();

  return (
    // min-h-screen diganti menjadi h-screen dan overflow-hidden untuk mencegah scroll
    <div className="h-screen overflow-hidden bg-slate-50 text-slate-900 font-sans flex flex-col">
      
      {/* NAVBAR: Tetap di atas */}
      <nav className="bg-slate-950 text-white flex-shrink-0">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <h1 className="text-xl font-bold tracking-tight text-emerald-500">Truck Splash</h1>

          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/login")}
              className="rounded-full border border-slate-700 px-4 py-2 text-sm text-slate-200 hover:border-slate-500 hover:text-white transition-colors"
            >
              Masuk
            </button>

            <button
              onClick={() => navigate("/daftar")}
              className="rounded-full bg-emerald-500 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-600 transition-colors"
            >
              Daftar
            </button>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT: flex-1 akan mengambil sisa ruang yang ada */}
      <main className="mx-auto grid max-w-7xl flex-1 gap-10 px-6 items-center md:grid-cols-[1.2fr_1fr] overflow-hidden py-4">
        
        {/* SECTION KIRI: Teks Utama */}
        <section className="space-y-6">
          <h2 className="text-5xl lg:text-6xl font-black tracking-tight leading-tight">
            Pinjaman Cepat & <br />
            <span className="text-emerald-600">Transparan</span> <br /> 
            untuk UMKM
          </h2>

          <p className="text-lg text-slate-600 max-w-md">
            Memberdayakan UMKM Indonesia dengan akses permodalan yang cepat,
            aman, dan terpercaya.
          </p>

          <div className="flex gap-4 max-w-md">
            <div className="flex-1 rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
              <p className="text-xl font-black text-[#0f172a]">500k+</p>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">UMKM terbantu</p>
            </div>

            <div className="flex-1 rounded-2xl bg-white p-5 shadow-sm border border-slate-100">
              <p className="text-xl font-black text-[#0f172a]">Rp 4.2T</p>
              <p className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Total pendanaan</p>
            </div>
          </div>
        </section>

        {/* SECTION KANAN: Gambar & Highlight - Ukuran disesuaikan agar tidak overflow */}
        <section className="rounded-[2.5rem] bg-white shadow-2xl shadow-slate-200/50 overflow-hidden border border-slate-100 flex flex-col h-full max-h-[500px]">
          <img
            src="/rectangle9.png"
            alt="UMKM"
            className="w-full flex-1 object-cover min-h-0" 
          />

          <div className="p-8 bg-white">
            <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em] mb-1">Bunga mulai</p>
            <div className="flex items-baseline gap-2">
              <p className="text-4xl font-black text-emerald-600">1.2%</p>
              <p className="text-slate-400 font-bold">/ bulan</p>
            </div>
          </div>
        </section>
      </main>

      <footer className="flex-shrink-0 text-center text-[10px] font-black text-slate-300 py-6 tracking-[0.3em] uppercase">
        Truck Splash &copy; 2026
      </footer>
    </div>
  );
}

export default TampilanUtama;
import { Sidebar } from "../components/Sidebar";
import { ProductCard } from "../components/ProductCard";

export default function Pinjaman() {
  return (
    <div className="flex bg-[#F8FAFC] min-h-screen">
      <Sidebar />

      <div className="flex-1 ml-64 p-8 overflow-y-auto">
        
        {/* HEADER SECTION */}
        <div className="mb-8 flex items-center gap-4 animate-in fade-in slide-in-from-top-2">
          <div className="w-1.5 h-10 bg-green-500 rounded-full"></div>
          <div>
            <h2 className="text-2xl font-black text-[#0f172a] tracking-tight">
              Daftar Pinjaman UMKM
            </h2>
            <p className="text-slate-500 font-medium text-xs mt-0.5">
              Pilih proyek pendanaan yang sesuai dengan profil bisnis mikro Anda.
            </p>
          </div>
        </div>

        {/* FILTER SECTION - Disesuaikan berdasarkan image_a3091a.png */}
        <div className="mb-8 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="flex flex-col gap-6">
            
            {/* Category Filter Baru */}
            <div>
              <label className="text-[9px] font-black text-slate-400 uppercase mb-3 block tracking-widest ml-1">
                KATEGORI BISNIS
              </label>
              <div className="flex flex-wrap gap-2.5">
                {/* Menyesuaikan kategori dengan data Warung Makan, Toko Kelontong, dan Jasa Mikro */}
                {["Semua Kategori", "Kuliner", "Warung", "Jasa"].map((cat) => (
                  <button
                    key={cat}
                    className={`px-6 py-2 rounded-xl text-[11px] font-black transition-all border
                      ${cat === "Semua Kategori" 
                        ? "bg-[#0f172a] border-[#0f172a] text-white shadow-md" 
                        : "bg-[#f8fafc] border-slate-100 text-slate-400 hover:border-green-500 hover:text-green-600 hover:bg-white"
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="h-[1px] w-full bg-slate-100"></div>

            {/* Sort Section Baru */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">URUTKAN:</span>
                <div className="flex gap-2">
                  {["Terbaru", "Bunga Rendah", "Tenor"].map((sort) => (
                    <button 
                      key={sort}
                      className={`px-4 py-1.5 rounded-lg text-[10px] font-black transition-all ${
                        sort === "Terbaru" 
                        ? "bg-green-50 text-green-600 ring-1 ring-green-100" 
                        : "text-slate-400 hover:text-[#0f172a]"
                      }`}
                    >
                      {sort}
                    </button>
                  ))}
                </div>
              </div>

              <div className="text-right">
                <p className="text-[11px] font-black text-[#0f172a]">3 Paket Tersedia</p>
              </div>
            </div>
          </div>
        </div>

        {/* LOAN GRID SECTION */}
        <div className="pb-8">
          <ProductCard />
        </div>

      </div>
    </div>
  );
}
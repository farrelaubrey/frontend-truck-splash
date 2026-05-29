    import React, { useState } from "react";
import { X, Upload, Calendar, Wallet, CheckCircle2 } from "lucide-react";

export default function PinjamanSayaPopUp({ isOpen, onClose, idPengajuan, onPaymentSubmit }) {
  // --- [ STATE FORM ] ---
  const [bankTujuan, setBankTujuan] = useState("Bank Mandiri");
  const [nominal, setNominal] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [buktiFile, setBuktiFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Jika modal tidak aktif, jangan render apapun
  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nominal || !tanggal || !buktiFile) {
      alert("Harap isi nominal, tanggal, dan unggah bukti transfer!");
      return;
    }

    setLoading(true);
    try {
      // Menggunakan FormData karena terdapat berkas file/gambar yang diunggah
      const formData = new FormData();
      formData.append("id_pengajuan", idPengajuan);
      formData.append("bank_tujuan", bankTujuan);
      formData.append("jumlah_bayar", nominal);
      formData.append("tanggal_bayar", tanggal);
      formData.append("bukti_transfer", buktiFile);

      // Simulasi/Integrasi API Axios Anda ke Backend
      // await api.post("/user/pembayaran/ajukan", formData);

      alert("Bukti pembayaran berhasil dikirim! Menunggu konfirmasi verifikasi Admin.");
      if (onPaymentSubmit) onPaymentSubmit(); // Callback refresh data
      onClose(); // Tutup Pop-Up
    } catch (error) {
      console.error("Gagal mengirim pembayaran:", error);
      alert("Terjadi kesalahan koneksi sistem.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[2.5rem] border border-slate-100 max-w-md w-full p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
        
        {/* TOMBOL TUTUP MODAL */}
        <button 
          onClick={onClose} 
          className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-50 transition-all"
        >
          <X size={20} />
        </button>

        {/* HEADER POP UP */}
        <div className="mb-6">
          <span className="text-green-500 font-black text-[9px] tracking-widest uppercase mb-1.5 block">
            Form Konfirmasi
          </span>
          <h3 className="text-xl font-black text-[#0f172a] tracking-tight">Pembayaran Angsuran</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">ID: {idPengajuan || "APP-10027"}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          
          {/* 1. INFORMASI REKENING BANK & PILIHAN REKENING */}
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] block mb-2 ml-1">Pilih Rekening Tujuan Transfer</label>
            <select 
              value={bankTujuan} 
              onChange={(e) => setBankTujuan(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-xs font-bold text-[#0f172a] outline-none focus:ring-4 focus:ring-green-500/5 focus:border-green-500 transition-all cursor-pointer appearance-none"
            >
              <option value="Bank Mandiri">Bank Mandiri — 144-00-12345-67 (a.n Truck Splash)</option>
              <option value="Bank BCA">Bank BCA — 822-0987-123 (a.n Truck Splash)</option>
              <option value="Bank BRI">Bank BRI — 0021-01-000123-30-2 (a.n Truck Splash)</option>
            </select>
          </div>

          {/* 2. INPUT NOMINAL YANG DIBAYARKAN (Mendukung Pembayaran Parsial/Cicilan) */}
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] block mb-2 ml-1">Nominal Yang Ditransfer (Rp)</label>
            <div className="relative">
              <span className="absolute left-5 top-1/2 -translate-y-1/2 text-xs font-black text-slate-400">Rp</span>
              <input 
                type="number" 
                placeholder="Contoh: 500000"
                value={nominal}
                onChange={(e) => setNominal(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl pl-12 pr-5 py-4 text-xs font-black text-[#0f172a] outline-none focus:ring-4 focus:ring-green-500/5 focus:border-green-500 transition-all"
                required
              />
            </div>
            <p className="text-[9px] text-slate-400 font-medium mt-1 ml-1">*Anda dapat mengetik nominal cicilan sebagian sesuai kemampuan bayar.</p>
          </div>

          {/* 3. INPUT TANGGAL PEMBAYARAN */}
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] block mb-2 ml-1">Tanggal Transfer</label>
            <div className="relative">
              <input 
                type="date" 
                value={tanggal}
                onChange={(e) => setTanggal(e.target.value)}
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-xs font-bold text-[#0f172a] outline-none focus:ring-4 focus:ring-green-500/5 focus:border-green-500 transition-all cursor-pointer"
                required
              />
            </div>
          </div>

          {/* 4. UNGGAH BUKTI TRANSFER (GAMBAR/STRUK) */}
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] block mb-2 ml-1">Bukti Transfer (Struk/Screenshot)</label>
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 text-center hover:border-green-500 transition-all relative bg-slate-50/50 group cursor-pointer">
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setBuktiFile(e.target.files[0])}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                required
              />
              <Upload className="mx-auto text-slate-400 group-hover:text-green-500 transition-colors mb-2" size={22} />
              <p className="text-[11px] font-black text-slate-700 tracking-tight">
                {buktiFile ? buktiFile.name : "Pilih berkas struk pembayaran"}
              </p>
              <p className="text-[9px] text-slate-400 font-medium mt-0.5">Format file: JPG, PNG, atau JPEG</p>
            </div>
          </div>

          {/* TOMBOL AKSI SUBMIT */}
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#0f172a] hover:bg-slate-800 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-slate-100 transition-all active:scale-[0.98] disabled:opacity-50 mt-2 flex items-center justify-center gap-2"
          >
            {loading ? "Mengirim Berkas..." : "Kirim Bukti Pembayaran →"}
          </button>
        </form>
      </div>
    </div>
  );
}
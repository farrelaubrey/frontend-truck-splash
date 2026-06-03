import React, { useState, useEffect } from "react";
import { X, Upload } from "lucide-react";
import api from "../api/axios";

export default function PinjamanSayaPopUp({ isOpen, onClose, pinjamanData, onPaymentSubmit }) {
  const [bankTujuan, setBankTujuan] = useState("Bank Mandiri");
  const [nominal, setNominal] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [buktiFile, setBuktiFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Reset state saat modal dibuka kembali
  useEffect(() => {
    if (isOpen) {
      setNominal("");
      setTanggal("");
      setBuktiFile(null);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // LOGIKA PERBAIKAN: Cari tagihan yang belum lunas
  const tagihanAktif = pinjamanData?.tagihan 
    ? (pinjamanData.tagihan.find(t => t.status_pembayaran !== 'Lunas') || pinjamanData.tagihan[pinjamanData.tagihan.length - 1])
    : null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!nominal || !tanggal || !buktiFile) {
      alert("Harap isi semua kolom!");
      return;
    }

    if (!tagihanAktif || !tagihanAktif.id_tagihan) {
      alert("Data tagihan tidak ditemukan. Pastikan data pinjaman valid.");
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append("id_tagihan", tagihanAktif.id_tagihan); 
      formData.append("bank_tujuan", bankTujuan);
      formData.append("jumlah_bayar", nominal);
      formData.append("tanggal_bayar", tanggal);
      formData.append("bukti_transfer", buktiFile);

      await api.post(`/user/pembayaran/ajukan`, formData, {
        headers: { "Content-Type": "multipart/form-data" }
      });

      alert("Bukti pembayaran berhasil dikirim!");
      if (onPaymentSubmit) onPaymentSubmit();
      onClose();
    } catch (error) {
      console.error("Gagal mengirim:", error.response?.data || error);
      alert(error.response?.data?.message || "Terjadi kesalahan sistem, silakan cek koneksi.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-200">
      <div className="bg-white rounded-[2.5rem] border border-slate-100 max-w-md w-full p-8 shadow-2xl relative animate-in zoom-in-95 duration-200">
        <button 
          onClick={onClose} 
          className="absolute right-6 top-6 text-slate-400 hover:text-slate-600 p-2 rounded-full hover:bg-slate-50 transition-all"
        >
          <X size={20} />
        </button>

        <div className="mb-6">
          <span className="text-green-500 font-black text-[9px] tracking-widest uppercase mb-1.5 block">
            Form Konfirmasi
          </span>
          <h3 className="text-xl font-black text-[#0f172a] tracking-tight">Pembayaran Angsuran</h3>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider mt-0.5">
            ID Tagihan: {tagihanAktif?.id_tagihan || "Data tidak ditemukan"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] block mb-2 ml-1">Pilih Rekening Tujuan</label>
            <select 
              value={bankTujuan} 
              onChange={(e) => setBankTujuan(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-xs font-bold text-[#0f172a] outline-none transition-all cursor-pointer"
            >
              <option value="Bank Mandiri">Bank Mandiri — 144-00-12345-67</option>
              <option value="Bank BCA">Bank BCA — 822-0987-123</option>
              <option value="Bank BRI">Bank BRI — 0021-01-000123-30-2</option>
            </select>
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] block mb-2 ml-1">Nominal Transfer (Rp)</label>
            <input 
              type="number" 
              value={nominal}
              onChange={(e) => setNominal(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-xs font-black text-[#0f172a] outline-none"
              placeholder="Contoh: 500000"
              required
            />
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] block mb-2 ml-1">Tanggal Transfer</label>
            <input 
              type="date" 
              value={tanggal}
              onChange={(e) => setTanggal(e.target.value)}
              className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-5 py-4 text-xs font-bold text-[#0f172a] outline-none"
              required
            />
          </div>

          <div>
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] block mb-2 ml-1">Bukti Transfer</label>
            <div className="border-2 border-dashed border-slate-200 rounded-2xl p-5 text-center relative bg-slate-50/50 cursor-pointer">
              <input 
                type="file" 
                accept="image/*"
                onChange={(e) => setBuktiFile(e.target.files[0])}
                className="absolute inset-0 opacity-0 cursor-pointer z-10"
                required
              />
              <Upload className="mx-auto text-slate-400 mb-2" size={22} />
              <p className="text-[11px] font-black text-slate-700">{buktiFile ? buktiFile.name : "Pilih berkas struk"}</p>
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-[#0f172a] hover:bg-slate-800 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest transition-all disabled:opacity-50"
          >
            {loading ? "Mengirim..." : "Kirim Bukti Pembayaran →"}
          </button>
        </form>
      </div>
    </div>
  );
}
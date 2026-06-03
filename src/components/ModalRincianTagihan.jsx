import React from "react";
import { X, Receipt, AlertCircle } from "lucide-react";

export default function ModalRincianTagihan({
  isOpen,
  onClose,
  data = null,
}) {
  if (!isOpen) return null;

  // Menggunakan optional chaining (?.) untuk memastikan jika data kosong tidak menyebabkan error
  const hasData = !!data;
  
  // Format angka rupiah untuk menghindari undefined
  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(number || 0);
  };

  return (
    <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-[2.5rem] max-w-sm w-full p-8 shadow-2xl relative">
        {/* CLOSE */}
        <button
          onClick={onClose}
          className="absolute right-6 top-6 text-slate-400"
        >
          <X size={18} />
        </button>

        {/* HEADER */}
        <div className="mb-6 flex items-center gap-3.5">
          <div className="w-11 h-11 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center">
            <Receipt size={20} />
          </div>
          <div>
            <span className="text-rose-500 font-black text-[9px] uppercase">
              Detail Tagihan
            </span>
            <h3 className="text-lg font-black">Rincian Angsuran</h3>
          </div>
        </div>

        {/* STATUS */}
        <div className="bg-rose-50 p-4 rounded-2xl mb-5 flex gap-3">
          <AlertCircle className="text-rose-500" size={16} />
          <div>
            <p className="text-xs font-black">
              {hasData ? "Segera Lakukan Pembayaran" : "Belum Ada Tagihan"}
            </p>
            <p className="text-[10px] text-rose-600">
              {hasData
                ? `Jatuh tempo ${Math.round(data?.hari ?? 0)} hari lagi`
                : "Anda belum memiliki pinjaman aktif"}
            </p>
          </div>
        </div>

        {/* DETAIL */}
        <div className="space-y-3 border-y py-5 mb-5">
          <Row label="ID Tagihan" value={data?.id ?? "-"} />
          <Row label="Cicilan Pokok" value={formatRupiah(data?.pokok)} />
          <Row label="Biaya Layanan" value={formatRupiah(data?.biaya)} />

          <div className="flex justify-between">
            <span className="text-[11px] text-slate-400 uppercase">Periode</span>
            <span className="text-xs font-bold">
              {data?.bulan ? `Bulan ${data.bulan}` : "-"}
            </span>
          </div>
        </div>

        {/* TOTAL */}
        <div className="flex justify-between bg-slate-50 p-4 rounded-2xl mb-6">
          <span className="text-[10px] font-black uppercase">Total Tagihan</span>
          <span className="text-xl font-black text-rose-500">
            {formatRupiah(data?.total)}
          </span>
        </div>

        {/* BUTTON */}
        <button
          onClick={onClose}
          className="w-full bg-[#0f172a] text-white py-4 rounded-2xl font-black text-xs uppercase"
        >
          Mengerti & Tutup
        </button>
      </div>
    </div>
  );
}

function Row({ label, value }) {
  return (
    <div className="flex justify-between">
      <span className="text-[11px] text-slate-400 uppercase">{label}</span>
      <span className="text-xs font-black text-slate-800">{value}</span>
    </div>
  );
}
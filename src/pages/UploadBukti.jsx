import React, { useState } from 'react';
import { X, Upload, FileText, Trash2 } from "lucide-react";

export default function UploadBukti({ isOpen, onClose, pinjamanAktif }) {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [nominal, setNominal] = useState("");

  if (!isOpen) return null;

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setSelectedFiles(prev => [...prev, ...files]);
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center bg-slate-900/50 backdrop-blur-sm p-4">
      <div className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
        <div className="p-8">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="text-xl font-black text-[#0f172a]">Kirim Bukti Bayar</h3>
              <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
                Pinjaman: {pinjamanAktif?.title || "Modal Usaha"}
              </p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
              <X size={20} className="text-slate-400" />
            </button>
          </div>

          <div className="space-y-6">
            {/* Input Nominal Cicilan */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block ml-1">Nominal yang Dibayar</label>
              <div className="relative">
                <span className="absolute left-5 top-1/2 -translate-y-1/2 font-black text-slate-400">Rp</span>
                <input 
                  type="number" 
                  value={nominal}
                  onChange={(e) => setNominal(e.target.value)}
                  placeholder="Contoh: 500000"
                  className="w-full bg-slate-50 border-2 border-transparent focus:border-emerald-500 rounded-2xl py-4 pl-12 pr-6 font-bold outline-none transition-all"
                />
              </div>
            </div>

            {/* Dropzone Multi-upload */}
            <div>
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-2 block ml-1">Unggah Bukti Transaksi (Bisa {">"}1)</label>
              <div className="relative border-2 border-dashed border-slate-200 rounded-2xl p-6 text-center hover:border-emerald-500 transition-colors group cursor-pointer">
                <input 
                  type="file" 
                  multiple 
                  onChange={handleFileChange}
                  className="absolute inset-0 opacity-0 cursor-pointer"
                />
                <Upload className="mx-auto text-slate-300 group-hover:text-emerald-500 mb-2 transition-colors" size={32} />
                <p className="text-[11px] font-bold text-slate-500">Klik atau tarik file bukti transfer di sini</p>
              </div>
            </div>

            {/* List File Preview */}
            {selectedFiles.length > 0 && (
              <div className="grid grid-cols-1 gap-2 max-h-32 overflow-y-auto pr-2">
                {selectedFiles.map((file, idx) => (
                  <div key={idx} className="flex items-center justify-between bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div className="p-1.5 bg-white rounded-lg"><FileText size={14} className="text-emerald-500" /></div>
                      <span className="text-[10px] font-bold text-slate-600 truncate">{file.name}</span>
                    </div>
                    <button onClick={() => removeFile(idx)} className="text-rose-500 hover:bg-rose-50 p-1 rounded-lg transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-lg shadow-emerald-100 transition-all active:scale-95">
              Konfirmasi Pembayaran
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
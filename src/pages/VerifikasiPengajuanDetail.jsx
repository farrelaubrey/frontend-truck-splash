import React, { useEffect, useState } from 'react';

import {
  Check,
  Shield,
  Wallet,
  Info,
  FileText,
  ChevronLeft,
  LucideTruck,
  Eye,
  X
} from "lucide-react";

import {
  useNavigate,
  useParams
} from 'react-router-dom';

import api from "../api/axios";

export default function VerifikasiPengajuanDetail() {

  const navigate = useNavigate();

  const { id_pinjaman } = useParams();

  const [loading, setLoading] = useState(true);

  const [data, setData] = useState(null);

  const [catatanAdmin, setCatatanAdmin] = useState("");

  const [limitPinjaman, setLimitPinjaman] = useState("10000000");

  // =========================
  // FETCH DETAIL
  // =========================
  useEffect(() => {

    fetchDetail();

  }, []);

  const fetchDetail = async () => {

    try {

      const response = await api.get(
        `/admin/pengajuan/${id_pinjaman}`
      );

      setData(response.data.data);

    } catch (error) {

      console.log("ERROR DETAIL:", error);

    } finally {

      setLoading(false);

    }
  };

  // =========================
  // FORMAT RUPIAH
  // =========================
  const formatRupiah = (angka) => {

    return new Intl.NumberFormat(
      'id-ID',
      {
        style: 'currency',
        currency: 'IDR',
        maximumFractionDigits: 0
      }
    ).format(angka);

  };

  // =========================
  // APPROVE
  // =========================
  const handleApprove = async () => {

    try {

      await api.put(

        `/admin/pengajuan/approve/${id_pinjaman}`,

        {
          catatan_admin: catatanAdmin,
          limit_pinjaman_disetujui: limitPinjaman
        }

      );

      alert("Pengajuan berhasil disetujui");

      navigate('/VerifikasiPengajuan');

    } catch (error) {

      console.log(error);

      alert("Gagal approve pengajuan");

    }
  };

  // =========================
  // REJECT
  // =========================
  const handleReject = async () => {

    if (!catatanAdmin) {

      alert("Catatan penolakan wajib diisi");

      return;
    }

    try {

      await api.put(

        `/admin/pengajuan/reject/${id_pinjaman}`,

        {
          catatan_admin: catatanAdmin
        }

      );

      alert("Pengajuan berhasil ditolak");

      navigate('/VerifikasiPengajuan');

    } catch (error) {

      console.log(error);

      alert("Gagal reject pengajuan");

    }
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  // =========================
  // DATA TIDAK ADA
  // =========================
  if (!data) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        Data tidak ditemukan
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0f172a] p-8">

      {/* BACK */}
      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-400 hover:text-[#0f172a] font-bold text-xs uppercase tracking-widest mb-8 transition-colors"
      >

        <ChevronLeft size={16} />

        Kembali ke Antrean

      </button>

      <div className="flex gap-8">

        {/* LEFT */}
        <div className="flex-1 space-y-6">

          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-10">

            <h2 className="text-2xl font-black mb-8">
              Tinjauan Berkas Mitra
            </h2>

            {/* PROFIL */}
            <div className="mb-10">

              <div className="flex items-center gap-2 mb-4">

                <Info size={18} className="text-slate-400" />

                <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Profil Bisnis
                </h3>

              </div>

              <div className="grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-2xl border border-slate-100">

                <div>

                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    Nama Bisnis
                  </p>

                  <p className="font-bold text-base">
                    {data.nama_bisnis}
                  </p>

                </div>

                <div>

                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    Kategori Bisnis
                  </p>

                  <p className="font-bold text-base text-green-600">
                    {data.kategori_bisnis}
                  </p>

                </div>

                <div className="col-span-2">

                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">
                    Alamat Operasional
                  </p>

                  <p className="font-medium text-sm text-slate-600 leading-relaxed">
                    {data.alamat_lengkap}
                  </p>

                </div>

              </div>

            </div>

            {/* DOKUMEN */}
            <div className="space-y-8">

              {/* LEGALITAS */}
              <div>

                <div className="flex items-center gap-2 mb-4">

                  <Shield size={18} className="text-blue-500" />

                  <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Identitas & Legalitas
                  </h3>

                </div>

                <div className="grid grid-cols-2 gap-4">

                  <DocumentCard
                    label="KTP & Foto Diri"
                    file={data.bukti_ktp_diri}
                  />

                  <DocumentCard
                    label="Foto Tempat Usaha"
                    file={data.foto_tempat_usaha}
                  />

                  <DocumentCard
                    label="Surat Izin Usaha"
                    file={data.surat_izin_usaha}
                  />

                </div>

              </div>

              {/* KEUANGAN */}
              <div>

                <div className="flex items-center gap-2 mb-4">

                  <Wallet size={18} className="text-emerald-500" />

                  <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Dokumen Keuangan
                  </h3>

                </div>

                <div className="grid grid-cols-2 gap-4">

                  <DocumentCard
                    label="Laporan Arus Kas"
                    file={data.laporan_arus_kas}
                  />

                  <DocumentCard
                    label="Pendapatan Bulanan"
                    file={data.pendapatan_bulanan}
                  />

                  <DocumentCard
                    label="Rekening Koran"
                    file={data.rekening_koran}
                  />

                </div>

              </div>

              {/* OPTIONAL */}
              <div>

                <div className="flex items-center gap-2 mb-4">

                  <LucideTruck size={18} className="text-orange-500" />

                  <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">
                    Aset & Jaminan
                  </h3>

                </div>

                <div className="grid grid-cols-2 gap-4">

                  {
                    data.foto_aset && (
                      <DocumentCard
                        label="Foto Aset"
                        file={data.foto_aset}
                      />
                    )
                  }

                  {
                    data.stnk_bpkb && (
                      <DocumentCard
                        label="STNK / BPKB"
                        file={data.stnk_bpkb}
                      />
                    )
                  }

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="w-96 space-y-6">

          {/* ANALISIS */}
          <div className="bg-[#0f172a] text-white rounded-[2rem] p-8 shadow-xl">

            <p className="text-[10px] font-bold opacity-60 uppercase tracking-[0.2em] mb-4">
              Analisis Plafon
            </p>

            <div className="mb-6">

              <p className="text-3xl font-black tracking-tight text-green-400">

                {formatRupiah(data.jumlah_pinjaman)}

              </p>

              <p className="text-xs font-bold opacity-60 mt-1">

                Tenor {data.tenor} Bulan

              </p>

            </div>

            <div className="space-y-3 pt-6 border-t border-white/10 text-xs font-bold">

              <div className="flex justify-between">

                <span className="opacity-60">
                  Status
                </span>

                <span>
                  {data.status_pengajuan}
                </span>

              </div>

            </div>

          </div>

          {/* KEPUTUSAN */}
          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8">

            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
              Catatan Verifikasi
            </p>

            <textarea
              value={catatanAdmin}
              onChange={(e) =>
                setCatatanAdmin(e.target.value)
              }
              className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-medium focus:outline-none mb-6 h-32"
              placeholder="Contoh: Dokumen lengkap dan layak diberikan limit pinjaman."
            />

            {/* LIMIT */}
            <div className="mb-6">

              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
                Tentukan Limit Pinjaman
              </p>

              <select
                value={limitPinjaman}
                onChange={(e) =>
                  setLimitPinjaman(e.target.value)
                }
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl p-4 text-sm font-bold outline-none"
              >

                <option value="10000000">
                  Rp 10.000.000
                </option>

                <option value="20000000">
                  Rp 20.000.000
                </option>

                <option value="30000000">
                  Rp 30.000.000
                </option>

              </select>

            </div>

            {/* BUTTON */}
            <div className="space-y-3">

              <button
                onClick={handleApprove}
                className="w-full bg-green-500 text-white py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-green-600 transition-all shadow-lg flex items-center justify-center gap-2"
              >

                Setujui Pengajuan

                <Check size={16} strokeWidth={3} />

              </button>

              <button
                onClick={handleReject}
                className="w-full bg-white border border-red-100 text-red-500 py-4 rounded-2xl font-black text-xs uppercase tracking-widest hover:bg-red-50 transition-all flex items-center justify-center gap-2"
              >

                Tolak Pengajuan

                <X size={16} />

              </button>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

function DocumentCard({ label, file }) {

  const fileUrl = `http://localhost:8000/storage/${file}`;

  return (

    <div className="p-4 border border-slate-100 rounded-2xl flex items-center justify-between group hover:border-blue-500 transition-all bg-white">

      <div className="flex items-center gap-3">

        <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400">

          <FileText size={18} />

        </div>

        <div>

          <p className="text-[11px] font-bold text-slate-800">
            {label}
          </p>

        </div>

      </div>

      <a
        href={fileUrl}
        target="_blank"
        rel="noreferrer"
        className="w-8 h-8 flex items-center justify-center bg-slate-50 text-slate-400 rounded-lg hover:bg-[#0f172a] hover:text-white transition-all"
      >

        <Eye size={14} />

      </a>

    </div>
  );
}
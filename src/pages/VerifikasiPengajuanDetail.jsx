import React, { useEffect, useState } from "react";

import {
  Check,
  Shield,
  Wallet,
  Info,
  FileText,
  ChevronLeft,
  LucideTruck,
  Eye,
  X,
} from "lucide-react";

import {
  useNavigate,
  useParams,
} from "react-router-dom";

import api from "../api/axios";

export default function VerifikasiPengajuanDetail() {

  const navigate = useNavigate();
  const { id_pinjaman } = useParams();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  const [catatanAdmin, setCatatanAdmin] = useState("");
  const [limitPinjaman, setLimitPinjaman] = useState("10000000");

  useEffect(() => {
    fetchDetail();
  }, []);

  const fetchDetail = async () => {

    try {

      const response = await api.get(
        `/admin/pengajuan/${id_pinjaman}`
      );

      const result =
        response.data.data ??
        response.data;

      setData(result);

      setCatatanAdmin(
        result.catatan_admin || ""
      );

      setLimitPinjaman(
        result.limit_pinjaman_disetujui
          ? result.limit_pinjaman_disetujui.toString()
          : "10000000"
      );

    } catch (error) {

      console.log(
        "ERROR DETAIL:",
        error
      );

    } finally {

      setLoading(false);

    }
  };

  const formatRupiah = (angka) => {

    return new Intl.NumberFormat(
      "id-ID",
      {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }
    ).format(angka || 0);

  };

  const handleApprove = async () => {

    try {

      await api.put(
        `/admin/pengajuan/approve/${id_pinjaman}`,
        {
          catatan_admin: catatanAdmin,
         limit_pinjaman_disetujui:limitPinjaman,
        }
      );

      alert(
        "Pengajuan berhasil disetujui"
      );

      navigate(
        "/VerifikasiPengajuan"
      );

    } catch (error) {

  console.log("ERROR APPROVE:", error.response?.data);

  alert("Gagal approve pengajuan");

}
  };

  const handleReject = async () => {

    if (!catatanAdmin) {

      alert(
        "Catatan penolakan wajib diisi"
      );

      return;
    }

    try {

      await api.put(
        `/admin/pengajuan/reject/${id_pinjaman}`,
        {
          catatan_admin:
            catatanAdmin,
        }
      );

      alert(
        "Pengajuan berhasil ditolak"
      );

      navigate(
        "/VerifikasiPengajuan"
      );

    } catch (error) {

      console.log(error);

      alert(
        "Gagal reject pengajuan"
      );

    }
  };

  if (loading) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );

  }

  if (!data) {

    return (
      <div className="min-h-screen flex items-center justify-center">
        Data tidak ditemukan
      </div>
    );

  }

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0f172a] p-8">

      <button
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-slate-400 hover:text-[#0f172a] font-bold text-xs uppercase tracking-widest mb-8"
      >
        <ChevronLeft size={16} />
        Kembali ke Antrean
      </button>

      <div className="flex gap-8">

        {/* LEFT */}
        <div className="flex-1">

          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-10">

            <h2 className="text-2xl font-black mb-8">
              Tinjauan Berkas Mitra
            </h2>

            {/* PROFIL */}
            <div className="mb-10">

              <div className="flex items-center gap-2 mb-4">
                <Info
                  size={18}
                  className="text-slate-400"
                />
                <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">
                  Profil Bisnis
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-6 p-6 bg-slate-50 rounded-2xl border">

                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-1">
                    Nama Bisnis
                  </p>

                  <p className="font-bold">
                    {data.nama_bisnis}
                  </p>
                </div>

                <div>
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-1">
                    Kategori
                  </p>

                  <p className="font-bold text-emerald-600">
                    {data.kategori_bisnis}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-[9px] font-black text-slate-400 uppercase mb-1">
                    Alamat
                  </p>

                  <p className="text-sm text-slate-600">
                    {data.alamat_lengkap}
                  </p>
                </div>

              </div>

            </div>

            {/* LEGALITAS */}
            <SectionTitle
              icon={<Shield size={18} />}
              title="Identitas & Legalitas"
            />

            <div className="grid grid-cols-2 gap-4 mb-8">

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

            {/* KEUANGAN */}
            <SectionTitle
              icon={<Wallet size={18} />}
              title="Dokumen Keuangan"
            />

            <div className="grid grid-cols-2 gap-4 mb-8">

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

            {/* JAMINAN */}
            <SectionTitle
              icon={<LucideTruck size={18} />}
              title="Aset & Jaminan"
            />

            <div className="grid grid-cols-2 gap-4">

              {data.foto_aset && (
                <DocumentCard
                  label="Foto Aset"
                  file={data.foto_aset}
                />
              )}

              {data.stnk_bpkb && (
                <DocumentCard
                  label="STNK / BPKB"
                  file={data.stnk_bpkb}
                />
              )}

            </div>

          </div>

        </div>

        {/* RIGHT */}
        <div className="w-96 space-y-6">

          <div className="bg-[#0f172a] text-white rounded-[2rem] p-8">

            <p className="text-[10px] uppercase opacity-60 font-bold">
              Ringkasan Pinjaman
            </p>

            <p className="text-3xl font-black text-green-400 mt-4">
              {formatRupiah(
                data.jumlah_pinjaman
              )}
            </p>

            <p className="text-xs opacity-70 mt-1">
              Tenor {data.tenor} Bulan
            </p>

            <div className="border-t border-white/10 mt-6 pt-6">

              <div className="flex justify-between text-sm">

                <span className="opacity-60">
                  Status
                </span>

                <span className="font-bold">
                  {data.status_pengajuan}
                </span>

              </div>

              {data.limit_pinjaman_disetujui && (
                <div className="flex justify-between text-sm mt-3">

                  <span className="opacity-60">
                    Limit Disetujui
                  </span>

                  <span className="font-bold text-green-400">
                    {formatRupiah(
                      data.limit_pinjaman_disetujui
                    )}
                  </span>

                </div>
              )}

            </div>

          </div>

          <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-8">

            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-4">
              Catatan Verifikasi
            </p>

            <textarea
              value={catatanAdmin}
              onChange={(e) =>
                setCatatanAdmin(
                  e.target.value
                )
              }
              className="w-full bg-slate-50 border rounded-2xl p-4 text-sm h-32 mb-6"
            />

            <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">
              Tentukan Limit Pinjaman
            </p>

            <select
              value={limitPinjaman}
              onChange={(e) =>
                setLimitPinjaman(
                  e.target.value
                )
              }
              className="w-full bg-slate-50 border rounded-2xl p-4 text-sm font-bold mb-6"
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

              <option value="50000000">
                Rp 50.000.000
              </option>
            </select>

            <div className="space-y-3">

              <button
                onClick={handleApprove}
                className="w-full bg-green-500 text-white py-4 rounded-2xl font-black text-xs uppercase flex justify-center items-center gap-2"
              >
                Setujui Pengajuan
                <Check size={16} />
              </button>

              <button
                onClick={handleReject}
                className="w-full border border-red-200 text-red-500 py-4 rounded-2xl font-black text-xs uppercase flex justify-center items-center gap-2"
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

function SectionTitle({
  icon,
  title,
}) {

  return (
    <div className="flex items-center gap-2 mb-4">
      <div className="text-slate-500">
        {icon}
      </div>

      <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-400">
        {title}
      </h3>
    </div>
  );
}

function DocumentCard({
  label,
  file,
}) {

  if (!file) return null;

  const fileUrl =
    `http://localhost:8000/storage/${file}`;

  return (
    <div className="p-4 border border-slate-100 rounded-2xl flex items-center justify-between hover:border-blue-500 transition-all bg-white">

      <div className="flex items-center gap-3">

        <div className="p-2.5 bg-slate-50 rounded-xl text-slate-400">
          <FileText size={18} />
        </div>

        <p className="text-[11px] font-bold text-slate-800">
          {label}
        </p>

      </div>

      <a
        href={fileUrl}
        target="_blank"
        rel="noreferrer"
        className="w-8 h-8 flex items-center justify-center bg-slate-50 text-slate-400 rounded-lg hover:bg-[#0f172a] hover:text-white"
      >
        <Eye size={14} />
      </a>

    </div>
  );
}
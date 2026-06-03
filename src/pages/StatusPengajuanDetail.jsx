import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  ChevronLeft,
  Loader2,
  FileText,
  CheckCircle2,
  Clock,
  X,
} from "lucide-react";

import api from "../api/axios";
import { Sidebar } from "../components/Sidebar";

export default function StatusPengajuanDetail() {

  const navigate = useNavigate();
  const { id_pinjaman } = useParams();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [selectedDoc, setSelectedDoc] = useState(null);

  const getDetailPengajuan = async () => {

    try {

      setError(null);

      const response = await api.get(
        `/status-pengajuan/${id_pinjaman}`
      );

      setData(response.data.data);

    } catch (err) {

      console.log(err);

      setError(
        "Gagal mengambil data dari server"
      );

    } finally {

      setLoading(false);

    }
  };

  useEffect(() => {

    getDetailPengajuan();

    const interval = setInterval(() => {
      getDetailPengajuan();
    }, 5000);

    return () => clearInterval(interval);

  }, [id_pinjaman]);

  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num || 0);

  const dokumen = [
    {
      label: "KTP & Foto Diri",
      file: data?.bukti_ktp_diri,
    },
    {
      label: "Foto Tempat Usaha",
      file: data?.foto_tempat_usaha,
    },
    {
      label: "Surat Izin Usaha",
      file: data?.surat_izin_usaha,
    },
    {
      label: "Laporan Arus Kas",
      file: data?.laporan_arus_kas,
    },
    {
      label: "Pendapatan Bulanan",
      file: data?.pendapatan_bulanan,
    },
    {
      label: "Rekening Koran",
      file: data?.rekening_koran,
    },
    {
      label: "Foto Aset",
      file: data?.foto_aset,
    },
    {
      label: "STNK / BPKB",
      file: data?.stnk_bpkb,
    },
  ].filter((item) => item.file);

  const isMenunggu =
    data?.status_pengajuan === "Menunggu";

  const isDireview =
    data?.status_pengajuan === "Direview";

  const isDisetujui =
    data?.status_pengajuan === "Disetujui";

  const isDitolak =
    data?.status_pengajuan === "Ditolak";

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2 className="animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen text-red-500 font-bold">
        {error}
      </div>
    );
  }

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen">

      <Sidebar />

      <main className="flex-1 ml-64 p-10">

        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-6 hover:text-slate-800"
        >
          <ChevronLeft size={16} />
          Kembali
        </button>

        <div className="flex justify-between items-start mb-8">

          <div>

            <h1 className="text-3xl font-black mb-1">
              Status Pengajuan
            </h1>

            <p className="text-slate-400 text-sm font-semibold">
              ID: #{data?.id_pinjaman}
            </p>

          </div>

          <div className="bg-emerald-50 border border-emerald-100 p-4 rounded-xl flex items-center gap-3">

            <Clock className="text-emerald-600" />

            <div>

              <p className="text-[10px] uppercase font-bold text-emerald-600">
                Estimasi Selesai
              </p>

              <p className="font-bold text-sm">
                1-2 Hari Kerja
              </p>

            </div>

          </div>

        </div>

        <div className="grid grid-cols-12 gap-8">

          <div className="col-span-8 space-y-8">

            {/* PROGRESS */}

            <div className="bg-white p-8 rounded-2xl border shadow-sm">

              <h2 className="font-black text-xl mb-8">
                Progress Verifikasi
              </h2>

              <div className="space-y-6">

                <ProgressItem
                  title="Pengajuan Diterima"
                  status={true}
                />

                <ProgressItem
                  title="Dokumen Diverifikasi"
                  status={
                    isDireview ||
                    isDisetujui ||
                    isDitolak
                  }
                />

                <ProgressItem
                  title="Sedang Direview"
                  status={
                    isDireview ||
                    isDisetujui ||
                    isDitolak
                  }
                />

                <ProgressItem
                  title="Keputusan Final"
                  status={
                    isDisetujui ||
                    isDitolak
                  }
                />

              </div>

            </div>

            {/* KEPUTUSAN FINAL */}

            <div className="bg-white p-8 rounded-2xl border shadow-sm">

              <h2 className="font-black text-xl mb-6">
                Keputusan Final
              </h2>

              {isMenunggu && (
                <div className="bg-amber-50 border border-amber-200 p-5 rounded-xl">
                  <p className="font-bold text-amber-700">
                    Pengajuan sedang menunggu review admin.
                  </p>
                </div>
              )}

              {isDireview && (
                <div className="bg-blue-50 border border-blue-200 p-5 rounded-xl">
                  <p className="font-bold text-blue-700">
                    Pengajuan sedang direview admin.
                  </p>
                </div>
              )}

              {isDisetujui && (
                <div className="bg-emerald-50 border border-emerald-200 p-5 rounded-xl">

                  <h3 className="font-black text-emerald-700 mb-3">
                    Pengajuan Disetujui
                  </h3>

                  <div className="mb-4">
                    <p className="text-xs uppercase font-bold text-slate-500">
                      Limit Disetujui
                    </p>

                    <p className="text-2xl font-black text-emerald-600">
                      {formatRupiah(
                        data?.limit_pinjaman_disetujui
                      )}
                    </p>
                  </div>

                  <p className="text-sm text-slate-600">
                    {data?.catatan_admin ||
                      "Tidak ada catatan admin"}
                  </p>

                </div>
              )}

              {isDitolak && (
                <div className="bg-red-50 border border-red-200 p-5 rounded-xl">

                  <h3 className="font-black text-red-700 mb-3">
                    Pengajuan Ditolak
                  </h3>

                  <p className="text-sm text-slate-600">
                    {data?.catatan_admin ||
                      "Tidak ada catatan admin"}
                  </p>

                </div>
              )}

            </div>

            {/* DOKUMEN */}

            <div className="bg-white p-8 rounded-2xl border shadow-sm">

              <h2 className="font-bold mb-6">
                Dokumen yang Diunggah
              </h2>

              <div className="grid grid-cols-2 gap-4">

                {dokumen.map((doc, index) => (

                  <button
                    key={index}
                    onClick={() =>
                      setSelectedDoc(doc)
                    }
                    className="p-4 border rounded-xl flex items-center gap-3 bg-slate-50 hover:border-emerald-500 transition-all text-left"
                  >

                    <FileText className="text-slate-400" />

                    <span className="font-semibold text-sm">
                      {doc.label}
                    </span>

                    <CheckCircle2
                      size={16}
                      className="text-emerald-500 ml-auto"
                    />

                  </button>

                ))}

              </div>

            </div>

          </div>

          {/* RIGHT */}

          <div className="col-span-4">

            <div className="bg-[#0f172a] text-white p-8 rounded-2xl sticky top-8">

              <h2 className="font-bold text-lg mb-6">
                Ringkasan Pinjaman
              </h2>

              <p className="text-slate-400 text-xs uppercase">
                Jumlah Pinjaman
              </p>

              <p className="font-bold text-xl mb-5">
                {formatRupiah(
                  data?.jumlah_pinjaman
                )}
              </p>

              <p className="text-slate-400 text-xs uppercase">
                Tenor
              </p>

              <p className="font-bold text-lg mb-5">
                {data?.tenor} Bulan
              </p>

              <p className="text-slate-400 text-xs uppercase">
                Status
              </p>

              <p className="font-bold text-lg">
                {data?.status_pengajuan}
              </p>

            </div>

          </div>

        </div>

      </main>

      {/* MODAL DOKUMEN */}

      {selectedDoc && (

        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-2xl p-8 max-w-3xl w-full relative">

            <button
              onClick={() =>
                setSelectedDoc(null)
              }
              className="absolute top-4 right-4 text-slate-400"
            >
              <X />
            </button>

            <h2 className="text-xl font-black mb-4">
              {selectedDoc.label}
            </h2>

            <div className="w-full h-[500px] bg-slate-100 rounded-lg overflow-hidden">

              <img
                src={`http://localhost:8000/storage/${selectedDoc.file}`}
                alt={selectedDoc.label}
                className="w-full h-full object-contain"
              />

            </div>

          </div>

        </div>

      )}

    </div>
  );
}

function ProgressItem({
  title,
  status,
}) {

  return (
    <div className="flex items-center gap-4">

      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center ${
          status
            ? "bg-emerald-500 text-white"
            : "bg-slate-200 text-slate-400"
        }`}
      >

        <CheckCircle2 size={18} />

      </div>

      <div>

        <p className="font-bold">
          {title}
        </p>

        <p className="text-xs text-slate-400">
          {status
            ? "Selesai"
            : "Menunggu"}
        </p>

      </div>

    </div>
  );
}
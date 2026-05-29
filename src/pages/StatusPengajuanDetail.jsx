import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import {
  Check,
  FileText,
  ShieldCheck,
  BadgeDollarSign,
  XCircle,
  ChevronLeft,
  Store,
  Wallet,
  Loader2,
} from "lucide-react";

import api from "../api/axios";
import { Sidebar } from "../components/Sidebar";

export default function StatusPengajuanDetail() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [loading, setLoading] = useState(true);
  const [data, setData] = useState(null);

  // =========================
  // GET DETAIL PENGAJUAN
  // =========================
  const getDetailPengajuan = async () => {
    try {
      const response = await api.get(
        `/api/status-pengajuan/${id}`
      );

      console.log("RESPONSE API:", response.data);

      // SUPPORT SEMUA FORMAT RESPONSE
      const result =
        response.data?.data || response.data;

      setData(result);

    } catch (error) {
      console.log("ERROR DETAIL:", error);
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // AUTO REFRESH REALTIME
  // =========================
  useEffect(() => {
    if (!id) return;

    getDetailPengajuan();

    const interval = setInterval(() => {
      getDetailPengajuan();
    }, 5000);

    return () => clearInterval(interval);

  }, [id]);

  // =========================
  // FORMAT RUPIAH
  // =========================
  const formatRupiah = (num) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(num || 0);

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <div className="flex bg-[#F8FAFC] min-h-screen">
        <Sidebar />

        <main className="flex-1 ml-64 p-10 flex items-center justify-center">
          <div className="font-black text-slate-400">
            Memuat data pengajuan...
          </div>
        </main>
      </div>
    );
  }

  // =========================
  // DATA PINJAMAN
  // =========================
  const pinjaman = Number(
    data?.jumlah_pinjaman || 0
  );

  const tenor = Number(
    data?.tenor || 1
  );

  const bunga = Number(
    data?.bunga || 12
  );

  const angsuranPokok =
    pinjaman / tenor;

  const bungaBulanan =
    (pinjaman * (bunga / 100)) / tenor;

  const totalCicilan =
    angsuranPokok + bungaBulanan;

  // =========================
  // STATUS STEP
  // =========================
  const statusSteps = [
    {
      id: 1,
      label: "Pengajuan Terkirim",
      desc: "Data telah diterima",
    },
    {
      id: 2,
      label: "Verifikasi Dokumen",
      desc: "Memeriksa berkas",
    },
    {
      id: 3,
      label: "Analisis Kredit",
      desc: "Penilaian kelayakan",
    },
    {
      id: 4,
      label: "Keputusan Final",
      desc: "Penerbitan kontrak",
    },
  ];

  const getStepStatus = (
    stepId,
    currentStatus
  ) => {

    const statusMap = {
      Pengajuan: 1,
      Menunggu: 2,
      Direview: 3,
      Disetujui: 4,
      Ditolak: 4,
    };

    const currentStepId =
      statusMap[currentStatus] || 1;

    if (stepId < currentStepId)
      return "completed";

    if (stepId === currentStepId)
      return "active";

    return "pending";
  };

  // =========================
  // DOKUMEN
  // =========================
  const dokumenIdentitas = [
    {
      label: "KTP & Foto Diri",
      file: data?.bukti_ktp_diri,
      icon: <ShieldCheck size={18} />,
    },
    {
      label: "Foto Tempat Usaha",
      file: data?.foto_tempat_usaha,
      icon: <Store size={18} />,
    },
    {
      label: "Surat Izin Usaha",
      file: data?.surat_izin_usaha,
      icon: <FileText size={18} />,
    },
  ];

  const dokumenKeuangan = [
    {
      label: "Laporan Arus Kas",
      file: data?.laporan_arus_kas,
      icon: <Wallet size={18} />,
    },
    {
      label: "Pendapatan Bulanan",
      file: data?.pendapatan_bulanan,
      icon: <BadgeDollarSign size={18} />,
    },
    {
      label: "Rekening Koran",
      file: data?.rekening_koran,
      icon: <FileText size={18} />,
    },
  ];

  const dokumenAset = [
    {
      label: "Foto Aset",
      file: data?.foto_aset,
      icon: <Store size={18} />,
    },
    {
      label: "STNK / BPKB",
      file: data?.stnk_bpkb,
      icon: <FileText size={18} />,
    },
  ];

  const renderDocs = (
    title,
    docs
  ) => (
    <div className="mb-8">

      <h4 className="font-black text-sm mb-4">
        {title}
      </h4>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {docs.map((doc, i) => (

          <a
            key={i}
            href={
              doc.file
                ? `http://127.0.0.1:8000/storage/${doc.file}`
                : "#"
            }
            target="_blank"
            rel="noreferrer"
            className={`p-4 border rounded-xl flex justify-between items-center transition-all ${
              doc.file
                ? "bg-white border-slate-200"
                : "bg-slate-50 opacity-50 cursor-not-allowed"
            }`}
          >

            <div className="flex items-center gap-3">

              {doc.icon}

              <div>

                <p className="font-bold text-xs">
                  {doc.label}
                </p>

                <p className="text-[10px] text-slate-400">
                  {doc.file
                    ? "Tersedia"
                    : "Belum diunggah"}
                </p>

              </div>
            </div>

            {doc.file ? (
              <Check
                size={16}
                className="text-green-500"
              />
            ) : (
              <XCircle
                size={16}
                className="text-slate-300"
              />
            )}
          </a>
        ))}
      </div>
    </div>
  );

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen">

      <Sidebar />

      <main className="flex-1 ml-64 p-10">

        {/* HEADER */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-xs font-bold text-slate-500 mb-6"
        >
          <ChevronLeft size={16} />
          Kembali
        </button>

        <h1 className="text-3xl font-black mb-1">
          Status Pengajuan
        </h1>

        <p className="text-slate-400 text-sm mb-8">
          ID Referensi:
          {" "}
          #{data?.id_pinjaman || id}
        </p>

        {/* GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* LEFT */}
          <div className="lg:col-span-2 space-y-8">

            {/* PROGRESS */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">

              <h3 className="font-black mb-8">
                Progress Verifikasi
              </h3>

              {statusSteps.map(
                (step, index) => {

                  const stepStatus =
                    getStepStatus(
                      step.id,
                      data?.status_pengajuan
                    );

                  return (
                    <div
                      key={step.id}
                      className="flex gap-4"
                    >

                      {/* ICON */}
                      <div className="flex flex-col items-center">

                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                            stepStatus === "completed"
                              ? "bg-green-500 border-green-500"
                              : stepStatus === "active"
                              ? "bg-white border-green-500"
                              : "bg-slate-100 border-slate-200"
                          }`}
                        >

                          {stepStatus ===
                          "completed" ? (
                            <Check
                              size={16}
                              className="text-white"
                            />
                          ) : stepStatus ===
                            "active" ? (
                            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          ) : (
                            <div className="w-3 h-3 bg-slate-300 rounded-full"></div>
                          )}
                        </div>

                        {index <
                          statusSteps.length -
                            1 && (
                          <div
                            className={`w-0.5 h-10 my-1 ${
                              stepStatus ===
                              "completed"
                                ? "bg-green-500"
                                : "bg-slate-200"
                            }`}
                          />
                        )}
                      </div>

                      {/* CONTENT */}
                      <div className="pb-6">

                        <h4
                          className={`font-bold text-sm ${
                            stepStatus ===
                            "pending"
                              ? "text-slate-400"
                              : "text-slate-900"
                          }`}
                        >
                          {step.label}
                        </h4>

                        <p className="text-[11px] text-slate-400">
                          {step.desc}
                        </p>

                        {stepStatus ===
                          "active" && (
                          <span className="flex items-center gap-1 mt-2 text-[9px] font-black text-green-600 bg-green-50 px-2 py-1 rounded-full w-fit">

                            <Loader2
                              size={10}
                              className="animate-spin"
                            />

                            DIPROSES

                          </span>
                        )}
                      </div>
                    </div>
                  );
                }
              )}
            </div>

            {/* DOKUMEN */}
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">

              <h3 className="font-black mb-6">
                Dokumen Pendukung
              </h3>

              {renderDocs(
                "1. Identitas & Eksistensi",
                dokumenIdentitas
              )}

              {renderDocs(
                "2. Dokumen Keuangan",
                dokumenKeuangan
              )}

              {renderDocs(
                "3. Aset & Jaminan (Opsional)",
                dokumenAset
              )}

            </div>
          </div>

          {/* RIGHT */}
          <div className="bg-[#18255A] text-white rounded-3xl p-8 h-fit lg:sticky lg:top-10">

            <h3 className="text-lg font-black mb-6">
              Ringkasan Pinjaman
            </h3>

            {/* NAMA BISNIS */}
            <p className="text-slate-400 text-xs uppercase tracking-widest mb-1">
              Nama Bisnis
            </p>

            <p className="font-bold text-lg">
              {data?.nama_bisnis || "-"}
            </p>

            {/* KATEGORI */}
            <p className="text-slate-400 text-xs uppercase tracking-widest mt-6 mb-1">
              Kategori Bisnis
            </p>

            <p className="font-bold text-sm">
              {data?.kategori_bisnis || "-"}
            </p>

            {/* NOMINAL */}
            <p className="text-slate-400 text-xs uppercase tracking-widest mt-6 mb-1">
              Jumlah Pinjaman
            </p>

            <p className="text-3xl font-black text-green-400">
              {formatRupiah(pinjaman)}
            </p>

            {/* DETAIL */}
            <div className="mt-8 space-y-4 border-t border-white/10 pt-6">

              <div className="flex justify-between text-sm">
                <span className="text-slate-300">
                  Tenor
                </span>

                <span className="font-bold">
                  {tenor} Bulan
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-slate-300">
                  Bunga
                </span>

                <span className="font-bold">
                  {bunga}%
                </span>
              </div>

              <div className="flex justify-between text-sm pt-2 border-t border-white/10">

                <span className="text-white">
                  Estimasi Cicilan
                </span>

                <span className="font-bold text-green-400">
                  {formatRupiah(
                    totalCicilan
                  )}
                  /bln
                </span>
              </div>

              {/* STATUS */}
              <div className="flex justify-between text-sm pt-2 border-t border-white/10">

                <span className="text-white">
                  Status
                </span>

                <span className="font-bold">
                  {data?.status_pengajuan}
                </span>
              </div>

            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
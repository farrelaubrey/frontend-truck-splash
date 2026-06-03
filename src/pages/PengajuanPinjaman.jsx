  import { useState } from "react";
  import { useNavigate, useLocation } from "react-router-dom";
  import {
    Check,
    ChevronRight,
    Upload,
    LucideTruck,
    Shield,
    Wallet,
    Eye,
    Trash2,
  } from "lucide-react";

  import api from "../api/axios";

  export default function PengajuanPinjaman() {
    const navigate = useNavigate();
    const location = useLocation();
    const paket = location.state?.paket;

    // =========================
    // STEP
    // =========================
    const [step, setStep] = useState(1);
    const [loading, setLoading] = useState(false);

    // =========================
    // INFORMASI DASAR
    // =========================
    const [namaBisnis, setNamaBisnis] = useState("");
    const [alamat, setAlamat] = useState("");
    const [lamaOperasi, setLamaOperasi] = useState("");

    // =========================
    // DROPDOWN
    // =========================
    const [isKategoriOpen, setIsKategoriOpen] = useState(false);

    const [selectedKategori, setSelectedKategori] =
      useState("Pilih Kategori");

    const kategoriOptions = [
      "Usaha Mikro",
      "Usaha Kecil",
      "Usaha Menengah",
    ];

    // =========================
    // FILE
    // =========================
    const [ktpFile, setKtpFile] = useState(null);
    const [fotoUsaha, setFotoUsaha] = useState(null);
    const [izinUsaha, setIzinUsaha] = useState(null);

    const [arusKas, setArusKas] = useState(null);
    const [pendapatan, setPendapatan] = useState(null);
    const [rekening, setRekening] = useState(null);

    const [fotoAset, setFotoAset] = useState(null);
    const [bpkb, setBpkb] = useState(null);

    // =========================
    // SIMULASI
    // =========================
  const parseNominal = (value) => {
    if (value == null) return 0;
    if (typeof value === "number") return value;
    return Number(String(value).replace(/[^0-9]/g, "")) || 0;
  };

  const plafon = parseNominal(paket?.nominal);

  const tenor = Number(paket?.tenor ?? 0);
  const bunga = Number(paket?.bunga ?? 0);
  const admin = 100000;

  const totalDiterima = Math.max(plafon - admin, 0);

  const angsuranPokok = tenor ? plafon / tenor : 0;
  const bungaBulanan = tenor ? (plafon * (bunga / 100)) / tenor : 0;

  const totalCicilan = angsuranPokok + bungaBulanan;
    // =========================
    // FORMAT RUPIAH
    // =========================
    const formatRupiah = (number) => {
      return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0,
      }).format(number);
    };

    // =========================
    // VALIDASI STEP 1
    // =========================
    const validateStep1 = () => {
      if (!namaBisnis.trim()) {
        alert("Nama bisnis wajib diisi");
        return false;
      }

      if (selectedKategori === "Pilih Kategori") {
        alert("Kategori bisnis wajib dipilih");
        return false;
      }

      if (!alamat.trim()) {
        alert("Alamat bisnis wajib diisi");
        return false;
      }

      if (!lamaOperasi) {
        alert("Lama beroperasi wajib dipilih");
        return false;
      }

      return true;
    };

    // =========================
    // VALIDASI STEP 2
    // =========================
    const validateStep2 = () => {
      // =====================
      // IDENTITAS
      // =====================
      if (!ktpFile) {
        alert("KTP & Foto Diri wajib diupload");
        return false;
      }

      if (!fotoUsaha) {
        alert("Foto Tempat Usaha wajib diupload");
        return false;
      }

      if (!izinUsaha) {
        alert("Surat Izin Usaha wajib diupload");
        return false;
      }

      // =====================
      // KEUANGAN
      // =====================
      if (!arusKas) {
        alert("Laporan Arus Kas wajib diupload");
        return false;
      }

      if (!pendapatan) {
        alert("Pendapatan Bulanan wajib diupload");
        return false;
      }

      if (!rekening) {
        alert("Rekening Koran wajib diupload");
        return false;
      }

      return true;
    };

    // =========================
    // NEXT
    // =========================
    const handleNext = async () => {
      if (step === 1) {
        if (!validateStep1()) return;

        setStep(2);

      } else if (step === 2) {
        if (!validateStep2()) return;

        setStep(3);

      } else if (step === 3) {
        setLoading(true);
        try {

          // =========================
          // FORM DATA
          // =========================
          const formData = new FormData();

          // =========================
          // INFORMASI DASAR
          // =========================
          formData.append("nama_bisnis", namaBisnis);
          formData.append("kategori_bisnis", selectedKategori);
          formData.append("alamat_lengkap", alamat);
          formData.append("lama_beroperasi", lamaOperasi);

          // =========================
          // FILE WAJIB
          // =========================
          formData.append("bukti_ktp_diri", ktpFile);
          formData.append("foto_tempat_usaha", fotoUsaha);
          formData.append("surat_izin_usaha", izinUsaha);

          formData.append("laporan_arus_kas", arusKas);
          formData.append("pendapatan_bulanan", pendapatan);
          formData.append("rekening_koran", rekening);

          // =========================
          // FILE OPTIONAL
          // =========================
          if (fotoAset) {
            formData.append("foto_aset", fotoAset);
          }

          if (bpkb) {
            formData.append("stnk_bpkb", bpkb);
          }

          // =========================
          // SIMULASI
          // =========================
          formData.append("jumlah_pinjaman", plafon);
          formData.append("tenor", tenor);
          formData.append("bunga", bunga);

          // =========================
          // SUBMIT API
          // =========================
          const response = await api.post(
            "/pengajuan-pinjaman",formData,
            {
              withCredentials: true,
              headers: {
                "Content-Type": "multipart/form-data",
              },
            } 
          );

          console.log(response.data);

          alert("Pengajuan berhasil dikirim");

          navigate("/riwayat");

        } catch (error) {

          console.log(error);

          console.log(error.response?.data);

          if (error.response?.status === 401) {
            alert("Silahkan login terlebih dahulu");
            navigate("/login");
            return;
          }

          if (error.response?.status === 404) {
            alert("Route API tidak ditemukan");
            return;
          }

          if (error.response?.status === 422) {
            console.log(error.response.data.errors);

            alert("Validasi gagal, cek console");
            return;
          }

          alert(
            error.response?.data?.message ||
              "Terjadi kesalahan server"
          );
        }
        finally {
          setLoading(false); 
        }
      }
    };

    const handleFinish = () => {
      navigate("/DashboardUser");
    };

    return (
      <div className="min-h-screen bg-[#F8FAFC] font-sans text-[#0f172a] flex flex-col">

        {/* NAVBAR */}
        <nav className="bg-[#0F172A] text-white py-5 px-12 flex items-center justify-between shadow-sm">

          <div className="flex items-center gap-2">
            <LucideTruck
              className="text-white"
              size={24}
            />

            <h1 className="text-xl font-bold tracking-tight">
              Truck Splash
            </h1>
          </div>

          <button
            onClick={() => navigate(-1)}
            className="text-[10px] font-bold text-slate-400 hover:text-white transition-colors uppercase tracking-widest"
          >
            Batal & Kembali
          </button>
        </nav>

        <main className="flex-1 max-w-7xl mx-auto w-full p-12">

          {/* HEADER */}
          {step < 4 && (
            <div className="mb-12">

              <h2 className="text-4xl font-bold tracking-tight mb-2">
                Langkah Menuju Pertumbuhan.
              </h2>

              <p className="text-slate-500 text-sm max-w-2xl font-medium">
                Isi detail profil bisnis Anda untuk membantu kami memahami
                potensi usaha Anda dalam ekosistem digital kami.
              </p>

            </div>
          )}

          {step < 4 ? (
            <div className="flex gap-10">

              {/* SIDEBAR */}
              <aside className="w-72 flex-shrink-0">

                <div className="bg-white rounded-3xl p-8 border border-slate-100 shadow-sm space-y-8">

                  <p className="text-[10px] font-black text-green-500 uppercase tracking-[0.2em] mb-4">
                    Langkah {step} dari 3
                  </p>

                  <h3 className="font-bold text-lg mb-6">
                    Profil Bisnis
                  </h3>

                  <div className="space-y-6">

                    <StepIndicator
                      id={1}
                      label="Informasi Dasar"
                      active={step === 1}
                      done={step > 1}
                    />

                    <StepIndicator
                      id={2}
                      label="Dokumen Legalitas"
                      active={step === 2}
                      done={step > 2}
                    />

                    <StepIndicator
                      id={3}
                      label="Analisis Keuangan"
                      active={step === 3}
                      done={step > 3}
                    />

                  </div>
                </div>
              </aside>

              {/* CONTENT */}
              <section className="flex-1">

                <div className="bg-white rounded-[2rem] border border-slate-100 shadow-sm p-12 min-h-[500px] flex flex-col">

                  {/* ===================================== */}
                  {/* STEP 1 */}
                  {/* ===================================== */}
                  {step === 1 && (
                    <div className="space-y-8 flex-1">

                      {/* NAMA BISNIS */}
                      <div>

                        <Label>Nama Bisnis</Label>

                        <input
                          type="text"
                          value={namaBisnis}
                          onChange={(e) =>
                            setNamaBisnis(e.target.value)
                          }
                          placeholder="Contoh: Bengkel Maju Jaya"
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-green-500"
                        />

                      </div>

                      {/* KATEGORI */}
                      <div className="relative">

                        <Label>Kategori Bisnis</Label>

                        <button
                          type="button"
                          onClick={() =>
                            setIsKategoriOpen(!isKategoriOpen)
                          }
                          className="w-full flex items-center justify-between bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold"
                        >

                          <span>{selectedKategori}</span>

                          <ChevronRight
                            size={18}
                            className={`transition-transform ${
                              isKategoriOpen ? "rotate-90" : ""
                            }`}
                          />

                        </button>

                        {isKategoriOpen && (
                          <div className="absolute z-50 w-full mt-2 bg-white border border-slate-100 rounded-2xl shadow-xl overflow-hidden">

                            {kategoriOptions.map((option) => (
                              <button
                                key={option}
                                onClick={() => {
                                  setSelectedKategori(option);
                                  setIsKategoriOpen(false);
                                }}
                                className="w-full text-left px-6 py-4 text-sm font-bold hover:bg-green-50 flex items-center justify-between"
                              >

                                {option}

                                {selectedKategori === option && (
                                  <Check
                                    size={16}
                                    className="text-green-500"
                                  />
                                )}

                              </button>
                            ))}

                          </div>
                        )}
                      </div>

                      {/* ALAMAT */}
                      <div>

                        <Label>Alamat Lengkap Operasional</Label>

                        <textarea
                          rows="4"
                          value={alamat}
                          onChange={(e) =>
                            setAlamat(e.target.value)
                          }
                          placeholder="Jl. Raya Utama No. 123..."
                          className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 text-sm font-bold outline-none focus:border-green-500"
                        />

                      </div>

                      {/* LAMA OPERASI */}
                      <div>

                        <Label>Lama Beroperasi</Label>

                        <div className="grid grid-cols-4 gap-3">

                          {[
                            "< 1 Tahun",
                            "1 - 2 Tahun",
                            "2 - 5 Tahun",
                            "> 5 Tahun",
                          ].map((t) => (
                            <button
                              key={t}
                              onClick={() => setLamaOperasi(t)}
                              className={`py-3 px-2 rounded-xl border text-[11px] font-bold transition-all ${
                                lamaOperasi === t
                                  ? "bg-green-500 text-white border-green-500"
                                  : "bg-slate-50 border-slate-100 text-slate-600"
                              }`}
                            >
                              {t}
                            </button>
                          ))}

                        </div>
                      </div>
                    </div>
                  )}

                  {/* ===================================== */}
                  {/* STEP 2 */}
                  {/* ===================================== */}
                  {step === 2 && (
                    <div className="space-y-10 flex-1 overflow-y-auto">

                      {/* IDENTITAS */}
                      <section>

                        <div className="flex items-center gap-3 mb-6">

                          <Shield
                            size={18}
                            className="text-blue-600"
                          />

                          <h4 className="font-black text-[11px] uppercase tracking-widest text-slate-400">
                            1. Identitas & Eksistensi
                          </h4>

                        </div>

                        <div className="grid grid-cols-2 gap-4">

                          <UploadCard
                            title="KTP & Foto Diri"
                            desc="Verifikasi data pribadi pemohon"
                            file={ktpFile}
                            setFile={setKtpFile}
                          />

                          <UploadCard
                            title="Foto Tempat Usaha"
                            desc="Bukti fisik operasional bisnis"
                            file={fotoUsaha}
                            setFile={setFotoUsaha}
                          />

                          <UploadCard
                            title="Surat Izin Usaha"
                            desc="Legalitas resmi pemerintah"
                            file={izinUsaha}
                            setFile={setIzinUsaha}
                            full
                          />

                        </div>
                      </section>

                      {/* KEUANGAN */}
                      <section>

                        <div className="flex items-center gap-3 mb-6">

                          <Wallet
                            size={18}
                            className="text-emerald-600"
                          />

                          <h4 className="font-black text-[11px] uppercase tracking-widest text-slate-400">
                            2. Dokumen Keuangan
                          </h4>

                        </div>

                        <div className="grid grid-cols-2 gap-4">

                          <UploadCard
                            title="Laporan Arus Kas"
                            desc="Catatan uang masuk & keluar"
                            file={arusKas}
                            setFile={setArusKas}
                          />

                          <UploadCard
                            title="Pendapatan Bulanan"
                            desc="Rekapitulasi laba bersih"
                            file={pendapatan}
                            setFile={setPendapatan}
                          />

                          <UploadCard
                            title="Rekening Koran"
                            desc="Transaksi 3 bulan terakhir"
                            file={rekening}
                            setFile={setRekening}
                            full
                          />

                        </div>
                      </section>

                      {/* ASET */}
                      <section>

                        <div className="flex items-center gap-3 mb-6">

                          <LucideTruck
                            size={18}
                            className="text-orange-600"
                          />

                          <h4 className="font-black text-[11px] uppercase tracking-widest text-slate-400">
                            3. Aset & Jaminan
                          </h4>

                        </div>

                        <div className="grid grid-cols-2 gap-4">

                          <UploadCard
                            title="Foto Aset"
                            desc="Kendaraan / mesin usaha"
                            file={fotoAset}
                            setFile={setFotoAset}
                          />

                          <UploadCard
                            title="STNK / BPKB"
                            desc="Validasi kepemilikan aset"
                            file={bpkb}
                            setFile={setBpkb}
                          />

                        </div>
                      </section>
                    </div>
                  )}

                  {/* ===================================== */}
                  {/* STEP 3 */}
                  {/* ===================================== */}
                  {step === 3 && (
                    <div className="space-y-6 flex-1">

                      {/* RINGKASAN */}
                      <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">

                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
                          Ringkasan Pinjaman
                        </p>

                        <div className="flex justify-between items-start mb-8">

                          <div>
                            <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase">
                              Plafon Pinjaman
                            </p>

                            <p className="text-4xl font-black tracking-tight">
                              {formatRupiah(plafon)}
                            </p>
                          </div>

                          <div className="text-right">
                            <p className="text-[10px] font-bold text-slate-400 mb-1 uppercase">
                              Tenor
                            </p>

                            <p className="text-2xl font-black">
                              {tenor} Bulan
                            </p>
                          </div>

                        </div>

                        <div className="space-y-4 pt-6 border-t border-slate-50 text-[13px] font-bold">

                          <div className="flex justify-between text-slate-500">
                            <span>Suku Bunga</span>

                            <span className="text-slate-900">
                              {bunga}%
                            </span>
                          </div>

                          <div className="flex justify-between text-slate-500">
                            <span>Biaya Administrasi</span>

                            <span className="text-slate-900">
                              {formatRupiah(admin)}
                            </span>
                          </div>

                          <div className="flex justify-between p-4 bg-green-50 text-green-700 rounded-xl text-lg font-black mt-4">

                            <span>Total Diterima</span>

                            <span>
                              {formatRupiah(totalDiterima)}
                            </span>

                          </div>
                        </div>
                      </div>

                      {/* CICILAN */}
                      <div className="bg-white border border-slate-100 rounded-3xl p-8">

                        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-6">
                          Simulasi Cicilan Bulanan
                        </p>

                        <div className="space-y-3 text-sm font-bold">

                          <div className="flex justify-between text-slate-500">
                            <span>Angsuran Pokok</span>

                            <span className="text-slate-900">
                              {formatRupiah(angsuranPokok)}
                            </span>
                          </div>

                          <div className="flex justify-between text-slate-500 border-b border-slate-50 pb-3">

                            <span>Bunga</span>

                            <span className="text-slate-900">
                              {formatRupiah(bungaBulanan)}
                            </span>

                          </div>

                          <div className="flex justify-between pt-2 text-green-600 text-xl font-black">

                            <span>Total Cicilan</span>

                            <span>
                              {formatRupiah(totalCicilan)}
                            </span>

                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* FOOTER */}
                  <div className="mt-12 flex gap-4 pt-8 border-t border-slate-50">

                    <button
                      onClick={() =>
                        step > 1
                          ? setStep(step - 1)
                          : navigate(-1)
                      }
                      className="flex-1 py-4 bg-white border border-slate-200 rounded-2xl font-black text-xs uppercase tracking-widest text-slate-400"
                    >
                      Kembali
                    </button>

                    <button
                      disabled={loading}
                      onClick={handleNext}
                      className="flex-[2] bg-[#10b981] text-white py-4 rounded-2xl font-black text-xs uppercase tracking-[0.2em] flex items-center justify-center gap-2"
                    >
                      {loading ? "Memproses..." : (step === 3 ? "Ajukan Sekarang" : "Lanjutkan")}
                      {!loading && <ChevronRight size={16} strokeWidth={3} />}
                    </button>
                  </div>
                </div>
              </section>
            </div>
          ) : (

            // SUCCESS
            <div className="h-[70vh] flex flex-col items-center justify-center text-center">

              <div className="w-24 h-24 bg-green-500 text-white rounded-full flex items-center justify-center mb-10">

                <Check
                  size={48}
                  strokeWidth={4}
                />

              </div>

              <h2 className="text-4xl font-black mb-4">
                Pengajuan Berhasil Dikirim!
              </h2>

              <p className="text-slate-500 max-w-lg mb-12">
                Terima kasih telah mempercayakan Truck Splash.
              </p>

              <button
                onClick={handleFinish}
                className="bg-[#10b981] text-white px-16 py-4 rounded-2xl font-black text-sm uppercase tracking-widest"
              >
                Kembali ke Beranda
              </button>

            </div>
          )}
        </main>
      </div>
    );
  }

  // =========================
  // LABEL
  // =========================
  function Label({ children }) {
    return (
      <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] block mb-4 ml-1">
        {children} </label> );}

  // =========================
  // STEP INDICATOR
  // =========================
  function StepIndicator({id, label, active, done,}) {
    return (
      <div className="flex items-center gap-5">
        <div
          className={`w-8 h-8 rounded-full flex items-center justify-center font-black text-xs ${
            done
              ? "bg-[#0f172a] text-white"
              : active
              ? "bg-green-500 text-white"
              : "bg-slate-100 text-slate-300"
          }`}
        >

          {done ? (<Check
              size={14}
              strokeWidth={4} /> ) : ( id) }
          </div>

        <p
          className={`font-bold text-[13px] ${
            active
              ? "text-slate-900"
              : "text-slate-400"  }`}
        >
          {label}
        </p>

      </div>
    );
  }

  // =========================
  // UPLOAD CARD
  // =========================
  function UploadCard({title, desc, file, setFile, full = false, }) {
   const [showPreview, setShowPreview] =
      useState(false);

    const removeFile = () => {
      setFile(null);
      setShowPreview(false);
    };

    const fileURL = file
      ? URL.createObjectURL(file)
      : null;

    const isImage =
      file &&
      file.type.startsWith("image/");

    const isPDF =
      file &&
      file.type === "application/pdf";

    return (
      <>
        <div
          className={`p-5 border border-slate-100 rounded-2xl bg-slate-50/50 hover:border-green-400 hover:bg-white transition-all ${
            full ? "col-span-2" : "" }`} >

          {/* HEADER */}
          <div className="flex items-center justify-between mb-4">

            <div className="w-10 h-10 bg-white rounded-xl border border-slate-100 flex items-center justify-center text-slate-400 shadow-sm">

              <Upload size={16} />

            </div>

            <label className="text-[9px] cursor-pointer font-black uppercase tracking-widest bg-[#0f172a] text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition-all">

              Upload

              <input
                type="file"
                className="hidden"
                accept=".jpg,.jpeg,.png,.pdf"
                onChange={(e) =>
                  setFile(e.target.files[0])
                }
              />

            </label>
          </div>

          {/* TITLE */}
          <p className="font-bold text-[12px] text-slate-800">
            {title}
          </p>

          <p className="text-[10px] text-slate-400 font-medium mt-1">
            {desc}
          </p>

          {/* SUCCESS */}
          {file && (
            <div className="mt-4 bg-green-50 border border-green-200 rounded-2xl p-4">

              <div className="flex items-start justify-between gap-3">

                <div className="overflow-hidden">

                  <p className="text-[10px] font-black uppercase tracking-widest text-green-600 mb-1">
                    Dokumen Berhasil Upload
                  </p>

                  <p className="text-[11px] text-slate-700 font-bold break-all">
                    {file.name}
                  </p>

                  <p className="text-[10px] text-slate-400 mt-1">
                    {(file.size / 1024 / 1024).toFixed(2)} MB
                  </p>

                </div>

                <div className="w-3 h-3 rounded-full bg-green-500 mt-1 animate-pulse"></div>

              </div>

              {/* ACTION */}
              <div className="flex gap-2 mt-4">

                <button
                  onClick={() =>
                    setShowPreview(true)
                  }
                  className="flex items-center gap-1 text-[10px] font-black bg-white border border-slate-200 px-4 py-2 rounded-xl hover:bg-slate-50 transition-all"
                >

                  <Eye size={12} />

                  Lihat

                </button>

                <button
                  onClick={removeFile}
                  className="flex items-center gap-1 text-[10px] font-black bg-red-500 text-white px-4 py-2 rounded-xl hover:bg-red-600 transition-all"
                >

                  <Trash2 size={12} />

                  Hapus

                </button>

              </div>
            </div>
          )}
        </div>

        {/* MODAL */}
        {showPreview && file && (
          <div className="fixed inset-0 z-[999] bg-black/70 backdrop-blur-sm flex items-center justify-center p-6">

            <div className="bg-white w-full max-w-5xl h-[90vh] rounded-3xl overflow-hidden shadow-2xl flex flex-col">

              {/* HEADER */}
              <div className="flex items-center justify-between px-6 py-5 border-b border-slate-100">

                <div>

                  <p className="text-[10px] font-black uppercase tracking-widest text-green-500 mb-1">
                    Preview Dokumen
                  </p>

                  <h2 className="font-black text-lg text-slate-900 break-all">
                    {file.name}
                  </h2>

                </div>

                <button
                  onClick={() =>
                    setShowPreview(false)
                  }
                  className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 transition-all font-black text-slate-500"
                >
                  ✕
                </button>

              </div>

              {/* BODY */}
              <div className="flex-1 bg-slate-100 overflow-auto flex items-center justify-center p-4">

                {isImage && (
                  <img
                    src={fileURL}
                    alt="preview"
                    className="max-h-full max-w-full rounded-2xl shadow-xl object-contain"
                  />
                )}

                {isPDF && (
                  <iframe
                    src={fileURL}
                    title="PDF Preview"
                    className="w-full h-full rounded-2xl bg-white"
                  />
                )}

                {!isImage && !isPDF && (
                  <div className="text-center">

                    <p className="font-black text-slate-700 mb-2">
                      Preview tidak tersedia
                    </p>

                    <p className="text-sm text-slate-400">
                      Format file tidak didukung
                    </p>

                  </div>
                )}
              </div>

              {/* FOOTER */}
              <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3 bg-white">

                <button
                  onClick={removeFile}
                  className="px-5 py-3 rounded-xl bg-red-500 text-white text-xs font-black uppercase tracking-widest hover:bg-red-600 transition-all"
                >
                  Hapus Dokumen
                </button>

                <button
                  onClick={() =>
                    setShowPreview(false)
                  }
                  className="px-5 py-3 rounded-xl bg-[#10b981] text-white text-xs font-black uppercase tracking-widest hover:bg-[#0da372] transition-all"
                >
                  Tutup Preview
                </button>

              </div>
            </div>
          </div>
        )}
      </>
    );
  }
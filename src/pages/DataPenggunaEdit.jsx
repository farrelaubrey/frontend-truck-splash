import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { SidebarAdmin } from "../components/SidebarAdmin";
import { ArrowLeft, Save } from "lucide-react";

export default function DataPenggunaEdit() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [form, setForm] = useState({
    nama_lengkap: "",
    email: "",
    nomor_telpon: "",
    status_akun: "",
    limit_pinjaman: "",
  });

  useEffect(() => {
    fetchUser();
  }, []);

  const fetchUser = async () => {
    try {
      const res = await api.get(`/admin/pengguna/${id}`);

      setForm({
        nama_lengkap: res.data.user.nama_lengkap || "",
        email: res.data.user.email || "",
        nomor_telpon: res.data.user.nomor_telpon || "",
        status_akun: res.data.user.status_akun || "",
        limit_pinjaman: res.data.user.limit_pinjaman || "",
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await api.put(
        `/admin/pengguna/${id}`,
        form
      );

      alert("Data berhasil diperbarui");

      navigate(`/DataPengguna/${id}`);
    } catch (error) {
      console.log(error);
      alert("Gagal memperbarui data");
    }
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC]">
      <SidebarAdmin />

      <div className="flex-1 ml-64 p-10">

        {/* HEADER */}
        <div className="flex justify-between items-start mb-10">
          <div className="flex items-start gap-6">

            <button
              onClick={() =>
                navigate(`/DataPengguna/${id}`)
              }
              className="w-12 h-12 rounded-full border border-slate-200 bg-white flex items-center justify-center hover:bg-slate-50"
            >
              <ArrowLeft className="text-slate-600" />
            </button>

            <div>
              <div className="flex items-center gap-4 mb-2">
                <h1 className="text-5xl font-black text-slate-900">
                  Ubah Data Profil
                </h1>

                <span className="bg-emerald-100 text-emerald-700 px-4 py-1 rounded-full text-xs font-black uppercase">
                  {form.nama_lengkap}
                </span>
              </div>

              <p className="text-slate-400 font-medium">
                User ID :
                <span className="text-slate-600 font-bold ml-2">
                  {id}
                </span>
              </p>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() =>
                navigate(`/DataPengguna/${id}`)
              }
              className="h-14 px-8 rounded-2xl border border-slate-200 bg-white font-black text-sm"
            >
              Batal
            </button>

            <button
              onClick={handleSubmit}
              className="h-14 px-8 rounded-2xl bg-emerald-600 text-white font-black text-sm flex items-center gap-3"
            >
              <Save size={18} />
              Simpan Perubahan
            </button>
          </div>
        </div>

        {/* FORM */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-12 shadow-sm">

          <h2 className="text-3xl font-black text-slate-900 mb-10">
            Informasi Pengguna
          </h2>

          <div className="grid grid-cols-2 gap-8">

            <div>
              <label className="block mb-2 font-bold">
                Nama Lengkap
              </label>

              <input
                type="text"
                name="nama_lengkap"
                value={form.nama_lengkap}
                onChange={handleChange}
                className="w-full border rounded-xl p-4"
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">
                Email
              </label>

              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border rounded-xl p-4"
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">
                Nomor Telepon
              </label>

              <input
                type="text"
                name="nomor_telpon"
                value={form.nomor_telpon}
                onChange={handleChange}
                className="w-full border rounded-xl p-4"
              />
            </div>

            <div>
              <label className="block mb-2 font-bold">
                Status Akun
              </label>

              <select
                name="status_akun"
                value={form.status_akun}
                onChange={handleChange}
                className="w-full border rounded-xl p-4"
              >
                <option value="aktif">
                  Aktif
                </option>

                <option value="nonaktif">
                  Nonaktif
                </option>
              </select>
            </div>

            <div>
              <label className="block mb-2 font-bold">
                Limit Pinjaman
              </label>

              <input
                type="number"
                name="limit_pinjaman"
                value={form.limit_pinjaman}
                onChange={handleChange}
                className="w-full border rounded-xl p-4"
              />
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}
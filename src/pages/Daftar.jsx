import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import api from "../api/axios";

export default function Daftar() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    password: "",
    password_confirmation: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async () => {
    setErrors({});

    let localErrors = {};

    if (formData.password.length < 8) {
      localErrors.password = "*Password minimal harus 8 karakter.";
    } else if (!/^[A-Z]/.test(formData.password)) {
      localErrors.password = "*Password harus diawali huruf KAPITAL.";
    } else if (!/[!@#$%^&*(),.?":{}|<>_]/.test(formData.password)) {
      localErrors.password = "*Password harus ada simbol.";
    }

    if (formData.password !== formData.password_confirmation) {
      localErrors.password_confirmation =
        "*Konfirmasi password tidak cocok.";
    }

    if (Object.keys(localErrors).length > 0) {
      setErrors(localErrors);
      return;
    }

    setLoading(true);

    try {
      // ambil csrf sanctum
      await axios.get("http://localhost:8000/sanctum/csrf-cookie",
        { withCredentials: true });

      // register
      await api.post("/register", formData);

      navigate("/login");

    } catch (error) {

      console.log("REGISTER ERROR:", error.response);

      // validation laravel
      if (error.response?.status === 422) {

        const serverErrors = error.response.data.errors;
        let translated = {};

        Object.keys(serverErrors).forEach((key) => {

          let msg = serverErrors[key][0];

          if (msg.includes("already been taken")) {
            msg = "*Email sudah terdaftar.";
          }

          translated[key] = msg;
        });

        setErrors(translated);

      } else if (error.response?.status === 419) {

        alert("CSRF Sanctum gagal. Restart backend.");

      } else {

        alert("Server backend gagal terhubung.");
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-[#020617] text-white font-sans">
      <section className="w-1/2 flex flex-col justify-between p-12 bg-black">
        <div>
          <h1 className="text-lg font-semibold mb-12 text-green-500">
            Truck Splash
          </h1>

          <h2 className="text-5xl font-bold leading-tight mb-6">
            Gabung &{" "}
            <span className="text-green-500">
              Mulai <br /> Usaha,
            </span>{" "}
            Anda Sekarang.
          </h2>

          <p className="text-gray-400 max-w-md text-sm leading-relaxed">
            Akses pendanaan fleksibel untuk UMKM Indonesia.
          </p>
        </div>

        <div className="mt-8">
          <img
            src="/Entrepreneurs.png"
            alt="Businessman"
            className="w-full h-[320px] object-cover rounded-2xl shadow-lg border border-gray-800 grayscale"
          />
        </div>
      </section>

      <section className="w-1/2 flex items-center justify-center bg-[#0F172A]">
        <div className="w-full max-w-md bg-[#111827] p-10 rounded-2xl shadow-xl border border-gray-800">

          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold mb-2">
              Daftar Akun Baru
            </h2>

            <p className="text-gray-400 text-sm">
              Lengkapi data diri Anda
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleRegister();
            }}
            className="space-y-5"
          >

            {[
              {
                label: "Nama Lengkap",
                name: "name",
                type: "text",
                placeholder: "Masukkan nama",
              },
              {
                label: "Email",
                name: "email",
                type: "email",
                placeholder: "nama@gmail.com",
              },
              {
                label: "Nomor Telepon",
                name: "phone",
                type: "text",
                placeholder: "0813xxxx",
              },
            ].map((field) => (
              <div key={field.name}>
                <label className="text-sm text-gray-400 block mb-2">
                  {field.label}
                </label>

                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className={`w-full p-3 rounded-lg bg-gray-900 border ${
                    errors[field.name]
                      ? "border-red-500"
                      : "border-gray-700"
                  } focus:border-green-500 outline-none text-white`}
                />

                {errors[field.name] && (
                  <p className="text-red-500 text-[11px] mt-1">
                    {errors[field.name]}
                  </p>
                )}
              </div>
            ))}

            {/* PASSWORD */}
            <div>
              <label className="text-sm text-gray-400 block mb-2">
                Kata Sandi
              </label>

              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-lg bg-gray-900 border ${
                    errors.password
                      ? "border-red-500"
                      : "border-gray-700"
                  } focus:border-green-500 text-white pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>

              {errors.password && (
                <p className="text-red-500 text-[11px]">
                  {errors.password}
                </p>
              )}
            </div>

            {/* CONFIRM PASSWORD */}
            <div>
              <label className="text-sm text-gray-400 block mb-2">
                Konfirmasi Kata Sandi
              </label>

              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="password_confirmation"
                  value={formData.password_confirmation}
                  onChange={handleChange}
                  className={`w-full p-3 rounded-lg bg-gray-900 border ${
                    errors.password_confirmation
                      ? "border-red-500"
                      : "border-gray-700"
                  } focus:border-green-500 text-white pr-12`}
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  {showConfirmPassword ? <EyeOff /> : <Eye />}
                </button>
              </div>

              {errors.password_confirmation && (
                <p className="text-red-500 text-[11px]">
                  {errors.password_confirmation}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full p-3 bg-green-600 rounded-lg font-bold"
            >
              {loading
                ? "Mendaftarkan..."
                : "Daftar Sekarang →"}
            </button>

          </form>

          <p className="text-center text-gray-400 mt-6 text-sm">
            Sudah punya akun?{" "}
            <Link to="/login" className="text-green-400">
              Masuk
            </Link>
          </p>

        </div>
      </section>
    </div>
  );
}
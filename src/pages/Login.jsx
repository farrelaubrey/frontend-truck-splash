import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import api from "../api/axios";
import axios from "axios";

export default function Login() {
  const navigate = useNavigate();

  const [mode, setMode] = useState("user");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const savedEmail = localStorage.getItem("remember_email");
    const savedPassword = localStorage.getItem("remember_password");
    const savedMode = localStorage.getItem("remember_mode");

    if (savedEmail && savedPassword) {
      setEmail(savedEmail);
      setPassword(savedPassword);
      setRememberMe(true);

      if (savedMode) {
        setMode(savedMode);
      }
    }
  }, []);

  const handleLogin = async () => {
    setErrors({});
    setLoading(true);

    const endpoint =
      mode === "admin"
        ? "/login/admin"
        : "/login/user";

    try {

      /**
       * ✅ WAJIB SANCTUM CSRF
       */
      await axios.get("http://localhost:8000/sanctum/csrf-cookie", {
        withCredentials: true
      });

      /**
       * ✅ LOGIN REQUEST
       */
      const response = await api.post(endpoint, {
        email,
        password,
      });

      /**
       * ✅ AMBIL DATA
       */
      const { role: userRole, user } = response.data;

      /**
       * ✅ SIMPAN USER
       */
      if (userRole) {
        localStorage.setItem("user_role", userRole);
      }

      if (user) {
        localStorage.setItem(
          "user_data",
          JSON.stringify(user)
        );
      }

      /**
       * ✅ REMEMBER ME
       */
      if (rememberMe) {
        localStorage.setItem("remember_email", email);
        localStorage.setItem("remember_password", password);
        localStorage.setItem("remember_mode", mode);
      } else {
        localStorage.removeItem("remember_email");
        localStorage.removeItem("remember_password");
        localStorage.removeItem("remember_mode");
      }

      /**
       * ✅ REDIRECT
       */
      if (mode === "admin") {
        navigate("/DashboardAdmin");
      } else {
        navigate("/DashboardUser");
      }

    } catch (error) {

      console.log("LOGIN ERROR:", error.response);

      if (error.response?.status === 401) {

        setErrors({
          general: "*Email atau password salah.",
        });

      } else if (error.response?.status === 422) {

        const serverErrors = error.response.data.errors;

        let localErrors = {};

        Object.keys(serverErrors).forEach((key) => {

          let msg = serverErrors[key][0];

          if (msg.includes("required")) {
            msg = "*Kolom ini tidak boleh kosong.";
          }

          localErrors[key] = msg;
        });

        setErrors(localErrors);

      } else {

        setErrors({
          general: "*Gagal terhubung ke backend / CORS Sanctum.",
        });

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
            Pemberdayaan <br />
            <span className="text-green-500">UMKM</span> Melalui <br />
            Koneksi Digital.
          </h2>

          <p className="text-gray-400 max-w-md">
            Masuk kembali untuk mengelola bisnis Anda dan memantau pendanaan
            secara real-time.
          </p>
        </div>

        <img
          src="/Frame.png"
          alt="Ilustrasi UMKM"
          className="w-full h-[300px] object-cover rounded-2xl shadow-lg border border-gray-800"
        />
      </section>

      <section className="w-1/2 flex items-center justify-center bg-[#0F172A]">
        <div className="w-full max-w-md bg-[#111827] p-8 rounded-2xl shadow-xl border border-gray-800">

          <h2 className="text-3xl font-bold text-center mb-2">
            Selamat Datang
          </h2>

          <p className="text-gray-400 text-center mb-6 text-sm">
            {mode === "user"
              ? "Masuk ke akun Anda untuk mengelola finansial."
              : "Masuk ke akun Admin untuk mengelola sistem."}
          </p>

          {/* TOGGLE */}
          <div className="flex bg-gray-800 rounded-xl p-1 mb-8 border border-gray-700">

            <button
              onClick={() => {
                setMode("user");
                setErrors({});
              }}
              className={`w-1/2 py-2 rounded-lg font-medium transition ${
                mode === "user"
                  ? "bg-green-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              User Login
            </button>

            <button
              onClick={() => {
                setMode("admin");
                setErrors({});
              }}
              className={`w-1/2 py-2 rounded-lg font-medium transition ${
                mode === "admin"
                  ? "bg-green-600 text-white"
                  : "text-gray-400 hover:text-white"
              }`}
            >
              Admin Login
            </button>

          </div>

          {errors.general && (
            <div className="bg-red-500/10 border border-red-500 text-red-500 p-3 rounded-lg text-xs mb-4 text-center font-medium">
              {errors.general}
            </div>
          )}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleLogin();
            }}
            className="space-y-5"
          >

            <div className="relative">

              <label className="text-sm text-gray-400 block mb-2">
                {mode === "user" ? "Email" : "Email Admin"}
              </label>

              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={
                  mode === "user"
                    ? "user@example.com"
                    : "admin@example.com"
                }
                className={`w-full p-3 rounded-lg bg-gray-900 border ${
                  errors.email
                    ? "border-red-500"
                    : "border-gray-700"
                } focus:border-green-500 outline-none transition text-white`}
              />

              {errors.email && (
                <p className="text-red-500 text-[11px] mt-1 absolute font-medium">
                  {errors.email}
                </p>
              )}

            </div>

            <div className="relative">

              <div className="flex justify-between items-center mb-2">

                <label className="text-sm text-gray-400">
                  Password
                </label>

                <Link
                  to="/LupaPassword"
                  className="text-green-400 text-xs hover:underline"
                >
                  Lupa Password?
                </Link>

              </div>

              <div className="relative">

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={`w-full p-3 rounded-lg bg-gray-900 border ${
                    errors.password
                      ? "border-red-500"
                      : "border-gray-700"
                  } focus:border-green-500 outline-none transition text-white pr-12`}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-green-500"
                >
                  {showPassword
                    ? <Eye size={18} />
                    : <EyeOff size={18} />}
                </button>

              </div>

              {errors.password && (
                <p className="text-red-500 text-[11px] mt-1 absolute font-medium">
                  {errors.password}
                </p>
              )}

            </div>

            {/* REMEMBER ME */}
            <div className="flex items-center gap-2 text-xs text-gray-400 py-2">

              <input
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="w-4 h-4 accent-green-600 cursor-pointer"
              />

              <span
                className="cursor-pointer"
                onClick={() => setRememberMe(!rememberMe)}
              >
                Ingat saya di perangkat ini
              </span>

            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full p-3 rounded-lg font-bold transition flex justify-center items-center ${
                loading
                  ? "bg-gray-700 cursor-not-allowed text-gray-400"
                  : "bg-green-600 hover:bg-green-700 active:scale-95"
              }`}
            >
              {loading
                ? "Menyinkronkan..."
                : mode === "user"
                ? "Masuk Sekarang →"
                : "Masuk sebagai Admin →"}
            </button>

          </form>

          {/* BOTTOM */}
          <div className="text-center mt-12 text-sm">

            {mode === "user" ? (
              <p className="text-gray-400">
                Belum punya akun?{" "}
                <Link
                  to="/Daftar"
                  className="text-green-400 hover:underline font-semibold"
                >
                  Daftar Sekarang
                </Link>
              </p>
            ) : (
              <p className="text-gray-500 italic">
                Akses terbatas untuk personil resmi Truck Splash.
              </p>
            )}

          </div>

        </div>
      </section>
    </div>
  );
}
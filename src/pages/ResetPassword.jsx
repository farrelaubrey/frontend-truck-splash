import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import api from "../api/axios";

export default function ResetPassword() {
  const [searchParams] = useSearchParams();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  // Mengambil token dan email dari URL
  const token = searchParams.get("token");
  const email = searchParams.get("email");

  const handleReset = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      setMessage("Password tidak cocok!");
      return;
    }

    setLoading(true);
    try {
      // Kirim data ke backend untuk mengganti password di database
      await api.post("/reset-password", {
        token,
        email,
        password,
        password_confirmation: confirmPassword,
      });
      alert("Password berhasil diubah!");
      navigate("/Login");
    } catch (err) {
      setMessage("Gagal mengubah password. Token mungkin sudah kadaluwarsa.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] text-white">
      <form onSubmit={handleReset} className="p-8 bg-[#111827] rounded-2xl w-full max-w-md border border-gray-800">
        <h2 className="text-2xl font-bold mb-6">Buat Password Baru</h2>
        <input 
          type="password" placeholder="Password Baru" 
          onChange={(e) => setPassword(e.target.value)}
          className="w-full p-3 mb-4 bg-gray-900 rounded-lg border border-gray-700"
        />
        <input 
          type="password" placeholder="Konfirmasi Password" 
          onChange={(e) => setConfirmPassword(e.target.value)}
          className="w-full p-3 mb-6 bg-gray-900 rounded-lg border border-gray-700"
        />
        <button className="w-full py-3 bg-green-600 rounded-lg font-bold">
          {loading ? "Menyimpan..." : "Simpan Password"}
        </button>
        {message && <p className="mt-4 text-red-500 text-sm">{message}</p>}
      </form>
    </div>
  );
}
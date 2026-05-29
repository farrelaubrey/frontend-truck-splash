import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import TampilanUtama from "./pages/TampilanUtama";
import Login from "./pages/Login";
import Daftar from "./pages/Daftar";
import LupaPassword from "./pages/LupaPassword";
import ResetPassword from "./pages/ResetPassword";

import DashboardUser from "./pages/DashboardUser";
import Pinjaman from "./pages/Pinjaman";
import PengajuanPinjaman from "./pages/PengajuanPinjaman";
import PinjamanSaya from "./pages/PinjamanSaya";
import StatusPengajuanDetail from "./pages/StatusPengajuanDetail";
import UploadBukti from "./pages/UploadBukti";
import Riwayat from "./pages/Riwayat";
import Pengaturan from "./pages/Pengaturan";

import DashboardAdmin from "./pages/DashboardAdmin";
import DataPengguna from "./pages/DataPengguna";
import DataPenggunaDetail from "./pages/DataPenggunaDetail";
import DataPenggunaEdit from "./pages/DataPenggunaEdit";

import VerifikasiPembayaran from "./pages/VerifikasiPembayaran";

import VerifikasiPengajuan from "./pages/VerifikasiPengajuan";
import VerifikasiPengajuanDetail from "./pages/VerifikasiPengajuanDetail";

import PengaturanAdmin from "./pages/PengaturanAdmin";

function App() {
  return (
    <Router>
      <Routes>

        {/* =========================================
            PUBLIC
        ========================================= */}
        
        <Route path="/" element={<TampilanUtama />} />

        <Route path="/Login" element={<Login />} />

        <Route path="/Daftar" element={<Daftar />} />

        <Route path="/LupaPassword" element={<LupaPassword />} />

        <Route path="/ResetPassword" element={<ResetPassword />} />



        {/* =========================================
            USER
        ========================================= */}

        <Route
          path="/DashboardUser"
          element={<DashboardUser />}
        />

        <Route
          path="/Pinjaman"
          element={<Pinjaman />}
        />

        <Route
          path="/PengajuanPinjaman"
          element={<PengajuanPinjaman />}
        />

        <Route
          path="/PinjamanSaya"
          element={<PinjamanSaya />}
        />

        <Route
          path="/status-pengajuan/:id_pinjaman"
          element={<StatusPengajuanDetail />}
        />

        <Route
          path="/UploadBukti"
          element={<UploadBukti />}
        />

        <Route
          path="/Riwayat"
          element={<Riwayat />}
        />

        <Route
          path="/Pengaturan"
          element={<Pengaturan />}
        />



        {/* =========================================
            ADMIN
        ========================================= */}

        <Route
          path="/DashboardAdmin"
          element={<DashboardAdmin />}
        />

        <Route
          path="/DataPengguna"
          element={<DataPengguna />}
        />

        <Route
          path="/DataPengguna/:id"
          element={<DataPenggunaDetail />}
        />

        <Route
          path="/DataPengguna/:id/edit"
          element={<DataPenggunaEdit />}
        />

        <Route
          path="/VerifikasiPembayaran"
          element={<VerifikasiPembayaran />}
        />



        {/* =========================================
            VERIFIKASI PENGAJUAN
        ========================================= */}

        <Route
          path="/VerifikasiPengajuan"
          element={<VerifikasiPengajuan />}
        />

        <Route
          path="/VerifikasiPengajuanDetail/:id_pinjaman"
          element={<VerifikasiPengajuanDetail />}
        />



        {/* =========================================
            PENGATURAN ADMIN
        ========================================= */}

        <Route
          path="/PengaturanAdmin"
          element={<PengaturanAdmin />}
        />

      </Routes>
    </Router>
  );
}

export default App;
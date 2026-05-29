import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from "../api/axios";
import { SidebarAdmin } from "../components/SidebarAdmin";
import {
  Search,
  ClipboardList,
  Filter,
  ArrowRight
} from "lucide-react";

export default function VerifikasiPengajuan() {

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  const [summary, setSummary] = useState({
    total_menunggu: 0,
    total_direview: 0,
    total_disetujui: 0,
  });

  const [daftarPengajuan, setDaftarPengajuan] = useState([]);

  // =========================
  // FETCH DATA
  // =========================
  useEffect(() => {

    fetchPengajuan();

  }, []);

  const fetchPengajuan = async () => {

    try {

      const response = await api.get(
        '/admin/pengajuan'
      );

      setSummary(response.data.summary);

      setDaftarPengajuan(response.data.pengajuan);

    } catch (error) {

      console.log('ERROR FETCH PENGAJUAN:', error);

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

  return (
    <div className="flex bg-[#F8FAFC] min-h-screen font-sans">

      <div className="w-64 fixed inset-y-0 shadow-xl z-50">
        <SidebarAdmin activePage="verifikasi" />
      </div>

      <main className="flex-1 ml-64 p-10 overflow-y-auto">

        {/* HEADER */}
        <div className="mb-10 flex items-center justify-between">

          <div>
            <h2 className="text-3xl font-black text-[#0f172a] tracking-tight">
              Verifikasi Pengajuan
            </h2>

            <p className="text-sm text-slate-500 font-medium mt-1">
              Review berkas dan kelayakan kredit mitra UMKM baru.
            </p>
          </div>

          <div className="flex gap-3">

            <div className="relative">
              <input
                type="text"
                placeholder="Cari berdasarkan nama atau ID..."
                className="bg-white border border-slate-200 rounded-2xl py-3 pl-12 pr-4 text-xs outline-none w-80 font-bold text-slate-600 shadow-sm"
              />

              <Search
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                size={18}
              />
            </div>

            <button className="p-3 bg-white border border-slate-100 rounded-2xl text-slate-400 shadow-sm">
              <Filter size={20} />
            </button>

          </div>

        </div>

        {/* STATS */}
        <div className="grid grid-cols-3 gap-8 mb-10">

          <StatCard
            label="Total Menunggu"
            value={summary.total_menunggu}
          />

          <StatCard
            label="Sedang Direview"
            value={summary.total_direview}
          />

          <StatCard
            label="Disetujui"
            value={summary.total_disetujui}
          />

        </div>

        {/* TABLE */}
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">

          <div className="px-10 py-8 border-b border-slate-50">

            <h3 className="font-black text-slate-800 text-lg tracking-tight">
              Daftar Antrean Verifikasi
            </h3>

          </div>

          <table className="w-full text-left border-collapse">

            <thead>

              <tr className="bg-slate-50/50">

                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase">
                  Detail UMKM
                </th>

                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase">
                  Kategori
                </th>

                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase">
                  Jumlah Pinjaman
                </th>

                <th className="px-6 py-5 text-[10px] font-black text-slate-400 uppercase">
                  Tenor
                </th>

                <th className="px-10 py-5 text-[10px] font-black text-slate-400 uppercase text-right">
                  Aksi
                </th>

              </tr>

            </thead>

            <tbody className="divide-y divide-slate-50">

              {
                loading ? (

                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-10 font-bold text-slate-400"
                    >
                      Loading...
                    </td>
                  </tr>

                ) : daftarPengajuan.length === 0 ? (

                  <tr>
                    <td
                      colSpan="5"
                      className="text-center py-10 font-bold text-slate-400"
                    >
                      Tidak ada pengajuan
                    </td>
                  </tr>

                ) : (

                  daftarPengajuan.map((item, index) => (

                    <tr
                      key={index}
                      className="group hover:bg-slate-50/50 transition-all"
                    >

                      <td className="px-10 py-8">

                        <div>

                          <p className="text-sm font-black text-slate-800">
                            {item.nama_bisnis}
                          </p>

                          <p className="text-[10px] text-slate-400 font-bold uppercase italic">
                            ID: {item.id_pinjaman}
                          </p>

                        </div>

                      </td>

                      <td className="px-6 py-8">

                        <span className="bg-white text-slate-500 text-[9px] font-black px-4 py-1.5 rounded-xl uppercase border border-slate-100 shadow-sm">
                          {item.kategori_bisnis}
                        </span>

                      </td>

                      <td className="px-6 py-8">

                        <span className="text-sm font-black text-[#0f172a]">
                          {formatRupiah(item.jumlah_pinjaman)}
                        </span>

                      </td>

                      <td className="px-6 py-8">

                        <span className="text-xs text-slate-600 font-black italic">
                          {item.tenor} Bulan
                        </span>

                      </td>

                      <td className="px-10 py-8">

                        <div className="flex items-center justify-end gap-3">

                          <button className="text-slate-300 p-2">
                            <ClipboardList size={20} />
                          </button>

                          <button

                            onClick={() =>
                              navigate(
                                `/VerifikasiPengajuanDetail/${item.id_pinjaman}`
                              )
                            }

                            className="bg-[#0f172a] hover:bg-emerald-600 text-white px-6 py-3 rounded-2xl text-[10px] font-black uppercase tracking-[0.15em] transition-all shadow-lg flex items-center gap-2"
                          >

                            Tinjau

                            <ArrowRight size={14} />

                          </button>

                        </div>

                      </td>

                    </tr>

                  ))

                )
              }

            </tbody>

          </table>

        </div>

      </main>

    </div>
  );
}

function StatCard({ label, value }) {

  return (

    <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">

      <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.2em]">
        {label}
      </p>

      <h3 className="text-5xl font-black text-[#0f172a] tracking-tighter mt-4">
        {value}
      </h3>

    </div>

  );
}
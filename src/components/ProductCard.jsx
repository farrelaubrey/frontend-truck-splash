import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import api from "../api/axios";

const CardItem = ({
  id_paket,
  nama_paket,
  kategori,
  deskripsi,
  nominal_pinjaman,
  tenor,
  bunga,
  tier,
}) => {

  const navigate = useNavigate();

  const tierStyles = {
    mikro: {
      tag: "bg-[#f1f8e9] text-[#558b2f]",
      card: "hover:border-green-300 shadow-green-900/5",
      title: "group-hover:text-green-700",
      button: "border-[#00a65a] text-[#00a65a] hover:bg-[#00a65a]",
      box: "group-hover:bg-green-50/50 group-hover:border-green-100"
    },

    warung: {
      tag: "bg-[#e3f2fd] text-[#1565c0]",
      card: "hover:border-blue-300 shadow-blue-900/5",
      title: "group-hover:text-blue-700",
      button: "border-[#00a65a] text-[#00a65a] hover:bg-[#00a65a]",
      box: "group-hover:bg-blue-50/50 group-hover:border-blue-100"
    },

    jasa: {
      tag: "bg-[#fff3e0] text-[#ef6c00]",
      card: "hover:border-orange-300 shadow-orange-900/5",
      title: "group-hover:text-orange-700",
      button: "border-[#00a65a] text-[#00a65a] hover:bg-[#00a65a]",
      box: "group-hover:bg-orange-50/50 group-hover:border-orange-100"
    }
  };

  const style = tierStyles[tier?.toLowerCase()] || tierStyles.mikro;

  const formatRupiah = (number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0,
    }).format(number || 0);
  };

  return (
    <div className={`group p-8 bg-white border border-slate-100 rounded-[2.5rem] hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 flex flex-col justify-between h-full cursor-pointer shadow-sm ${style.card}`}>

      <div>

        <div className="flex justify-between items-start mb-5 min-h-[56px]">

          <h4 className={`font-bold text-xl leading-tight w-2/3 text-[#0f172a] transition-colors ${style.title}`}>
            {nama_paket}
          </h4>

          <span className={`text-[10px] px-3 py-1 rounded-full font-extrabold uppercase tracking-widest ${style.tag}`}>
            {kategori}
          </span>

        </div>

        <p className="text-slate-500 text-[13px] mb-5 leading-relaxed font-medium flex-grow">
          {deskripsi}
        </p>

        <div className="mb-6">
          <p className="text-[9px] text-slate-400 uppercase font-black tracking-[0.15em] mb-1">
            Pendanaan
          </p>

          <p className="text-2xl font-black text-[#0f172a] tracking-tight">
            {formatRupiah(nominal_pinjaman)}
          </p>
        </div>

        <div className={`grid grid-cols-2 gap-4 mb-8 p-5 bg-slate-50/50 rounded-2xl border border-transparent transition-all ${style.box}`}>

          <div>
            <p className="text-[9px] text-slate-400 uppercase font-black tracking-[0.15em] mb-1.5">
              Tenor
            </p>

            <p className="text-sm font-bold text-slate-700">
              {tenor} Bulan
            </p>
          </div>

          <div className="text-right">
            <p className="text-[9px] text-slate-400 uppercase font-black tracking-[0.15em] mb-1.5">
              Bunga
            </p>

            <p className="text-sm font-bold text-[#00a65a]">
              {bunga}% / bln
            </p>
          </div>

        </div>
      </div>

 <button
  onClick={(e) => {
    e.stopPropagation();

    navigate("/PengajuanPinjaman", {
      state: {
        paket: {
          id_paket: id_paket,
          nama_paket: nama_paket,
          kategori: kategori,
          deskripsi: deskripsi,
          nominal: nominal_pinjaman,
          tenor: tenor,
          bunga: bunga,
          tier: tier,
        },
      }
    });
  }}
  className={`w-full bg-white border-2 py-3.5 rounded-xl font-bold text-sm hover:text-white transition-all duration-300 active:scale-[0.97] ${style.button}`}
>
  Ajukan Sekarang
</button>
    </div>
  );
};

export const ProductCard = () => {

  const [paket, setPaket] = useState([]);

  useEffect(() => {
    getPaket();
  }, []);

  const getPaket = async () => {
    try {

      const response = await api.get("/api/paket-pinjaman");

      setPaket(response.data.data);

    } catch (error) {

      console.error(error);

    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">

      {paket.map((item) => (
        <CardItem
          key={item.id_paket}
          {...item}
        />
      ))}

    </div>
  );
};
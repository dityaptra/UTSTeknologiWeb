import { useState } from "react";
import { useNavigate } from "react-router-dom";
import apiClient from "../../utils/apiClient";
import Notiflix from "notiflix";
import {
  LogOut,
  ShoppingCart,
  Search,
  FileText,
  Calendar,
  DollarSign,
  CheckCircle2,
  XCircle,
  Package,
} from "lucide-react";

export default function FrontPage() {
  const [nik, setNik] = useState("");
  const [tagihanList, setTagihanList] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // 🔒 Logout
  const handleLogout = () => {
    Notiflix.Confirm.show(
      "Konfirmasi Logout",
      "Apakah Anda yakin ingin keluar dari sistem?",
      "Ya, Logout",
      "Batal",
      () => {
        localStorage.removeItem("role");
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        Notiflix.Notify.success("Logout berhasil!");
        setTimeout(() => navigate("/"), 500);
      },
      null,
      {
        width: "320px",
        borderRadius: "8px",
        titleColor: "#dc2626",
        okButtonBackground: "#dc2626",
        okButtonColor: "#fff",
        cancelButtonBackground: "#6b7280",
        cancelButtonColor: "#fff",
      }
    );
  };

  // Cari tagihan berdasarkan NIK
  const handleSearch = async () => {
    if (!nik) {
      Notiflix.Notify.warning("Masukkan NIK terlebih dahulu");
      return;
    }

    setLoading(true);
    try {
      // Ambil tagihan dan status pembayarannya
      const res = await apiClient.get(`/tagihan/search?nik=${nik}`);
      const data = res.data || [];

      // Ambil data pembayaran (status selesai/lunas)
      const payRes = await apiClient.get(`/pembayaran`);
      const pembayaran = payRes.data || [];

      // Gabungkan data tagihan + status pembayaran
      const merged = data.map((t) => {
        const bayar = pembayaran.find(
          (p) => p.tagihan_id === t.tagihan_id && p.status === "selesai"
        );
        return { ...t, statusLunas: !!bayar };
      });

      if (merged.length === 0) {
        Notiflix.Notify.failure("Tidak ada tagihan untuk NIK tersebut");
      } else {
        Notiflix.Notify.success("Tagihan ditemukan!");
      }

      setTagihanList(merged);
    } catch (err) {
      console.error(err);
      Notiflix.Notify.failure("Gagal mengambil data tagihan");
    } finally {
      setLoading(false);
    }
  };

  // Tambah ke keranjang
  const handleAddToCart = (item) => {
    const existingCart = JSON.parse(localStorage.getItem("cart")) || [];
    const exists = existingCart.find((c) => c.tagihan_id === item.tagihan_id);
    if (exists) {
      Notiflix.Notify.info("Tagihan ini sudah ada di keranjang");
      return;
    }
    const updatedCart = [...existingCart, item];
    localStorage.setItem("cart", JSON.stringify(updatedCart));
    Notiflix.Notify.success("Tagihan ditambahkan ke keranjang");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b-2 border-indigo-500">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className="bg-indigo-100 p-2 rounded-xl">
                <FileText size={28} className="text-indigo-600" />
              </div>
              <div>
                <h1 className="font-bold text-xl text-gray-800">
                  Portal Tagihan
                </h1>
                <p className="text-sm text-gray-500">
                  Cek dan bayar tagihan Anda
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={() => navigate("/tagihan-cart")}
                className="flex items-center gap-2 bg-green-100 text-green-700 border-2 border-green-200 px-4 py-2 rounded-xl font-medium transition-all duration-200 hover:bg-green-200"
              >
                <ShoppingCart size={18} />
                <span>Keranjang</span>
              </button>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-50 text-red-600 border-2 border-red-200 px-4 py-2 rounded-xl font-medium transition-all duration-200 hover:bg-red-100 hover:text-red-700"
              >
                <LogOut size={18} />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto p-6">
        {/* Search Section */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex items-center gap-2 mb-4">
            <Search size={20} className="text-indigo-600" />
            <h2 className="text-lg font-bold text-gray-800">
              Cari Tagihan Anda
            </h2>
          </div>

          <div className="flex gap-3">
            <input
              type="text"
              value={nik}
              onChange={(e) => setNik(e.target.value)}
              placeholder="Masukkan NIK..."
              className="flex-1 border-2 border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 transition-all"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-semibold shadow-md transition-all duration-200 hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
            >
              <Search size={18} />
              {loading ? "Mencari..." : "Cari Tagihan"}
            </button>
          </div>

          {nik && tagihanList.length > 0 && (
            <p className="text-sm text-gray-600 mt-3">
              Hasil pencarian NIK:{" "}
              <span className="font-semibold text-gray-800">{nik}</span>
            </p>
          )}
        </div>

        {/* Tagihan List */}
        {tagihanList.length > 0 ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-bold text-gray-800">
                Daftar Tagihan
              </h2>
              <span className="text-sm text-gray-500">
                {tagihanList.length} tagihan ditemukan
              </span>
            </div>

            {tagihanList.map((item) => {
              const total =
                (parseFloat(item.iuran) || 0) +
                (parseFloat(item.dedosan) || 0) +
                (parseFloat(item.peturunan) || 0);
              const statusLunas = item.statusLunas;

              return (
                <div
                  key={item.tagihan_id}
                  className={`bg-white rounded-2xl shadow-sm border-2 overflow-hidden ${
                    statusLunas ? "border-emerald-200" : "border-red-200"
                  }`}
                >
                  <div className="flex items-start justify-between p-5">
                    {/* Left Content */}
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-sm font-semibold">
                          ID Tagihan: {item.tagihan_id}
                        </span>
                        <span
                          className={`px-3 py-1 rounded-lg text-xs font-bold uppercase tracking-wide ${
                            statusLunas
                              ? "bg-emerald-100 text-emerald-700"
                              : "bg-red-100 text-red-700"
                          }`}
                        >
                          {statusLunas ? (
                            <span className="flex items-center gap-1">
                              <CheckCircle2 size={14} />
                              Lunas
                            </span>
                          ) : (
                            <span className="flex items-center gap-1">
                              <XCircle size={14} />
                              Belum Lunas
                            </span>
                          )}
                        </span>
                        
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Tanggal */}
                        <div className="flex items-start gap-2">
                          <div className="bg-slate-100 p-2 rounded-lg mt-0.5">
                            <Calendar size={16} className="text-slate-600" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium">
                              Tanggal
                            </p>
                            <p className="text-sm font-semibold text-gray-800">
                              {new Date(item.tgl).toLocaleDateString("id-ID", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </p>
                          </div>
                        </div>

                        {/* Detail Nominal */}
                        <div className="flex items-start gap-2">
                          <div className="bg-slate-100 p-2 rounded-lg mt-0.5">
                            <Package size={16} className="text-slate-600" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium">
                              Rincian
                            </p>
                            <p className="text-xs text-gray-600">
                              Iuran: Rp{" "}
                              {(parseFloat(item.iuran) || 0).toLocaleString(
                                "id-ID"
                              )}
                            </p>
                            <p className="text-xs text-gray-600">
                              Dedosan: Rp{" "}
                              {(parseFloat(item.dedosan) || 0).toLocaleString(
                                "id-ID"
                              )}
                            </p>
                            <p className="text-xs text-gray-600">
                              Peturunan: Rp{" "}
                              {(parseFloat(item.peturunan) || 0).toLocaleString(
                                "id-ID"
                              )}
                            </p>
                          </div>
                        </div>

                        {/* Total */}
                        <div className="flex items-start gap-2">
                          <div className="bg-purple-100 p-2 rounded-lg mt-0.5">
                            <DollarSign size={16} className="text-purple-600" />
                          </div>
                          <div>
                            <p className="text-xs text-gray-500 font-medium">
                              Total Tagihan
                            </p>
                            <p className="text-xl font-bold text-purple-600">
                              Rp {total.toLocaleString("id-ID")}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right Action */}
                    <div className="ml-4">
                      {statusLunas ? (
                        <button
                          disabled
                          className="bg-emerald-100 text-emerald-700 px-5 py-3 rounded-xl font-semibold cursor-not-allowed border-2 border-emerald-200"
                        >
                          <CheckCircle2 size={18} className="inline mr-2" />
                          Lunas
                        </button>
                      ) : (
                        <button
                              onClick={() => handleAddToCart(item)}
                              className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-semibold shadow-sm transition-all duration-200 border-2 border-indigo-600 hover:bg-indigo-700"
                            >
                              <ShoppingCart size={18} />
                              Tambah
                            </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Belum Ada Tagihan
            </h3>
            <p className="text-sm text-gray-500">
              Masukkan NIK Anda dan klik tombol "Cari Tagihan" untuk melihat
              daftar tagihan
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

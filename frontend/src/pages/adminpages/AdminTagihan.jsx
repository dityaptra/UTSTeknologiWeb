import { useEffect, useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import Notiflix from "notiflix";
import {
  LogOut,
  FileText,
  PlusCircle,
  CreditCard,
  Calendar,
  User,
  DollarSign,
} from "lucide-react";

export default function AdminTagihan() {
  const [tagihan, setTagihan] = useState([]);
  const [pembayaran, setPembayaran] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("tagihan");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  const navigate = useNavigate();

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

  // Filter berdasar tanggal (tanpa memfilter status)
  const filteredPembayaran = pembayaran.filter((item) => {
    if (!startDate && !endDate) return true;

    const tanggal = new Date(item.tgl_bayar);
    const mulai = startDate ? new Date(startDate) : null;
    const akhir = endDate ? new Date(endDate) : null;

    return (!mulai || tanggal >= mulai) && (!akhir || tanggal <= akhir);
  });

  // Hitung total hanya untuk pembayaran selesai
  const totalPembayaran = filteredPembayaran
    .filter((item) => item.status === "selesai")
    .reduce((sum, item) => sum + Number(item.jumlah), 0);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://127.0.0.1:8000/api/tagihan", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      })
      .then((res) => setTagihan(res.data))
      .catch((err) => {
        console.error(err);
        Notiflix.Notify.failure("Gagal memuat data tagihan");
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const token = localStorage.getItem("token");
    axios
      .get("http://127.0.0.1:8000/api/pembayaran", {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
        },
      })
      .then((res) => setPembayaran(res.data))
      .catch((err) => {
        console.error(err);
        Notiflix.Notify.failure("Gagal memuat data pembayaran");
      });
  }, []);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar dengan shadow yang lebih halus */}
      <nav className="bg-white shadow-sm border-b-2 border-indigo-500">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <div className="bg-indigo-100 p-2 rounded-xl">
                <FileText size={28} className="text-indigo-600" />
              </div>
              <div>
                <h1 className="font-bold text-2xl text-gray-800">
                  Admin Tagihan
                </h1>
                <p className="text-sm text-gray-500">
                  Sistem Manajemen Tagihan
                </p>
              </div>
            </div>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-red-50 text-red-600 border-2 border-red-200 px-4 py-2 rounded-xl font-medium transition-all duration-200 hover:bg-red-100 hover:text-red-700"
            >
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto p-6">
        {/* Main Card */}
        <div className="bg-white shadow-sm rounded-2xl border border-slate-200 overflow-hidden">
          {/* Tab Navigation dengan style modern */}
          <div className="flex gap-2 p-4 bg-slate-50 border-b border-slate-200">
            <button
              onClick={() => setActiveTab("tagihan")}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all duration-200 ${
                activeTab === "tagihan"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-white text-gray-600 border border-slate-200 hover:bg-indigo-100"
              }`}
            >
              <FileText size={18} />
              Laporan Tagihan
            </button>
            <button
              onClick={() => setActiveTab("pembayaran")}
              className={`flex items-center gap-2 px-5 py-3 rounded-xl font-semibold transition-all duration-200 ${
                activeTab === "pembayaran"
                  ? "bg-indigo-600 text-white shadow-md"
                  : "bg-white text-gray-600 border border-slate-200 hover:bg-indigo-100"
              }`}
            >
              <CreditCard size={18} />
              Laporan Pembayaran
            </button>
          </div>

          {/* Content Area */}
          <div className="p-6">
            {activeTab === "tagihan" ? (
              <>
                <div className="flex justify-between mb-6 items-center">
                  <div>
                    <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                      <FileText size={26} className="text-indigo-600" />
                      Laporan Daftar Tagihan
                    </h2>
                    <p className="text-sm text-gray-500 mt-1">
                      Kelola dan pantau semua tagihan yang ada
                    </p>
                  </div>

                  <Link
                    to="/admin-tagihan/create"
                    className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl font-medium shadow-md transition-all duration-200 hover:bg-indigo-700"
                  >
                    <PlusCircle size={20} />
                    <span>Buat Tagihan</span>
                  </Link>
                </div>

                {loading ? (
                  <div className="text-center py-12">
                    <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-indigo-200 border-t-indigo-600"></div>
                    <p className="text-gray-500 mt-4">Memuat data tagihan...</p>
                  </div>
                ) : tagihan.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-xl">
                    <FileText
                      size={48}
                      className="mx-auto text-gray-300 mb-3"
                    />
                    <p className="text-gray-500">
                      Belum ada laporan tagihan yang tersimpan.
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200">
                          <th className="p-4 text-left text-sm font-semibold text-gray-700">
                            No
                          </th>
                          <th className="p-4 text-left text-sm font-semibold text-gray-700">
                            ID Tagihan
                          </th>
                          <th className="p-4 text-left text-sm font-semibold text-gray-700">
                            NIK
                          </th>
                          <th className="p-4 text-right text-sm font-semibold text-gray-700">
                            Iuran
                          </th>
                          <th className="p-4 text-right text-sm font-semibold text-gray-700">
                            Dedosan
                          </th>
                          <th className="p-4 text-right text-sm font-semibold text-gray-700">
                            Peturunan
                          </th>
                          <th className="p-4 text-center text-sm font-semibold text-gray-700">
                            Tanggal
                          </th>
                          <th className="p-4 text-left text-sm font-semibold text-gray-700">
                            Created by
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {tagihan.map((item, index) => (
                          <tr key={item.tagihan_id} className="bg-white">
                            <td className="p-4 text-sm text-gray-600 font-medium">
                              {index + 1}
                            </td>
                            <td className="p-4 text-sm">
                              <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg font-medium">
                                {item.tagihan_id}
                              </span>
                            </td>
                            <td className="p-4 text-sm text-gray-700 font-medium">
                              {item.nik}
                            </td>
                            <td className="p-4 text-sm text-right text-emerald-600 font-semibold">
                              Rp {Number(item.iuran).toLocaleString("id-ID")}
                            </td>
                            <td className="p-4 text-sm text-right text-emerald-600 font-semibold">
                              Rp {Number(item.dedosan).toLocaleString("id-ID")}
                            </td>
                            <td className="p-4 text-sm text-right text-emerald-600 font-semibold">
                              Rp{" "}
                              {Number(item.peturunan).toLocaleString("id-ID")}
                            </td>
                            <td className="p-4 text-sm text-center text-gray-600">
                              {item.tgl ?? "-"}
                            </td>
                            <td className="p-4 text-sm">
                              <div className="flex items-center gap-2">
                                <div className="bg-slate-100 p-1.5 rounded-lg">
                                  <User size={14} className="text-slate-600" />
                                </div>
                                <span className="text-gray-700">
                                  {item.created_by}
                                </span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="mb-6">
                  <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                    <CreditCard size={26} className="text-purple-600" />
                    Laporan Pembayaran
                  </h2>
                  <p className="text-sm text-gray-500 mt-1">
                    Riwayat pembayaran dan status transaksi
                  </p>
                </div>

                {/* 🔍 Filter dan Total */}
                <div className="flex flex-wrap justify-between items-end gap-4 mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
                  <div className="flex flex-wrap gap-4 items-center">
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                        <Calendar size={14} /> Dari Tanggal
                      </label>
                      <input
                        type="date"
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
                        onChange={(e) => setStartDate(e.target.value)}
                      />
                    </div>
                    <div>
                      <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
                        <Calendar size={14} /> Sampai Tanggal
                      </label>
                      <input
                        type="date"
                        className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-500"
                        onChange={(e) => setEndDate(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* 💰 Total Pembayaran Selesai */}
                  <div className="bg-emerald-50 px-5 py-3 rounded-xl border border-emerald-200 flex items-center gap-3">
                    <DollarSign size={22} className="text-emerald-600" />
                    <div>
                      <p className="text-sm text-gray-500">
                        Total Pembayaran Selesai
                      </p>
                      <p className="text-lg font-bold text-emerald-700">
                        Rp {Number(totalPembayaran).toLocaleString("id-ID")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 🔢 Tabel Pembayaran */}
                {filteredPembayaran.length === 0 ? (
                  <div className="text-center py-12 bg-slate-50 rounded-xl">
                    <CreditCard
                      size={48}
                      className="mx-auto text-gray-300 mb-3"
                    />
                    <p className="text-gray-500">Belum ada data pembayaran.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded-xl border border-slate-200">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-slate-100 border-b border-slate-200">
                          <th className="p-4 text-left text-sm font-semibold text-gray-700">
                            No
                          </th>
                          <th className="p-4 text-left text-sm font-semibold text-gray-700">
                            ID Tagihan
                          </th>
                          <th className="p-4 text-center text-sm font-semibold text-gray-700">
                            Tanggal Bayar
                          </th>
                          <th className="p-4 text-right text-sm font-semibold text-gray-700">
                            Jumlah
                          </th>
                          <th className="p-4 text-center text-sm font-semibold text-gray-700">
                            Status
                          </th>
                          <th className="p-4 text-left text-sm font-semibold text-gray-700">
                            Payment By
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {filteredPembayaran.map((item, index) => (
                          <tr key={item.pembayaran_id} className="bg-white">
                            <td className="p-4 text-sm text-gray-600 font-medium">
                              {index + 1}
                            </td>
                            <td className="p-4 text-sm">
                              <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-lg font-medium">
                                {item.tagihan_id}
                              </span>
                            </td>
                            <td className="p-4 text-sm text-center text-gray-600">
                              {item.tgl_bayar ?? "-"}
                            </td>
                            <td className="p-4 text-sm text-right text-emerald-600 font-semibold">
                              Rp {Number(item.jumlah).toLocaleString("id-ID")}
                            </td>
                            <td className="p-4 text-center">
                              <span
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wide ${
                                  item.status === "pending"
                                    ? "bg-amber-100 text-amber-700"
                                    : "bg-emerald-100 text-emerald-700"
                                }`}
                              >
                                {item.status}
                              </span>
                            </td>
                            <td className="p-4 text-sm">
                              <div className="flex items-center gap-2">
                                <div className="bg-slate-100 p-1.5 rounded-lg">
                                  <User size={14} className="text-slate-600" />
                                </div>
                                <span className="text-gray-700">
                                  {item.payment_by}
                                </span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

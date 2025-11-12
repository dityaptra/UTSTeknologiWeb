import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import Notiflix from "notiflix";
import apiClient from "../../utils/apiClient";
import {
  QrCode,
  Wallet,
  ArrowLeft,
  CreditCard,
  CheckCircle2,
  Clock,
  Package,
  DollarSign,
  Calendar,
  XCircle,
} from "lucide-react";

export default function TagihanCheckout() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const cart = state?.cart || [];

  const [method, setMethod] = useState("");
  const [showQR, setShowQR] = useState(false);
  const [tenor, setTenor] = useState("");
  const [dueDate, setDueDate] = useState(null);
  const [showCancel, setShowCancel] = useState(false);

  const total = cart.reduce(
    (sum, i) =>
      sum +
      (parseFloat(i.iuran) || 0) +
      (parseFloat(i.dedosan) || 0) +
      (parseFloat(i.peturunan) || 0),
    0
  );

  const handlePay = async () => {
    try {
      if (method === "qris") {
        setShowQR(true);
        setShowCancel(true);
        Notiflix.Notify.info("Silakan scan QR untuk menyelesaikan pembayaran.");
        return;
      }

      if (method === "paylater") {
        if (!tenor) {
          Notiflix.Notify.warning("Silakan pilih tenor pembayaran dahulu!");
          return;
        }

        const userData = JSON.parse(localStorage.getItem("user"));
        const userId = userData?.user_id || userData?.id;

        await apiClient.post("/checkout", {
          tagihan_ids: cart.map((c) => c.tagihan_id),
          payment_by: userId,
          status: "pending",
          tenor: tenor,
          tgl_bayar: null,
        });

        localStorage.removeItem("cart");
        Notiflix.Notify.success("Tagihan berhasil diajukan via Pay Later.");
        navigate("/frontpage");
      }
    } catch (err) {
      console.error(err);
      Notiflix.Notify.failure("Gagal melakukan pembayaran.");
    }
  };

  const handleFinishQRPayment = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      const userId = userData?.user_id || userData?.id;

      await apiClient.post("/checkout", {
        tagihan_ids: cart.map((c) => c.tagihan_id),
        payment_by: userId,
        status: "selesai",
        tgl_bayar: new Date().toISOString(),
      });

      localStorage.removeItem("cart");
      Notiflix.Notify.success("Pembayaran berhasil! Tagihan lunas.");
      navigate("/frontpage");
    } catch (err) {
      console.error("Checkout Error:", err.response?.data || err.message);
      Notiflix.Notify.failure("Gagal menyelesaikan pembayaran QRIS.");
    }
  };

  const handleCancelPayment = () => {
    setShowQR(false);
    setShowCancel(false);
    setMethod("");
    setTenor("");
    Notiflix.Notify.info("Metode pembayaran dibatalkan.");
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b-2 border-indigo-500">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="bg-emerald-100 p-2 rounded-xl">
            <CreditCard size={28} className="text-emerald-600" />
          </div>
          <div>
            <h1 className="font-bold text-xl text-gray-800">
              Checkout Pembayaran
            </h1>
            <p className="text-sm text-gray-500">
              Selesaikan pembayaran tagihan Anda
            </p>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto p-6">
        {cart.length === 0 ? (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-12 text-center">
            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package size={32} className="text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">
              Keranjang Kosong
            </h3>
            <button
              onClick={() => navigate("/frontpage")}
              className="flex items-center gap-2 bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-medium mx-auto"
            >
              <ArrowLeft size={18} /> Kembali ke Halaman Utama
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT SIDE */}
            <div className="lg:col-span-2 space-y-6">
              {/* Ringkasan Tagihan */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                  <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                    <Package size={20} className="text-indigo-600" />
                    Ringkasan Tagihan
                  </h2>
                </div>
                <div className="p-6 space-y-3">
                  {cart.map((item) => {
                    const totalItem =
                      (parseFloat(item.iuran) || 0) +
                      (parseFloat(item.dedosan) || 0) +
                      (parseFloat(item.peturunan) || 0);
                    return (
                      <div
                        key={item.tagihan_id}
                        className="border-2 border-slate-200 rounded-xl p-4 bg-slate-50"
                      >
                        <div className="flex justify-between items-center mb-3">
                          <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-sm font-semibold">
                            ID Tagihan: {item.tagihan_id}
                          </span>
                          <div className="flex items-center gap-1 text-gray-500 text-xs">
                            <Calendar size={14} />
                            {new Date(item.tgl).toLocaleDateString("id-ID")}
                          </div>
                        </div>
                        <div className="flex justify-between text-sm font-medium">
                          <span>Total:</span>
                          <span className="text-indigo-700">
                            Rp {totalItem.toLocaleString("id-ID")}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Metode Pembayaran */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                  <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                    <Wallet size={20} className="text-purple-600" />
                    Pilih Metode Pembayaran
                  </h2>
                </div>

                <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* QRIS */}
                  <button
                    onClick={() => {
                      setMethod("qris");
                      setShowCancel(true);
                      setShowQR(true);
                    }}
                    className={`border-2 rounded-xl p-5 text-left transition-all ${
                      method === "qris"
                        ? "border-emerald-500 bg-emerald-50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          method === "qris" ? "bg-emerald-100" : "bg-slate-100"
                        }`}
                      >
                        <QrCode size={24} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 mb-1">QRIS</p>
                        <p className="text-sm text-gray-600">
                          Scan QR dengan e-wallet
                        </p>
                      </div>
                    </div>
                  </button>

                  {/* Pay Later */}
                  <button
                    onClick={() => {
                      setMethod("paylater");
                      setShowQR(false);
                      setShowCancel(true);
                    }}
                    className={`border-2 rounded-xl p-5 text-left transition-all ${
                      method === "paylater"
                        ? "border-blue-500 bg-blue-50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className={`p-2 rounded-lg ${
                          method === "paylater" ? "bg-blue-100" : "bg-slate-100"
                        }`}
                      >
                        <Clock size={24} />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-800 mb-1">
                          Pay Later
                        </p>
                        <p className="text-sm text-gray-600">
                          Bayar ke petugas/bendesa
                        </p>
                      </div>
                    </div>
                  </button>
                </div>

                {/* Pilihan Tenor */}
                {method === "paylater" && (
                  <div className="px-6 pb-6">
                    <h3 className="font-semibold text-gray-700 mb-3">
                      Pilih Tenor PayLater
                    </h3>
                    <div className="grid grid-cols-3 gap-4">
                      {[1, 3, 6].map((bulan) => (
                        <button
                          key={bulan}
                          onClick={() => {
                            setTenor(bulan);
                            const now = new Date();
                            const jatuhTempo = new Date(
                              now.setMonth(now.getMonth() + bulan)
                            );
                            setDueDate(jatuhTempo);
                          }}
                          className={`border-2 rounded-xl p-4 text-center transition-all ${
                            tenor === bulan
                              ? "border-orange-500 bg-orange-50"
                              : "border-slate-200 bg-white"
                          }`}
                        >
                          <p className="font-semibold text-lg text-gray-800">
                            {bulan} Bulan
                          </p>
                          <p className="text-sm text-gray-600">
                            Cicilan Rp {(total / bulan).toLocaleString("id-ID")}
                          </p>
                        </button>
                      ))}
                    </div>
                    {dueDate && (
                      <div className="mt-4 bg-yellow-50 border border-yellow-300 rounded-xl p-3 flex items-center gap-2 text-yellow-700">
                        <Calendar size={18} />
                        <span className="font-medium">
                          Jatuh tempo pembayaran:{" "}
                          <strong>
                            {dueDate.toLocaleDateString("id-ID", {
                              day: "2-digit",
                              month: "long",
                              year: "numeric",
                            })}
                          </strong>
                        </span>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* QRIS View */}
              {showQR && (
                <div className="bg-white rounded-2xl shadow-sm border-2 border-emerald-500 overflow-hidden text-center p-6">
                  <h2 className="font-bold text-lg text-emerald-700 mb-4">
                    Scan QR Code untuk Pembayaran
                  </h2>
                  <img
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=Pembayaran%20Rp%20${total.toLocaleString(
                      "id-ID"
                    )}`}
                    alt="QRIS Code"
                    className="mx-auto mb-4"
                  />
                  <button
                    onClick={handleFinishQRPayment}
                    className="bg-emerald-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-emerald-700"
                  >
                    <CheckCircle2 size={20} className="inline mr-2" />
                    Konfirmasi Pembayaran
                  </button>
                </div>
              )}

              {/* Tombol Batal */}
              {showCancel && (
                <div className="text-center mt-6">
                  <button
                    onClick={handleCancelPayment}
                    className="flex items-center justify-center gap-2 mx-auto px-5 py-2 rounded-xl bg-red-100 text-red-600 font-semibold hover:bg-red-200"
                  >
                    <XCircle size={18} /> Batalkan Pembayaran
                  </button>
                </div>
              )}
            </div>

            {/* RIGHT SIDE */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden sticky top-6 p-6">
                <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2 mb-4">
                  <DollarSign size={20} className="text-indigo-600" /> Total
                  Pembayaran
                </h2>
                <div className="text-3xl font-bold text-indigo-600 mb-6">
                  Rp {total.toLocaleString("id-ID")}
                </div>

                {/* Tombol Dinamis */}
                {method === "paylater" && !showQR && (
                  <button
                    onClick={handlePay}
                    className="w-full bg-emerald-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-emerald-700"
                  >
                    Ajukan Pay Later
                  </button>
                )}

                {method === "qris" && !showQR && (
                  <button
                    onClick={handlePay}
                    className="w-full bg-emerald-600 text-white px-6 py-3.5 rounded-xl font-semibold hover:bg-emerald-700"
                  >
                    Tampilkan QR Code
                  </button>
                )}

                <button
                  onClick={() => navigate(-1)}
                  className="w-full mt-3 bg-indigo-600 text-white px-6 py-3.5 rounded-xl font-medium hover:bg-indigo-700"
                >
                  <ArrowLeft size={18} className="inline mr-2" /> Kembali
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

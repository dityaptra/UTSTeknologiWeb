import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Notiflix from "notiflix";
import { ArrowLeft, ShoppingCart, Trash2, Package, DollarSign, CreditCard, XCircle } from "lucide-react";

export default function TagihanCart() {
  const [cart, setCart] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart")) || [];
    setCart(savedCart);
  }, []);

  const handleRemove = (tagihan_id) => {
    const updated = cart.filter((item) => item.tagihan_id !== tagihan_id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
    Notiflix.Notify.info("Item dihapus dari keranjang");
  };

  const handleClear = () => {
    Notiflix.Confirm.show(
      "Konfirmasi Hapus",
      "Apakah Anda yakin ingin mengosongkan keranjang?",
      "Ya, Kosongkan",
      "Batal",
      () => {
        setCart([]);
        localStorage.removeItem("cart");
        Notiflix.Notify.warning("Keranjang dikosongkan");
      }
    );
  };

  const handleCheckout = () => {
    if (cart.length === 0) {
      Notiflix.Notify.failure("Keranjang masih kosong");
      return;
    }
    navigate("/tagihan-checkout", { state: { cart } });
  };

  const totalPembayaran = cart.reduce((sum, item) => {
    const total =
      (parseFloat(item.iuran) || 0) +
      (parseFloat(item.dedosan) || 0) +
      (parseFloat(item.peturunan) || 0);
    return sum + total;
  }, 0);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="bg-white shadow-sm border-b-2 border-indigo-500">
        <div className="max-w-5xl mx-auto px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-100 p-2 rounded-xl">
              <ShoppingCart size={28} className="text-emerald-600" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-gray-800">Keranjang Tagihan</h1>
              <p className="text-sm text-gray-500">
                {cart.length} item dalam keranjang
              </p>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Cart Items */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="bg-slate-50 px-6 py-4 border-b border-slate-200">
                <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                  <Package size={20} className="text-indigo-600" />
                  Daftar Tagihan
                </h2>
              </div>

              {cart.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ShoppingCart size={32} className="text-slate-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    Keranjang Kosong
                  </h3>
                  <p className="text-sm text-gray-500 mb-4">
                    Belum ada tagihan dalam keranjang. Tambahkan tagihan dari halaman utama.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {cart.map((item) => {
                    const total =
                      (parseFloat(item.iuran) || 0) +
                      (parseFloat(item.dedosan) || 0) +
                      (parseFloat(item.peturunan) || 0);
                    return (
                      <div key={item.tagihan_id} className="p-5">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="bg-indigo-50 text-indigo-700 px-3 py-1 rounded-lg text-sm font-semibold">
                                ID Tagihan: {item.tagihan_id}
                              </span>
                              <span className="bg-red-50 text-red-700 px-3 py-1 rounded-lg text-xs font-semibold uppercase">
                                Belum Lunas
                              </span>
                            </div>

                            <div className="space-y-1 text-sm">
                              <p className="text-gray-600">
                                <span className="font-medium">Iuran:</span> Rp {(parseFloat(item.iuran) || 0).toLocaleString("id-ID")}
                              </p>
                              <p className="text-gray-600">
                                <span className="font-medium">Dedosan:</span> Rp {(parseFloat(item.dedosan) || 0).toLocaleString("id-ID")}
                              </p>
                              <p className="text-gray-600">
                                <span className="font-medium">Peturunan:</span> Rp {(parseFloat(item.peturunan) || 0).toLocaleString("id-ID")}
                              </p>
                            </div>

                            <div className="mt-3 flex items-center gap-2">
                              <DollarSign size={16} className="text-purple-600" />
                              <span className="text-sm font-medium text-gray-600">Total:</span>
                              <span className="text-lg font-bold text-purple-600">
                                Rp {total.toLocaleString("id-ID")}
                              </span>
                            </div>
                          </div>

                          <button
                            onClick={() => handleRemove(item.tagihan_id)}
                            className="flex items-center gap-2 bg-red-100 text-red-700 px-4 py-2 rounded-xl font-medium transition-all duration-200 hover:bg-red-200"
                          >
                            <Trash2 size={16} />
                            Hapus
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Action Buttons - Mobile */}
            {cart.length > 0 && (
              <div className="flex gap-3 mt-4 lg:hidden">
                <button
                  onClick={() => navigate(-1)}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-gray-700 border-2 border-slate-200 px-4 py-3 rounded-xl font-semibold transition-all duration-200"
                >
                  <ArrowLeft size={18} />
                  Kembali
                </button>
                <button
                  onClick={handleClear}
                  className="flex-1 flex items-center justify-center gap-2 bg-red-50 text-red-600 border-2 border-red-200 px-4 py-3 rounded-xl font-semibold transition-all duration-200"
                >
                  <XCircle size={18} />
                  Kosongkan
                </button>
              </div>
            )}
          </div>

          {/* Right: Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden sticky top-6">
              <div className="bg-indigo-50 px-6 py-4 border-b border-indigo-200">
                <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                  <CreditCard size={20} className="text-indigo-600" />
                  Ringkasan Pembayaran
                </h2>
              </div>

              <div className="p-6 space-y-4">
                {/* Summary Details */}
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Jumlah Item</span>
                    <span className="font-semibold text-gray-800">{cart.length} tagihan</span>
                  </div>
                  
                  <div className="border-t border-slate-200 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-base font-semibold text-gray-700">Total Pembayaran</span>
                      <span className="text-2xl font-bold text-indigo-600">
                        Rp {totalPembayaran.toLocaleString("id-ID")}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={handleCheckout}
                  disabled={cart.length === 0}
                  className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-3.5 rounded-xl font-semibold transition-all duration-200 hover:bg-emerald-700 disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  <CreditCard size={20} />
                  Lanjut Pembayaran
                </button>

                {/* Desktop Action Buttons */}
                <div className="hidden lg:flex flex-col gap-2">
                  <button
                    onClick={handleClear}
                    disabled={cart.length === 0}
                    className="w-full flex items-center justify-center gap-2 bg-red-100 text-red-700 border-2 border-red-200 px-4 py-2.5 rounded-xl font-medium transition-all duration-200 disabled:bg-slate-100 disabled:text-slate-400 disabled:border-slate-200 disabled:cursor-not-allowed hover:bg-red-200"
                  >
                    <XCircle size={18} />
                    Kosongkan Keranjang
                  </button>
                  <button
                    onClick={() => navigate(-1)}
                    className="w-full flex items-center justify-center gap-2 bg-indigo-600 text-white px-4 py-2.5 rounded-xl font-medium transition-all duration-200 hover:bg-indigo-700 mx-auto" 
                  >
                    <ArrowLeft size={18} />
                    Kembali
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
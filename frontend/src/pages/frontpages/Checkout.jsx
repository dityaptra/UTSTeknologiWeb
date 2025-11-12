// src/pages/frontpages/Checkout.jsx
import { useState } from "react";
import { useCart } from "../../utils/CartContext";
import { toast } from "react-toastify";
import apiClient from "../../utils/apiClient";
import { Link, useNavigate } from "react-router-dom";

export default function Checkout() {
  const { cartItems, clearCart, getTotalPrice } = useCart();
  const navigate = useNavigate();

  // 🧾 Data form pembeli
  const [form, setForm] = useState({
    name: "",
    email: "",
    address: "",
    payment_method: "transfer",
  });

  const [loading, setLoading] = useState(false);
  const totalHarga = getTotalPrice();
  // 🚀 Proses checkout ke backend Laravel
  const handleCheckout = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return toast.error("Keranjang masih kosong!");
    if (!form.name || !form.email || !form.address)
      return toast.error("Semua data wajib diisi!");

    setLoading(true);

    try {
      const orderData = {
        ...form,
        total_price: totalHarga,
        items: cartItems.map((item) => ({
          product_id: item.id,
          quantity: item.quantity || 1,
          price: item.price,
        })),
      };

      const res = await apiClient.post("/orders", orderData);
      toast.success("Pesanan berhasil dibuat!");
      clearCart();
      navigate("/checkout/success");
    } catch (error) {
      console.error(error);
      toast.error(
        error.response?.data?.message ||
          "Terjadi kesalahan saat memproses pesanan."
      );
    } finally {
      setLoading(false);
    }
  };

  // 🛒 Jika keranjang kosong
  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-16">
        <h2 className="text-2xl font-bold mb-3">Keranjang Kosong 🛒</h2>
        <p className="text-gray-600 mb-5">
          Silakan pilih produk sebelum melakukan checkout.
        </p>
        <Link
          to="/products"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 transition"
        >
          Lihat Produk
        </Link>
      </div>
    );
  }

  // 🧾 Form checkout + ringkasan
  return (
    <div className="max-w-5xl mx-auto bg-white shadow-lg rounded-xl p-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-800 border-b pb-3">
        Checkout Pesanan
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* 🧍‍♀️ Form Data Pembeli */}
        <form onSubmit={handleCheckout} className="space-y-5">
          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Nama Lengkap
            </label>
            <input
              type="text"
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Email
            </label>
            <input
              type="email"
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              required
            />
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Alamat Pengiriman
            </label>
            <textarea
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
              rows="3"
              value={form.address}
              onChange={(e) => setForm({ ...form, address: e.target.value })}
              required
            ></textarea>
          </div>

          <div>
            <label className="block mb-1 font-semibold text-gray-700">
              Metode Pembayaran
            </label>
            <select
              className="border border-gray-300 rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-purple-400"
              value={form.payment_method}
              onChange={(e) =>
                setForm({ ...form, payment_method: e.target.value })
              }
            >
              <option value="transfer">Transfer Bank</option>
              <option value="cod">COD (Bayar di Tempat)</option>
              <option value="ewallet">E-Wallet</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-3 font-semibold text-white rounded-lg transition ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-purple-600 hover:bg-purple-700"
            }`}
          >
            {loading ? "Memproses..." : "Konfirmasi & Bayar"}
          </button>
        </form>

        {/* 🧾 Ringkasan Pesanan */}
        <div>
          <h2 className="text-xl font-semibold mb-3 text-gray-800">
            Ringkasan Pesanan
          </h2>
          <div className="border rounded-lg p-4 bg-gray-50">
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border-b py-3"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={
                      item.img?.startsWith("http")
                        ? item.img
                        : `http://127.0.0.1:8000/storage/${item.img}`
                    }
                    alt={item.name}
                    className="w-14 h-14 object-cover rounded"
                  />
                  <div>
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      {item.quantity || 1} x Rp {item.price.toLocaleString()}
                    </p>
                  </div>
                </div>
                <p className="font-semibold text-gray-700">
                  Rp {(item.price * (item.quantity || 1)).toLocaleString()}
                </p>
              </div>
            ))}

            <div className="mt-4 border-t pt-3 text-right">
              <p className="text-lg font-bold text-gray-800">
                Total:{" "}
                <span className="text-purple-600">
                  Rp {totalHarga.toLocaleString()}
                </span>
              </p>
            </div>
          </div>

          <Link
            to="/cart"
            className="block text-center text-purple-600 mt-4 hover:underline"
          >
            ← Kembali ke Keranjang
          </Link>
        </div>
      </div>
    </div>
  );
}

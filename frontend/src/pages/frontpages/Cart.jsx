import { Link } from "react-router-dom";
import { useCart } from "../../utils/CartContext";
import { toast } from "react-toastify";
import { Minus, Plus, Trash2, CheckCircle2 } from "lucide-react";

export default function Cart() {
  const { cartItems, removeFromCart, clearCart, updateQuantity } = useCart();

  // Hitung total harga
  const totalHarga = cartItems.reduce(
    (sum, item) => sum + item.price * (item.quantity || 1),
    0
  );

  // Simulasi checkout
  const handleCheckout = () => {
    toast.success("✅ Checkout berhasil! Pesananmu sedang diproses.");
    clearCart();
  };

  if (cartItems.length === 0) {
    return (
      <div className="text-center mt-16">
        <h2 className="text-2xl font-bold mb-3 text-gray-800">
          Keranjang Belanja Kosong 🛒
        </h2>
        <p className="text-gray-600 mb-5">
          Yuk, pilih produk favoritmu dan tambahkan ke keranjang!
        </p>
        <Link
          to="/products"
          className="bg-purple-700 text-white px-4 py-2 rounded hover:bg-purple-800 transition"
        >
          Lihat Produk
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-xl rounded-xl p-6 border border-gray-200">
      <h1 className="text-2xl font-bold mb-6 text-gray-800 border-b pb-3">
        Keranjang Belanja
      </h1>

      <table className="table-auto w-full border-collapse mb-6">
        <thead>
          <tr className="bg-gradient-to-r from-purple-700 to-rose-600 text-white">
            <th className="p-3 border">#</th>
            <th className="p-3 border text-left">Produk</th>
            <th className="p-3 border text-center">Jumlah</th>
            <th className="p-3 border text-right">Harga</th>
            <th className="p-3 border text-right">Total</th>
            <th className="p-3 border text-center">Aksi</th>
          </tr>
        </thead>
        <tbody>
          {cartItems.map((item, index) => (
            <tr
              key={item.id}
              className="border hover:bg-amber-50 transition-all duration-200"
            >
              <td className="p-3 text-center font-medium">{index + 1}</td>

              {/* Produk */}
              <td className="p-3 flex items-center gap-3">
                <img
                  src={
                    item.img?.startsWith("http")
                      ? item.img
                      : `http://127.0.0.1:8000/storage/${item.img}`
                  }
                  alt={item.name}
                  className="w-16 h-16 object-cover rounded-lg shadow"
                />
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-sm text-gray-500">
                    Rp {item.price.toLocaleString()}
                  </p>
                </div>
              </td>

              {/* Jumlah */}
              <td className="p-3 text-center">
                <div className="flex justify-center items-center gap-2">
                  <button
                    onClick={() =>
                      updateQuantity(item.id, (item.quantity || 1) - 1)
                    }
                    className="p-1 bg-gray-200 hover:bg-gray-300 rounded"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="min-w-[24px] text-center">
                    {item.quantity || 1}
                  </span>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, (item.quantity || 1) + 1)
                    }
                    className="p-1 bg-gray-200 hover:bg-gray-300 rounded"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </td>

              {/* Harga */}
              <td className="p-3 text-right text-gray-700">
                Rp {item.price.toLocaleString()}
              </td>

              {/* Total */}
              <td className="p-3 text-right font-semibold text-gray-900">
                Rp {(item.price * (item.quantity || 1)).toLocaleString()}
              </td>

              {/* Aksi */}
              <td className="p-3 text-center">
                <button
                  onClick={() => {
                    removeFromCart(item.id);
                    toast.info(`${item.name} dihapus dari keranjang.`);
                  }}
                  className="text-red-600 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Total & tombol aksi */}
      <div className="flex justify-between items-center mt-6 flex-wrap gap-4">
        <button
          onClick={() => {
            clearCart();
            toast.warn("Keranjang dikosongkan.");
          }}
          className="text-red-600 flex items-center gap-1 hover:text-red-700 transition"
        >
          <Trash2 size={16} /> Kosongkan Keranjang
        </button>

        <div className="text-right">
          <p className="text-lg font-bold text-gray-800">
            Total:{" "}
            <span className="text-rose-600">
              Rp {totalHarga.toLocaleString()}
            </span>
          </p>
          <Link
            to="/checkout"
            className="mt-3 bg-purple-600 text-white px-5 py-2 rounded hover:bg-purple-700 transition"
          >
            Lanjut ke Checkout
          </Link>
        </div>
      </div>
    </div>
  );
}

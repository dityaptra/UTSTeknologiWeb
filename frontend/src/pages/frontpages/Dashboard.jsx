import { Link } from "react-router-dom";
import { useProducts } from "../../utils/ProductContext";
import { useCart } from "../../utils/CartContext";
import { toast } from "react-toastify";

export default function Dashboard() {
  const { products, isLoading, isError } = useProducts();
  const { addToCart } = useCart();

  if (isLoading) return <p className="text-center mt-10">Memuat produk...</p>;
  if (isError)
    return (
      <p className="text-center mt-10 text-red-500">Gagal memuat produk.</p>
    );

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-linear-to-r from-purple-700 via-rose-600 to-pink-500 text-white py-20 rounded-xl mb-12 text-center shadow-xl">
        <h1 className="text-4xl font-bold mb-4">Selamat Datang di DityaStore</h1>
        <p className="text-lg mb-6">
          Belanja produk terbaik dengan mudah dan cepat. Dapatkan promo menarik
          setiap hari!
        </p>
        <Link
          to="/products"
          className="bg-amber-300 text-purple-900 font-semibold px-6 py-3 rounded-full shadow hover:bg-amber-400 transition"
        >
          Lihat Semua Produk
        </Link>
      </section>

      {/* 🛍️ Produk Terbaru */}
      <section>
        <h2 className="text-2xl font-bold mb-6 text-gray-800">
          Produk Terbaru
        </h2>

        {products?.length === 0 ? (
          <p>Tidak ada produk tersedia.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map((p) => (
              <div
                key={p.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                <img
                  src={
                    p.img.startsWith("http")
                      ? p.img
                      : `http://127.0.0.1:8000/storage/${p.img}`
                  }
                  alt={p.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-4 flex flex-col grow">
                  <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
                  <p className="text-gray-500 text-sm mb-2">
                    {p.category?.name ? `#${p.category.name}` : ""}
                  </p>
                  <p className="text-blue-600 font-bold mb-3">
                    Rp {p.price.toLocaleString("id-ID")}
                  </p>
                  <div className="mt-auto flex justify-between items-center">
                    <Link
                      to={`/products/${p.id}`}
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Detail
                    </Link>
                    <button
                      onClick={() => {
                        addToCart(p);
                        toast.success(`${p.name} ditambahkan ke keranjang!`);
                      }}
                      className="bg-rose-600 text-white text-sm px-3 py-1 rounded hover:bg-rose-700"
                    >
                      + Keranjang
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

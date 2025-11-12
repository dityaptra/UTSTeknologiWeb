import React from "react";
import { Link } from "react-router-dom";
import { useProducts } from "../../utils/ProductContext";
import { useCart } from "../../utils/CartContext";
import { toast } from "react-toastify";

export default function Products() {
  const { getProducts } = useProducts();
  const { addToCart } = useCart();

  // Ambil semua produk (tanpa filter)
  const { data, isLoading, isError } = getProducts({
    page: 1,
    limit: 50,
  });

  const products = data?.data ?? [];

  if (isLoading)
    return (
      <p className="text-center text-gray-500 mt-10">Memuat produk...</p>
    );

  if (isError)
    return (
      <p className="text-center text-red-500 mt-10">
        Terjadi kesalahan saat memuat produk.
      </p>
    );

  if (products.length === 0)
    return (
      <p className="text-center text-gray-500 mt-10">
        Belum ada produk yang tersedia.
      </p>
    );

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Judul Halaman */}
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center">
        Semua Produk
      </h1>

      {/* Grid Produk */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-4 flex flex-col"
          >
            <img
              src={product.img_url}
              alt={product.name}
              className="w-full h-48 object-cover rounded-md mb-3"
            />

            <h2 className="text-lg font-semibold text-gray-800 line-clamp-1">
              {product.name}
            </h2>
            <p className="text-blue-600 font-bold mb-3">
              Rp {product.price.toLocaleString()}
            </p>

            <div className="mt-auto flex justify-between items-center gap-2">
              <Link
                to={`/products/${product.id}`}
                className="text-sm text-blue-600 hover:underline"
              >
                Detail
              </Link>

              <button
                onClick={() => {
                  addToCart(product);
                  toast.success(`${product.name} ditambahkan ke keranjang.`);
                }}
                className="bg-rose-600 hover:bg-rose-700 text-white text-sm px-3 py-1.5 rounded-md shadow"
              >
                + Keranjang
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// src/pages/products/ProductDetail.jsx
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useProducts } from "../../utils/ProductContext";
import { useCart } from "../../utils/CartContext";
import { toast } from "react-toastify";

export default function ProductDetail() {
  const { id } = useParams();
  const { getProductById } = useProducts();
  const { addToCart } = useCart();

  // 🔹 Ambil data produk berdasarkan ID
  const {
    data: product,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["product", id],
    queryFn: () => getProductById(id),
  });

  // 🔹 Tampilan loading / error
  if (isLoading)
    return <p className="text-center mt-10 text-gray-500">Memuat produk...</p>;

  if (isError || !product)
    return (
      <div className="text-center mt-10">
        <p className="text-red-500 font-medium">Produk tidak ditemukan.</p>
        <Link
          to="/products"
          className="text-blue-600 hover:underline block mt-3"
        >
          ← Kembali ke Daftar Produk
        </Link>
      </div>
    );

  return (
    <div className="max-w-5xl mx-auto bg-white p-6 md:p-10 rounded-2xl shadow">
      {/* 🔹 Gambar + Info Produk */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <img
          src={product.img || "/no-image.png"}
          alt={product.name}
          className="w-full h-80 object-cover rounded-xl border"
        />

        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">
            {product.name}
          </h1>
          <p className="text-gray-500 mb-2">
            Kategori:{" "}
            <span className="font-medium">
              {product.category?.category || "Tidak diketahui"}
            </span>
          </p>
          <p className="text-blue-600 text-2xl font-bold mb-4">
            Rp {Number(product.price).toLocaleString("id-ID")}
          </p>
          <p className="text-gray-700 mb-4 leading-relaxed">
            {product.description || "Deskripsi belum tersedia."}
          </p>
          <p className="text-sm text-gray-500 mb-4">
            Stok tersedia: <span className="font-medium">{product.stock}</span>
          </p>

          {/* 🔘 Tombol Aksi */}
          <div className="flex flex-wrap gap-4 mt-4">
            <button
              onClick={() => {
                addToCart(product);
                toast.success(`${product.name} ditambahkan ke keranjang.`);
              }}
              className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Tambah ke Keranjang
            </button>

            <Link
              to="/products"
              className="border border-gray-400 px-5 py-2 rounded-lg hover:bg-gray-100 transition"
            >
              Kembali
            </Link>
          </div>
        </div>
      </div>

      {/* 🔹 Info Tambahan */}
      <div className="mt-10 border-t pt-6">
        <h2 className="text-lg font-semibold mb-3 text-gray-800">
          Informasi Tambahan
        </h2>
        <ul className="list-disc list-inside text-gray-600 space-y-1">
          <li>SKU: #{product.id}</li>
          <li>
            Diperbarui:{" "}
            {product.updated_at
              ? new Date(product.updated_at).toLocaleDateString("id-ID")
              : "-"}
          </li>
          <li>
            Penjual: <span className="font-medium">Admin Toko</span>
          </li>
        </ul>
      </div>
    </div>
  );
}

import React from "react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import { Pencil, Trash2, ImageOff } from "lucide-react";

export default function ProductTable({ products, pagination, onDelete }) {
  const handleDeleteConfirm = (id) => {
    Swal.fire({
      title: "Yakin ingin menghapus produk ini?",
      text: "Tindakan ini akan menghilangkan produk!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, hapus!",
      cancelButtonText: "Batal",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          await onDelete(id);
          Swal.fire({
            title: "Dihapus!",
            text: "Produk berhasil dihapus.",
            icon: "success",
            timer: 1500,
            showConfirmButton: false,
          });
        } catch (error) {
          Swal.fire({
            title: "Gagal!",
            text: "Terjadi kesalahan saat menghapus produk.",
            icon: "error",
          });
        }
      }
    });
  };

  return (
    <table className="table-auto w-full border border-gray-300">
      <thead className="bg-gray-100 text-left">
        <tr>
          <th className="p-2 border border-gray-300 text-center">#</th>
          <th className="p-2 border border-gray-300">Gambar</th>
          <th className="p-2 border border-gray-300">Nama</th>
          <th className="p-2 border border-gray-300">Kategori</th>
          <th className="p-2 border border-gray-300">Harga</th>
          <th className="p-2 border border-gray-300">Stok</th>
          <th className="p-2 border border-gray-300 text-center">Aksi</th>
        </tr>
      </thead>
      <tbody>
        {products.length === 0 ? (
          <tr>
            <td colSpan="7" className="text-center py-4 text-gray-500">
              Tidak ada produk ditemukan.
            </td>
          </tr>
        ) : (
          products.map((p, index) => (
            <tr key={p.id} className="hover:bg-gray-50">
              <td className="p-2 border border-gray-300 text-center">
                {(pagination.current_page - 1) * pagination.per_page + index + 1}
              </td>
              <td className="p-2 border border-gray-300 text-center">
                {p.img ? (
                  <img
                    src={
                      p.img.startsWith("http")
                        ? p.img
                        : `http://127.0.0.1:8000/storage/${p.img}`
                    }
                    alt={p.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                ) : (
                  <div className="flex justify-center items-center w-16 h-16 bg-gray-100 rounded">
                    <ImageOff className="w-6 h-6 text-gray-400" />
                  </div>
                )}
              </td>
              <td className="p-2 border border-gray-300">{p.name}</td>
              <td className="p-2 border border-gray-300">
                {p.category?.category || "-"}
              </td>
              <td className="p-2 border border-gray-300">
                Rp {Number(p.price).toLocaleString("id-ID")}
              </td>
              <td className="p-2 border border-gray-300 text-center">
                {p.stock}
              </td>
              <td className="p-2 border border-gray-300 text-center">
                <div className="flex justify-center gap-3">
                  <Link
                    to={`/admin/edit-product/${p.id}`}
                    className="text-blue-600 hover:text-blue-800 transition"
                    title="Edit Produk"
                  >
                    <Pencil className="w-5 h-5" />
                  </Link>
                  <button
                    onClick={() => handleDeleteConfirm(p.id)}
                    className="text-red-600 hover:text-red-800 transition"
                    title="Hapus Produk"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}

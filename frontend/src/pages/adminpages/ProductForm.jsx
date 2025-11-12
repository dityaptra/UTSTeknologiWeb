import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { useProducts } from "../../utils/ProductContext";
import { useQuery } from "@tanstack/react-query";

export default function ProductForm() {
  const { addProduct, getCategories } = useProducts();

  const navigate = useNavigate();
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  // ✅ State utama untuk form data
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
    category_id: "",
    description: "",
    img: null,
    preview: null, // untuk preview gambar
  });

  const [errors, setErrors] = useState({});

  // ✅ Handle perubahan input (termasuk file upload)
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files && files.length > 0) {
      const file = files[0];
      setFormData({
        ...formData,
        [name]: file,
        preview: URL.createObjectURL(file), // tampilkan preview otomatis
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  // ✅ Handle submit (kirim data ke backend)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});

    const data = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (key !== "preview" && value !== null && value !== "") {
        data.append(key, value);
      }
    });

    try {
      await addProduct(data); // gunakan fungsi dari context
      toast.success("Produk berhasil disimpan!");
      setTimeout(() => navigate("/admin/dashboard"), 1000);
    } catch (error) {
      if (error.response?.status === 422) {
        setErrors(error.response.data.errors);
        toast.error("Periksa kembali data yang dimasukkan.");
      } else {
        console.error(error);
        toast.error("Gagal menyimpan produk.");
      }
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto bg-white shadow-md rounded-2xl p-6 space-y-4"
    >
      <h2 className="text-xl font-semibold text-gray-700 mb-4 border-b pb-2">
        Tambah Produk
      </h2>

      {/* Nama Produk */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-600 mb-1">
          Nama Produk
        </label>
        <input
          name="name"
          placeholder="Nama Produk"
          onChange={handleChange}
          value={formData.name}
          className={`border rounded-md p-2 w-full ${
            errors.name ? "border-red-500" : ""
          }`}
        />
        {errors.name && (
          <p className="text-red-500 text-sm mt-1">{errors.name[0]}</p>
        )}
      </div>

      {/* Kategori */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-600 mb-1">
          Pilih Kategori
        </label>
        <select
          name="category_id"
          onChange={handleChange}
          value={formData.category_id}
          className="border rounded-md p-2 w-full"
        >
          <option value="">-- Pilih Kategori --</option>
          {categories.map((cat) => (
            <option key={cat.category_id} value={cat.category_id}>
              {cat.category}
            </option>
          ))}
        </select>
        {errors.category_id && (
          <p className="text-red-500 text-sm mt-1">{errors.category_id[0]}</p>
        )}
      </div>

      {/* Harga */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-600 mb-1">Harga</label>
        <input
          name="price"
          type="number"
          placeholder="Harga Produk"
          onChange={handleChange}
          value={formData.price}
          className={`border rounded-md p-2 w-full ${
            errors.price ? "border-red-500" : ""
          }`}
        />
        {errors.price && (
          <p className="text-red-500 text-sm mt-1">{errors.price[0]}</p>
        )}
      </div>

      {/* Stok */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-600 mb-1">Stok</label>
        <input
          name="stock"
          type="number"
          placeholder="Jumlah Stok"
          onChange={handleChange}
          value={formData.stock}
          className={`border rounded-md p-2 w-full ${
            errors.stock ? "border-red-500" : ""
          }`}
        />
        {errors.stock && (
          <p className="text-red-500 text-sm mt-1">{errors.stock[0]}</p>
        )}
      </div>

      {/* Deskripsi */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-600 mb-1">
          Deskripsi
        </label>
        <textarea
          name="description"
          placeholder="Tuliskan deskripsi produk"
          onChange={handleChange}
          value={formData.description}
          rows="3"
          className="border border-gray-300 rounded-lg p-2 focus:outline-none
focus:ring-2 focus:ring-blue-400 resize-none"
        />
      </div>

      {/* ✅ Preview Gambar */}
      <div className="flex flex-col items-start">
        <label className="text-sm font-medium text-gray-600 mb-1">
          Preview Gambar
        </label>
        {formData.preview ? (
          <img
            src={formData.preview}
            alt="Preview"
            className="w-48 h-48 object-cover rounded-lg border mb-2"
          />
        ) : (
          <p className="text-gray-400 text-sm mb-2">Belum ada gambar</p>
        )}
      </div>

      {/* Upload File */}
      <div className="flex flex-col">
        <label className="text-sm font-medium text-gray-600 mb-1">
          Gambar Produk
        </label>
        <input
          name="img"
          type="file"
          accept="image/*"
          onChange={handleChange}
          className="border border-gray-300 rounded-lg p-2 bg-gray-50 file:mr-4
file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:fontsemibold file:bg-blue-100 file:text-blue-600 hover:file:bg-blue-200"
        />
        {errors.img && (
          <p className="text-red-500 text-sm mt-1">{errors.img[0]}</p>
        )}
      </div>

      {/* Tombol Simpan */}
      <button
        type="submit"
        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold
py-2 rounded-lg transition duration-200"
      >
        Simpan Produk
      </button>
    </form>
  );
}

import React, { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { useProducts } from "../../utils/ProductContext";
import { PlusCircle, Package } from "lucide-react";
import ProductFilter from "../../components/ProductFilter";
import ProductSearch from "../../components/ProductSearch";
import ProductTable from "../../components/ProductTable";
import PaginationControls from "../../components/PaginationControls";

export default function AdminDashboard() {
  const { getProducts, getCategories, deleteProduct } = useProducts();

  const [page, setPage] = useState(1);
  const [category_id, setCategoryId] = useState("");
  const [keyword, setKeyword] = useState("");
  const limit = 5;

  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: getCategories,
  });

  const { data, isLoading, isError } = useQuery({
    queryKey: ["products", { page, limit, category_id, keyword }],
    queryFn: () => getProducts({ page, limit, category_id, keyword }),
    keepPreviousData: true,
  });

  const products = data?.data ?? [];
  const pagination = data?.meta ?? {};

  const handleDelete = async (id) => {
    try {
      await deleteProduct.mutateAsync(id);
      toast.success("Produk berhasil dihapus!");
    } catch (err) {
      toast.error("Terjadi kesalahan saat menghapus produk.", err);
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
  };

  if (isLoading) return <p>Loading...</p>;
  if (isError) return <p>Error memuat data produk.</p>;

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      {/* 🔹 Header atas */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div className="flex items-center gap-2">
          <Package className="w-6 h-6 text-green-600" />
          <h1 className="text-2xl font-bold text-gray-800">Manajemen Produk</h1>
        </div>

        <Link
          to="/admin/add-product"
          className="flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-lg shadow-md transition-all duration-200 self-end sm:self-auto"
        >
          <PlusCircle className="w-5 h-5" />
          <span className="font-medium">Tambah Produk</span>
        </Link>
      </div>

      {/* 🔍 Filter & Search */}
      <div className="flex flex-col md:flex-row gap-3 mb-6">
        <ProductFilter
          categories={categories}
          category_id={category_id}
          setCategoryId={setCategoryId}
        />
        <ProductSearch
          keyword={keyword}
          setKeyword={setKeyword}
          onSearch={handleSearch}
        />
      </div>

      {/* 📦 Tabel Produk */}
      <div className="overflow-x-auto">
        <ProductTable
          products={products}
          pagination={pagination}
          onDelete={handleDelete}
        />
      </div>

      {/* 🔢 Pagination */}
      <div className="mt-6 flex justify-center">
        <PaginationControls
          pagination={pagination}
          page={page}
          setPage={setPage}
        />
      </div>
    </div>
  );
}

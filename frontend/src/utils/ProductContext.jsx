import React, { createContext, useContext } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import apiClient from "./apiClient";
// Buat konteks
const ProductContext = createContext();
export const ProductProvider = ({ children }) => {
  const queryClient = useQueryClient();

  const getProducts = async ({
    page = 1,
    limit = 10,
    category_id = "",
    keyword = "",
  }) => {
    try {
      const res = await apiClient.get(
        `/products?page=${page}&limit=${limit}&category_id=${category_id}&keyword=${keyword}`
      );

      // Pastikan struktur data sesuai dengan yang dikembalikan backend
      return {
        data: res.data.data, // daftar produk
        meta: res.data.meta, // info pagination
        links: res.data.links, // navigasi halaman
      };
    } catch (error) {
      console.error("Gagal memuat produk:", error);
      throw error;
    }
  };

  //GET ALL PRODUCTS
  const {
    data: products,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const res = await apiClient.get("/products");
      return res.data.data;
    },
  });
  // SHOW PRODUCT DETAIL
  const getProductById = async (id) => {
    const res = await apiClient.get(`/products/${id}`);
    return res.data.data;
  };

  const getPublishedProducts = async () => {
    const res = await axios.get("/api/products/landing");
    return res.data;
  };

  // ADD PRODUCT
  const addProduct = async (formData) => {
    // Axios otomatis akan lempar error jika request gagal, jadi try/catch tidak wajib di sini
    const response = await apiClient.post("/products", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });

    // Refresh data produk di cache React Query
    await queryClient.invalidateQueries(["products"]);

    return response.data; // cukup kembalikan data-nya
  };

  // UPDATE PRODUCT
  const updateProduct = async (id, formData) => {
    // Gunakan endpoint PUT yang sesuai Laravel resource
    const response = await apiClient.post(
      `/products/${id}?_method=PUT`, // method override untuk Laravel
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );

    // Setelah update, invalidate cache agar data produk terbaru ditampilkan
    await queryClient.invalidateQueries(["products"]);

    return response.data;
  };

  // DELETE PRODUCT
  const deleteProduct = useMutation({
    mutationFn: async (id) => await apiClient.delete(`/products/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["products"]);
    },
  });

  // SHOW CATEGORY DETAIL
  const getCategories = async () => {
    const res = await apiClient.get("/categories");
    return res.data;
  };
  // Export PROVIDER
  return (
    <ProductContext.Provider
      value={{
        products,
        isLoading,
        isError,
        getProductById,
        getPublishedProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        getCategories,
        getProducts,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
export const useProducts = () => useContext(ProductContext);

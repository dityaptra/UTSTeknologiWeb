// src/utils/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

// 1️⃣ Buat context baru
const CartContext = createContext();

// 2️⃣ Provider utama
export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  // 3️⃣ Ambil cart dari localStorage (agar tidak hilang setelah reload)
  useEffect(() => {
    const savedCart = localStorage.getItem("cart");
    if (savedCart) {
      setCartItems(JSON.parse(savedCart));
    }
  }, []);

  // 4️⃣ Simpan cart ke localStorage setiap kali berubah
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cartItems));
  }, [cartItems]);

  // 5️⃣ Tambah produk ke cart
  const addToCart = (product, quantity = 1) => {
    setCartItems((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        // Jika produk sudah ada → update quantity
        const updated = prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
        toast.success("Jumlah produk diperbarui di keranjang.");
        return updated;
      } else {
        toast.success("Produk ditambahkan ke keranjang!");
        return [...prevCart, { ...product, quantity }];
      }
    });
  };

  // 6️⃣ Hapus produk dari cart
  const removeFromCart = (id) => {
    setCartItems((prevCart) => prevCart.filter((item) => item.id !== id));
    toast.info("Produk dihapus dari keranjang.");
  };

  // 7️⃣ Update jumlah produk secara langsung
  const updateQuantity = (id, newQty) => {
    setCartItems((prevCart) =>
      prevCart.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, newQty) } // minimal 1
          : item
      )
    );
  };

  // 8️⃣ Hitung total harga
  const getTotalPrice = () => {
    return cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  };

  // 9️⃣ Bersihkan seluruh cart
  const clearCart = () => {
    setCartItems([]);
    toast.info("Keranjang dikosongkan.");
  };

  // 🔹 Nilai yang bisa diakses di seluruh komponen
  const value = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity, // ✅ sudah sinkron
    clearCart,
    getTotalPrice,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

// 10️⃣ Hook custom agar mudah digunakan
export const useCart = () => useContext(CartContext);

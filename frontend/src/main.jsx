import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { CartProvider } from "./utils/CartContext";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { ProductProvider } from "./utils/ProductContext";
import { AuthProvider } from "./utils/AuthContext";
import "./index.css";
import App from "./App.jsx";

// 🔹 Buat instance QueryClient (pengatur cache dan fetch data)
const queryClient = new QueryClient();

// 🔹 Bungkus seluruh aplikasi dengan QueryClientProvider
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        {/* ProductProvider harus di dalam QueryClientProvider agar bisa akses react-query */}
        <AuthProvider>
          <ProductProvider>
            <CartProvider>
              <App />
              {/* ✅ Tambahkan Toast Container global */}
              <ToastContainer
                position="top-right"
                autoClose={3000}
                theme="colored"
              />
            </CartProvider>
          </ProductProvider>
        </AuthProvider>
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>
);

import { useState } from "react";
import { Link, Outlet, useLocation, Navigate } from "react-router-dom";
import { useCart } from "../utils/CartContext";
import { useAuth } from "../utils/AuthContext";
import { Home, ShoppingBag, Info, ShoppingCart, Menu, X } from "lucide-react";

export default function MainLayout() {
  const { user } = useAuth();
  if (!user) {
    return <Navigate to="/" />;
  }

  const { cartItems } = useCart();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { to: "/", label: "Home", icon: <Home size={20} /> },
    { to: "/products", label: "Produk", icon: <ShoppingBag size={20} /> },
    { to: "/about", label: "Tentang", icon: <Info size={20} /> },
    { to: "/cart", label: "Keranjang", icon: <ShoppingCart size={20} /> },
  ];

  return (
    <div className="flex bg-linear-to-br from-gray-100 via-amber-50 to-rose-50 text-gray-800">
      {/* 🔹 Sidebar kiri (fixed agar tidak ikut scroll) */}
      <aside
        className={`fixed top-0 left-0 z-40 w-64 h-full bg-linear-to-b from-purple-900 via-purple-800 to-rose-800 text-white shadow-2xl transform ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        } transition-transform duration-300 ease-in-out flex flex-col`}
      >
        {/* Header Sidebar */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-purple-700">
          <h1 className="text-2xl font-bold tracking-wide text-amber-300">
            DityaStore
          </h1>
          <button
            className="md:hidden text-2xl text-amber-200 hover:text-white transition"
            onClick={() => setSidebarOpen(false)}
          >
            <X />
          </button>
        </div>

        {/* Navigasi Sidebar */}
        <nav className="flex-1 p-5 space-y-3 font-medium overflow-y-auto">
          {navLinks.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 p-2 rounded-lg transition-all ${
                location.pathname === item.to
                  ? "bg-amber-500 text-purple-900 font-semibold"
                  : "hover:bg-purple-700 hover:text-amber-200"
              }`}
            >
              {item.icon}
              <span>{item.label}</span>
              {item.label === "Keranjang" && cartItems.length > 0 && (
                <span className="ml-auto bg-amber-400 text-purple-900 text-xs px-2 py-0.5 rounded-full">
                  {cartItems.length}
                </span>
              )}
            </Link>
          ))}
        </nav>
      </aside>

      {/* 🔹 Overlay hitam (mobile) */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-40 z-30 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* 🔹 Konten utama (scrollable) */}
      <div className="flex-1 flex flex-col min-h-screen md:ml-64">
        {/* Tombol buka sidebar (mobile only) */}
        <header className="md:hidden flex items-center justify-between bg-purple-900 text-amber-200 shadow px-4 py-3">
          <button className="text-2xl" onClick={() => setSidebarOpen(true)}>
            <Menu />
          </button>
          <h2 className="font-bold text-lg">DityaStore</h2>
        </header>

        {/* Konten halaman (scrollable) */}
        <main className="flex-1 p-6 overflow-y-auto">
          <Outlet />
        </main>

        {/* Footer */}
        <footer className="bg-purple-900 text-amber-200 py-4 text-center text-sm">
          © {new Date().getFullYear()} DityaStore, dibuat dengan React, Tailwind
          & Laravel.
        </footer>
      </div>
    </div>
  );
}

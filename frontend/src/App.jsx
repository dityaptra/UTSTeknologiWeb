import { BrowserRouter, Routes, Route } from "react-router-dom";
import AdminDashboard from "./pages/adminpages/AdminDashboard";
import AdminLayout from "./layouts/AdminLayout";
import AboutPage from "./pages/adminpages/AboutPage";
import MainLayout from "./layouts/MainLayout";
import Dashboard from "./pages/frontpages/Dashboard";
import Products from "./pages/frontpages/Products";
import ProductDetail from "./pages/frontpages/ProductDetail";
import Cart from "./pages/frontpages/Cart";
import Checkout from "./pages/frontpages/Checkout";
import ProductForm from "./pages/adminpages/ProductForm";
import ProductEdit from "./pages/adminpages/ProductEdit";
import CheckoutSuccess from "./pages/frontpages/CheckoutSuccess";
import AdminTagihanLayout from "./layouts/AdminTagihanLayout";
import AdminTagihan from "./pages/adminpages/AdminTagihan";
import CreateTagihan from "./pages/adminpages/CreateTagihan";
import Auth from "./pages/auth/Auth";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginPage from "./pages/LoginPage";
import LogoutPage from "./pages/LogoutPage";
import FrontPage from "./pages/frontpages/Frontpage";
import TagihanCart from "./pages/frontpages/TagihanCart";
import TagihanCheckout from "./pages/frontpages/TagihanCheckout";

export default function App() {
  return (
    <Routes>
      {/* 🔹 Login */}
      <Route path="/" element={<Auth />} />
      <Route path="/frontpage" element={<FrontPage />} />
      <Route path="/tagihan-cart" element={<TagihanCart />} />
      <Route path="/tagihan-checkout" element={<TagihanCheckout />} />

      {/*<Route path="/" element={<LoginPage />} />*/}

      {/* 🔹 Frontpage dengan MainLayout */}
      <Route path="/main" element={<MainLayout />}>
        <Route index element={<Dashboard />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:id" element={<ProductDetail />} />
        <Route path="cart" element={<Cart />} />
        <Route path="checkout" element={<Checkout />} />
        <Route path="checkout/success" element={<CheckoutSuccess />} />
        <Route path="about" element={<AboutPage />} />

        {/*<Route path="logout" element={<LogoutPage />} />*/}
      </Route>

      {/* 🔹 Admin section 
      <Route path="/admin" element={<AdminLayout />}>
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="add-product" element={<ProductForm />} />
        <Route path="edit-product/:id" element={<ProductEdit />} />
      </Route>*/}

      {/* 🔹 Admin section */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="dashboard" element={<AdminDashboard />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="add-product" element={<ProductForm />} />
        <Route path="edit-product/:id" element={<ProductEdit />} />
      </Route>

      <Route
        path="/admin-tagihan"
        element={
          <ProtectedRoute requiredRole="admin">
            <AdminTagihanLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminTagihan />} />
        <Route path="create" element={<CreateTagihan />} />
      </Route>
      {/* 🔹 Admin Tagihan section 
      <Route path="/admin-tagihan" element={<AdminTagihanLayout />}>
        <Route index element={<AdminTagihan />} />
        <Route path="create" element={<CreateTagihan />} />
      </Route>*/}
    </Routes>
  );
}

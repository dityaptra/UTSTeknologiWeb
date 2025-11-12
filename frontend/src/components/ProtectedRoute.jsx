import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, requiredRole }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // Jika belum login, kembalikan ke halaman utama (Auth)
  if (!token) {
    return <Navigate to="/" replace />;
  }

  // Jika role tidak sesuai, arahkan sesuai perannya
  if (requiredRole && role !== requiredRole) {
    if (role === "admin") {
      return <Navigate to="/admin-tagihan" replace />;
    } else if (role === "member") {
      return <Navigate to="/frontpage" replace />;
    } else {
      return <Navigate to="/" replace />;
    }
  }

  // Jika semua sesuai, tampilkan children
  return children;
}

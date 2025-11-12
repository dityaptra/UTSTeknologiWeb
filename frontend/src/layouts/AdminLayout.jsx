import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../utils/AuthContext";

export default function AdminLayout() {

  const { user } = useAuth();
    if (!user || user.role !== 'admin') {
        return <Navigate to="/login" />;
    }

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-1/5 bg-white shadow-md p-4">
        <h2 className="text-lg font-bold mb-4">Admin Panel</h2>
        <nav className="space-y-2">
          <Link to="/admin/dashboard" className="block hover:text-blue-600">
            Dashboard
          </Link>
          <Link to="/admin/about" className="block hover:text-blue-600">
            About
          </Link>
        </nav>
      </aside>

      {/* Konten utama */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

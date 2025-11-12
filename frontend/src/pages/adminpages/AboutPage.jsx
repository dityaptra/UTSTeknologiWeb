import { Link } from "react-router-dom";

export default function About() {
  return (
    <div className="max-w-4xl mx-auto bg-white shadow rounded-lg p-8 mt-6">
      <h1 className="text-3xl font-bold mb-4 text-gray-800">Tentang Kami</h1>
      <p className="text-gray-700 leading-relaxed mb-4">
        <strong>MyStore</strong> adalah platform e-commerce sederhana yang
        dikembangkan untuk memberikan pengalaman belanja yang mudah dan nyaman.
        Website ini dibangun menggunakan <strong>React.js</strong> di sisi
        frontend dan <strong>Laravel</strong> sebagai backend API.
      </p>

      <p className="text-gray-700 leading-relaxed mb-4">
        Proyek ini dibuat sebagai bagian dari pembelajaran pengembangan web
        fullstack. Dengan mengintegrasikan React dan Laravel, kami dapat
        menampilkan data produk secara dinamis melalui API dan memungkinkan
        pengguna melakukan interaksi seperti melihat detail produk, menambah ke
        keranjang, hingga melakukan proses checkout.
      </p>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
        <h2 className="text-xl font-semibold text-blue-700 mb-2">
          Teknologi yang Digunakan:
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-1">
          <li>Frontend: React.js (Vite + Tailwind CSS)</li>
          <li>Backend: Laravel 12 RESTful API</li>
          <li>State Management: React Context & React Query</li>
          <li>Notifikasi: Toastify</li>
          <li>Database: MySQL</li>
        </ul>
      </div>

      <p className="text-gray-700 leading-relaxed mb-6">
        Kami percaya bahwa teknologi modern dapat mempermudah proses bisnis
        sekaligus memberikan pengalaman pengguna yang lebih baik. Semoga proyek
        ini dapat menjadi referensi dan inspirasi dalam membangun aplikasi web
        fullstack berbasis React dan Laravel.
      </p>

      <div className="text-center mt-8">
        <Link
          to="/"
          className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
        >
          Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";

export default function CheckoutSuccess() {
  return (
    <div className="text-center mt-20">
      <h1 className="text-3xl font-bold text-green-600 mb-4">
        ✅ Checkout Berhasil!
      </h1>
      <p className="text-gray-600 mb-6">
        Terima kasih telah berbelanja di <b>DityaStore</b> 🎉
      </p>
      <Link
        to="/"
        className="bg-purple-600 text-white px-5 py-2 rounded hover:bg-purple-700 transition"
      >
        Kembali ke Beranda
      </Link>
    </div>
  );
}

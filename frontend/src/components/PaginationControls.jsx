import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function PaginationControls({ pagination, page, setPage }) {
  const totalPages = pagination.last_page || 1;

  return (
    <div className="flex flex-col items-center mt-6 space-y-3">
      {/* 🔹 Tombol Navigasi */}
      <div className="flex items-center gap-2">
        {/* Tombol Sebelumnya */}
        <button
          disabled={page === 1}
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          className={`flex items-center gap-1 px-3 py-2 rounded-lg border transition-all ${
            page === 1
              ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
              : "bg-blue-600 text-white hover:bg-blue-700 border-blue-600"
          }`}
        >
          <ChevronLeft className="w-4 h-4" />
          <span className="hidden sm:inline">Sebelumnya</span>
        </button>

        {/* 🔸 Nomor Halaman */}
        <div className="flex gap-1">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => setPage(pageNum)}
              className={`px-3 py-1 rounded-lg border text-sm font-medium transition-all ${
                pageNum === page
                  ? "bg-blue-600 text-white border-blue-600"
                  : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100"
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>

        {/* Tombol Berikutnya */}
        <button
          disabled={page === totalPages}
          onClick={() => setPage((old) => old + 1)}
          className={`flex items-center gap-1 px-3 py-2 rounded-lg border transition-all ${
            page === totalPages
              ? "bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200"
              : "bg-blue-600 text-white hover:bg-blue-700 border-blue-600"
          }`}
        >
          <span className="hidden sm:inline">Berikutnya</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* 🔹 Info halaman */}
      <div className="text-sm text-gray-500">
        Halaman{" "}
        <span className="font-semibold text-gray-700">
          {pagination.current_page || 1}
        </span>{" "}
        dari{" "}
        <span className="font-semibold text-gray-700">{totalPages}</span>
      </div>
    </div>
  );
}

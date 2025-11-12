import React, { useState } from "react";
import { Search } from "lucide-react";

export default function ProductSearch({ keyword, setKeyword, onSearch }) {
  const [tempKeyword, setTempKeyword] = useState(keyword);

  const handleSubmit = (e) => {
    e.preventDefault();
    setKeyword(tempKeyword);
    onSearch();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex items-center gap-2 w-full md:w-auto"
    >
      <div className="relative flex-1">
        <Search className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
        <input
          type="text"
          placeholder="Cari produk..."
          value={tempKeyword}
          onChange={(e) => setTempKeyword(e.target.value)}
          className="border border-gray-300 rounded-md p-2 pl-9 w-full focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <button
        type="submit"
        className="flex items-center gap-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md transition"
      >
        <Search className="w-4 h-4" />
        <span className="hidden sm:inline">Cari</span>
      </button>
    </form>
  );
}

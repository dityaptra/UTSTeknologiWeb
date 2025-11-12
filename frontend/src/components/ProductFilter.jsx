import React from "react";
import { Filter } from "lucide-react";

export default function ProductFilter({ categories, category_id, setCategoryId }) {
  return (
    <div className="relative w-full md:w-56">
      <Filter className="absolute left-3 top-2.5 w-4 h-4 text-gray-500" />
      <select
        value={category_id}
        onChange={(e) => setCategoryId(e.target.value)}
        className="border border-gray-300 rounded-md p-2 pl-9 w-full focus:ring-2 focus:ring-green-500"
      >
        <option value="">Semua Kategori</option>
        {categories.map((cat) => (
          <option key={cat.category_id} value={cat.category_id}>
            {cat.category}
          </option>
        ))}
      </select>
    </div>
  );
}

"use client";

import { useEffect, useState } from "react";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const API = process.env.NEXT_PUBLIC_API_BASE!;
    fetch(`${API}/categories`)
      .then((res) => res.json())
      .then((data) => setCategories(data.data))
      .catch(console.error);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Kategoriler</h1>
      <ul>
        {categories.map((cat: any) => (
          <li key={cat._id} className="border-b py-2">
            {cat.name} — {cat.description}
          </li>
        ))}
      </ul>
    </div>
  );
}

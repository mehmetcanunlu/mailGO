"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/lib/hooks";
import { fetchCategories } from "@/features/categories/categoriesSlice";

export default function CategoriesPage() {
  const dispatch = useAppDispatch();
  const { categories, loading, error } = useAppSelector(
    (state) => state.categories
  );

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  if (loading) {
    return (
      <div className="p-6">
        <p>Yükleniyor...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4 text-red-600">Hata</h1>
        <p className="text-red-500">{error}</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Kategoriler</h1>
      {categories.length === 0 ? (
        <p>Henüz kategori bulunmamaktadır.</p>
      ) : (
        <ul>
          {categories.map((cat) => (
            <li key={cat._id} className="border-b py-2">
              {cat.name} — {cat.description || "Açıklama yok"}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

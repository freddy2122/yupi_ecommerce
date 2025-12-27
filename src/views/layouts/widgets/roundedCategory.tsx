"use client";

import { NextPage } from "next";
import React, { useEffect, useState } from "react";
import { fetchCategory, CategoryList } from "@/services/sliderService";

type CategoryProps = {
  selectedCategory?: string;
  onSelect?: (category: string) => void;
};

const Category: NextPage<CategoryProps> = ({ selectedCategory = "ALL", onSelect }) => {
  const [categoryList, setCategoryList] = useState<CategoryList[]>([]);
  const [error, setError] = useState<string | null>(null);
  useEffect(() => {
      const loadCategories = async () => {
       try {
           const response = await fetchCategory();
           const categories = response.map((cat) => {
             const record = cat as unknown as Record<string, unknown>;
             return {
               ...(record as Record<string, unknown>),
               image: record["Image"],
             } as unknown as CategoryList;
           });
           setCategoryList(categories);
         } catch (err: unknown) {
           setError(err instanceof Error ? err.message : "Failed to load categories");
         }
      };
  
      loadCategories();
    }, []);
  return (
    <div className="w-full px-4 sm:px-6 lg:px-8">
      <div>
        <h2 className="text-xl font-semibold tracking-tight text-neutral-900 sm:text-2xl">Catégories</h2>
        <p className="mt-1 text-sm font-medium text-neutral-600">Choisis une catégorie pour filtrer les produits.</p>
      </div>

      {error ? (
        <div className="mt-4 rounded-xl bg-rose-50 p-4 text-sm font-semibold text-rose-700 ring-1 ring-rose-200">
          {error}
        </div>
      ) : (
        <div className="mt-4 -mx-4 overflow-x-auto px-4 pb-2">
          <div className="flex w-max gap-2">
            <button
              type="button"
              onClick={() => onSelect?.("ALL")}
              className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${
                selectedCategory.toUpperCase() === "ALL"
                  ? "bg-primary text-white ring-primary"
                  : "bg-white text-neutral-800 ring-black/10 hover:bg-black/5"
              }`}
            >
              ALL
            </button>

            {categoryList.map((cat) => {
              const record = cat as unknown as Record<string, unknown>;
              const name = typeof record["name"] === "string" ? record["name"] : "";
              const key = typeof record["_id"] === "string" ? record["_id"] : name;
              const label = String(name).toUpperCase();
              const isActive = selectedCategory.toUpperCase() === label;

              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => onSelect?.(String(name))}
                  className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ring-1 transition ${
                    isActive ? "bg-primary text-white ring-primary" : "bg-white text-neutral-800 ring-black/10 hover:bg-black/5"
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Category;

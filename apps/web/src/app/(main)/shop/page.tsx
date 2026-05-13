"use client";

import Image from "next/image";
import { useSearchParams, useRouter } from "next/navigation";
import { useState } from "react";
import { SkeletonCard } from "@/components/SkeletonCard";
import { useProducts } from "@/hooks/useProduct";
import type { Product } from "@/types/product";

const ITEMS_PER_PAGE = 8;

export default function ShopPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const page = Number(searchParams.get("page") || 1);
  const search = searchParams.get("search") || "";

  const [input, setInput] = useState(search);

  const { data, isLoading, isFetching } = useProducts(page, search);

  const products = data?.data || [];
  const totalPages = data?.meta?.lastPage || 0;

  const updateParams = (newPage: number, newSearch: string) => {
    const params = new URLSearchParams();
    params.set("page", String(newPage));
    if (newSearch) params.set("search", newSearch);
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="mb-8 flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Search product..."
          className="border px-4 py-2 rounded w-full"
        />
        <button onClick={() => updateParams(1, input)} className="px-4 bg-black text-white rounded">
          Search
        </button>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {isLoading
          ? Array.from({ length: ITEMS_PER_PAGE }).map((_, i) => <SkeletonCard key={i} />)
          : products.map((p: Product) => (
              <div key={p.id} className="group">
                <div className="bg-gray-50 p-6 rounded-xl">
                  {p.images[0] && (
                    <Image src={p.images[0]} alt={p.name} width={200} height={200} className="object-contain" />
                  )}
                </div>
                <h3>{p.name}</h3>
                {p.category && <p className="text-gray-500">{p.category}</p>}
                <p>${p.price}</p>
              </div>
            ))}
      </div>

      {isFetching && !isLoading && <p className="text-center mt-4 text-gray-500">Loading...</p>}

      <div className="flex justify-center gap-2 mt-10">
        <button onClick={() => updateParams(page - 1, search)} disabled={page === 1}>
          Prev
        </button>

        {Array.from({ length: totalPages }).map((_, i) => {
          const p = i + 1;
          return (
            <button key={p} onClick={() => updateParams(p, search)} className={page === p ? "font-bold" : ""}>
              {p}
            </button>
          );
        })}

        <button onClick={() => updateParams(page + 1, search)} disabled={page === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
}

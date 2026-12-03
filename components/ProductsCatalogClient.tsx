"use client";

import React, { useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Filter, Loader2, Search, Snowflake, X } from "lucide-react";
import type { ProductCategory, SeafoodProduct } from "@/lib/types";
import { ProductCard } from "./ProductCard";

const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Fin Fish",
  "Cephalopods",
  "Crustaceans",
  "Value-Added",
];

interface ApiResponse {
  total: number;
  categoryCounts: Record<string, number>;
  products: SeafoodProduct[];
}

export function ProductsCatalogClient() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const initialCat = searchParams.get("category") || "All";
  const initialQuery = searchParams.get("search") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(
    CATEGORIES.includes(initialCat as "All" | ProductCategory) ? initialCat : "All"
  );
  const [searchInput, setSearchInput] = useState(initialQuery);
  const [debouncedSearch, setDebouncedSearch] = useState(initialQuery);
  const [freezingFilter, setFreezingFilter] = useState<string>("All");

  const [products, setProducts] = useState<SeafoodProduct[]>([]);
  const [categoryCounts, setCategoryCounts] = useState<Record<string, number>>({});
  const [loading, setLoading] = useState(true);

  // Sync URL query param changes (e.g. clicking dropdown in header)
  useEffect(() => {
    const paramCat = searchParams.get("category") || "All";
    if (CATEGORIES.includes(paramCat as "All" | ProductCategory)) {
      setSelectedCategory(paramCat);
    } else {
      setSelectedCategory("All");
    }
  }, [searchParams]);

  // Debounce live search
  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedSearch(searchInput);
    }, 200);
    return () => clearTimeout(t);
  }, [searchInput]);

  // Fetch from /api/products
  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);

    const params = new URLSearchParams();
    if (selectedCategory !== "All") params.set("category", selectedCategory);
    if (debouncedSearch.trim()) params.set("search", debouncedSearch.trim());

    fetch(`/api/products?${params.toString()}`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data: ApiResponse) => {
        setProducts(data.products || []);
        setCategoryCounts(data.categoryCounts || {});
        setLoading(false);
      })
      .catch((err) => {
        if (err.name !== "AbortError") setLoading(false);
      });

    return () => controller.abort();
  }, [selectedCategory, debouncedSearch]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    const params = new URLSearchParams();
    if (cat !== "All") params.set("category", cat);
    if (searchInput.trim()) params.set("search", searchInput.trim());
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const displayedProducts = useMemo(() => {
    if (freezingFilter === "All") return products;
    return products.filter((p) =>
      p.freezingBadge.toLowerCase().includes(freezingFilter.toLowerCase())
    );
  }, [products, freezingFilter]);

  const totalAll = Object.values(categoryCounts).reduce((a, b) => a + b, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Search & Filter Bar */}
      <div className="mb-8 flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
        {/* Category Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            const count = cat === "All" ? totalAll : categoryCounts[cat] ?? 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  active
                    ? "bg-[#0A2540] text-white shadow-sm"
                    : "bg-slate-100 text-[#334155] hover:bg-slate-200"
                }`}
              >
                <span>{cat}</span>
                {count > 0 && (
                  <span
                    className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                      active ? "bg-[#0077B6] text-white" : "bg-white text-slate-600"
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Search species, scientific name, IQF..."
            className="w-full rounded-xl border border-slate-300 bg-[#F8FAFC] py-2.5 pl-10 pr-9 text-sm text-[#0A2540] focus:border-[#0077B6] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
          />
          {searchInput && (
            <button
              type="button"
              onClick={() => setSearchInput("")}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Sidebar + Product Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <h2 className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#0A2540] mb-4">
              <Filter className="h-4 w-4 text-[#0077B6]" />
              <span>Freezing Method</span>
            </h2>
            <div className="space-y-2">
              {["All", "IQF", "Block Frozen", "IWP"].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setFreezingFilter(mode)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    freezingFilter === mode
                      ? "bg-[#0077B6]/10 text-[#0077B6] ring-1 ring-[#0077B6]/30"
                      : "text-[#334155] hover:bg-slate-50"
                  }`}
                >
                  <span className="inline-flex items-center gap-2">
                    <Snowflake className="h-3.5 w-3.5" />
                    {mode === "All" ? "All Freezing Types" : mode}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-[#0A2540] p-5 text-white shadow-sm space-y-3">
            <h3 className="text-sm font-bold">Need Custom Packing or Glaze?</h3>
            <p className="text-xs leading-relaxed text-slate-300">
              All products are available with 0%–20% protective glazing, IWP
              wrapping, or buyer private-label master cartons for 20ft/40ft FCL.
            </p>
            <a
              href="/contact#inquiry-form"
              className="inline-flex w-full items-center justify-center rounded-lg bg-[#E07A5F] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#cf694e] transition-colors"
            >
              Request Custom Quote
            </a>
          </div>
        </aside>

        <div className="lg:col-span-9">
          <div className="mb-4 flex items-center justify-between text-xs text-slate-600">
            <span>
              Showing <strong className="text-[#0A2540]">{displayedProducts.length}</strong>{" "}
              export {displayedProducts.length === 1 ? "specification" : "specifications"}
              {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
            </span>
            {loading && (
              <span className="inline-flex items-center gap-1.5 text-[#0077B6] font-medium">
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Updating catalog...
              </span>
            )}
          </div>

          {!loading && displayedProducts.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
              <p className="text-base font-bold text-[#0A2540]">
                No seafood products match your current filter.
              </p>
              <p className="mt-1 text-sm text-slate-500">
                Try clearing the search term or switching back to all categories.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchInput("");
                  setFreezingFilter("All");
                  handleCategoryChange("All");
                }}
                className="mt-4 inline-flex items-center rounded-lg bg-[#0077B6] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A2540] transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {displayedProducts.map((product) => (
                <ProductCard key={product.slug} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

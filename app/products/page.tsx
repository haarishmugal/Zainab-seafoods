import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ProductsCatalogClient } from "@/components/ProductsCatalogClient";

export const metadata: Metadata = {
  title: "Frozen Seafood Export Catalog",
  description:
    "Browse Zainab Seafoods export catalog: Ribbon Fish, Squid, Cuttlefish, Indian Mackerel, Silver Pomfret, Croaker, Blanched PUD Shrimps IQF, and Grouper Fillets.",
};

export default function ProductsPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Page Header */}
      <section className="bg-[#0A2540] text-white py-12 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
            Veraval Marine Export Catalog • FAO Area 51
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Export Product Specifications
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            Wild-caught Fin Fish, Cephalopods, Crustaceans, and Value-Added
            seafood processed under EU, HACCP, and MPEDA compliance for
            international container shipments.
          </p>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="mx-auto max-w-7xl px-4 py-16 text-center text-sm text-slate-500">
            Loading Zainab Seafoods export catalog...
          </div>
        }
      >
        <ProductsCatalogClient />
      </Suspense>
    </div>
  );
}

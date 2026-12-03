import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Snowflake, Anchor } from "lucide-react";
import type { SeafoodProduct } from "@/lib/types";

export function ProductCard({ product }: { product: SeafoodProduct }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:border-[#0077B6]/40">
      <Link
        href={`/products/${product.slug}`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/60 via-transparent to-transparent opacity-60" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="inline-flex items-center rounded-md bg-[#0A2540]/90 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
            {product.category}
          </span>
        </div>

        <div className="absolute right-3 bottom-3">
          <span className="inline-flex items-center gap-1 rounded-md bg-[#0077B6]/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-sm">
            <Snowflake className="h-3 w-3" />
            {product.freezingBadge}
          </span>
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2">
          <Link href={`/products/${product.slug}`}>
            <h3 className="text-base font-bold text-[#0A2540] group-hover:text-[#0077B6] transition-colors line-clamp-1">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs italic text-slate-500 mt-0.5">
            {product.scientificName}
          </p>
        </div>

        <p className="text-xs leading-relaxed text-[#334155] line-clamp-2 mb-4 flex-1">
          {product.shortDescription}
        </p>

        <div className="mb-4 flex items-center gap-2 text-[11px] text-slate-500 border-t border-slate-100 pt-3">
          <Anchor className="h-3.5 w-3.5 text-[#0077B6] shrink-0" />
          <span className="truncate">
            {product.specs.packing}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href={`/products/${product.slug}`}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-[#0A2540] px-3.5 py-2.5 text-xs font-semibold text-white hover:bg-[#0077B6] transition-colors"
          >
            <span>View Specs</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            href={`/contact?product=${encodeURIComponent(product.name)}#inquiry-form`}
            className="inline-flex items-center justify-center rounded-lg border border-[#E07A5F] px-3 py-2.5 text-xs font-semibold text-[#E07A5F] hover:bg-[#E07A5F] hover:text-white transition-colors"
          >
            Quote
          </Link>
        </div>
      </div>
    </div>
  );
}

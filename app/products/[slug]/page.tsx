import React from "react";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  Anchor,
  ArrowLeft,
  CheckCircle2,
  Globe2,
  Package,
  ShieldCheck,
  Snowflake,
  ThermometerSnowflake,
} from "lucide-react";
import { getAllProducts, getProductBySlug } from "@/lib/products";
import { ProductInquiryModal } from "@/components/ProductInquiryModal";
import { ProductCard } from "@/components/ProductCard";

export async function generateStaticParams() {
  return getAllProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(context: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await context.params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: `${product.name} (${product.scientificName})`,
    description: product.shortDescription,
  };
}

export default async function ProductDetailPage(context: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await context.params;
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const related = getAllProducts()
    .filter((p) => p.category === product.category && p.slug !== product.slug)
    .slice(0, 3);

  const specRows: Array<{ label: string; value: string }> = [
    { label: "Product Name", value: product.name },
    { label: "Scientific Name", value: product.scientificName },
    { label: "Category", value: product.category },
    { label: "Origin", value: product.specs.origin },
    { label: "FAO Fishing Area", value: product.specs.faoArea },
    { label: "Processing Type", value: product.specs.processingType },
    { label: "Freezing Method", value: product.specs.freezingType },
    { label: "Available Forms", value: product.specs.availableForms.join(", ") },
    { label: "Size / Weight Grades", value: product.specs.sizeGrades },
    { label: "Glazing", value: product.specs.glazing },
    { label: "Packing Sizes", value: product.specs.packing },
    { label: "Storage Temperature", value: product.specs.storageTemp },
    { label: "Shelf Life", value: product.specs.shelfLife },
    { label: "Grade", value: product.specs.grade },
    { label: "Minimum Order Quantity", value: product.specs.moq },
    { label: "Supply Capacity", value: product.specs.supplyAbility },
    { label: "Lead Time", value: product.specs.deliveryTime },
    { label: "Export Markets", value: product.specs.exportMarkets },
  ];

  return (
    <div className="bg-[#F8FAFC] min-h-screen pb-16">
      {/* Breadcrumb Banner */}
      <div className="bg-[#0A2540] text-slate-300 py-4 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Link href="/" className="hover:text-white">
              Home
            </Link>
            <span>/</span>
            <Link href="/products" className="hover:text-white">
              Products
            </Link>
            <span>/</span>
            <Link
              href={`/products?category=${encodeURIComponent(product.category)}`}
              className="hover:text-white"
            >
              {product.category}
            </Link>
            <span>/</span>
            <span className="text-white font-semibold">{product.name}</span>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 text-sky-300 hover:text-white font-semibold"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Catalog</span>
          </Link>
        </div>
      </div>

      {/* Main Product Detail */}
      <div className="mx-auto max-w-7xl px-4 pt-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          {/* Image Column */}
          <div className="lg:col-span-5 space-y-4">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <Image
                src={product.image}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover"
              />
              <div className="absolute left-3 top-3 flex gap-2">
                <span className="rounded-md bg-[#0A2540]/90 px-3 py-1 text-xs font-semibold text-white">
                  {product.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#0077B6]/95 px-3 py-1 text-xs font-semibold text-white">
                  <Snowflake className="h-3.5 w-3.5" />
                  {product.freezingBadge}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="rounded-xl bg-[#F8FAFC] p-3 border border-slate-200">
                <ThermometerSnowflake className="h-4 w-4 text-[#0077B6] mx-auto mb-1" />
                <div className="text-xs font-bold text-[#0A2540]">-18°C</div>
                <div className="text-[11px] text-slate-500">Storage Temp</div>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3 border border-slate-200">
                <Anchor className="h-4 w-4 text-[#0077B6] mx-auto mb-1" />
                <div className="text-xs font-bold text-[#0A2540]">FAO 51</div>
                <div className="text-[11px] text-slate-500">Veraval Catch</div>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] p-3 border border-slate-200">
                <ShieldCheck className="h-4 w-4 text-[#0077B6] mx-auto mb-1" />
                <div className="text-xs font-bold text-[#0A2540]">EU / HACCP</div>
                <div className="text-[11px] text-slate-500">Certified Plant</div>
              </div>
            </div>
          </div>

          {/* Info & CTAs Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#0077B6]">
                  {product.groupName}
                </span>
                <h1 className="mt-1 text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                  {product.name}
                </h1>
                <p className="mt-1 text-base italic text-slate-500">
                  {product.scientificName}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                {product.description}
              </p>

              {/* Available Forms Chips */}
              <div>
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Available Export Forms
                </h2>
                <div className="flex flex-wrap gap-2">
                  {product.specs.availableForms.map((form) => (
                    <span
                      key={form}
                      className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-[#0077B6] ring-1 ring-sky-200"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {form}
                    </span>
                  ))}
                </div>
              </div>

              {/* Quick Highlight Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 rounded-xl bg-[#F8FAFC] p-4 border border-slate-200 text-xs">
                <div className="flex items-start gap-2.5">
                  <Package className="h-4 w-4 text-[#0077B6] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0A2540]">Standard Packing</div>
                    <div className="text-slate-600">{product.specs.packing}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Globe2 className="h-4 w-4 text-[#0077B6] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0A2540]">Export Markets</div>
                    <div className="text-slate-600">{product.specs.exportMarkets}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2 border-t border-slate-100">
              <ProductInquiryModal productName={product.name} />
              <Link
                href={`/contact?product=${encodeURIComponent(product.name)}#inquiry-form`}
                className="inline-flex items-center justify-center rounded-lg border border-[#0A2540] px-5 py-3.5 text-sm font-semibold text-[#0A2540] hover:bg-[#0A2540] hover:text-white transition-colors"
              >
                Full Container RFQ Form
              </Link>
            </div>
          </div>
        </div>

        {/* Technical Specification Table */}
        <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="mb-6">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0077B6]">
              B2B Export Datasheet
            </span>
            <h2 className="mt-1 text-xl sm:text-2xl font-extrabold text-[#0A2540]">
              Technical &amp; Trade Specifications
            </h2>
          </div>

          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-slate-200">
                {specRows.map((row, idx) => (
                  <tr
                    key={row.label}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                  >
                    <th className="w-2/5 sm:w-1/3 px-4 py-3.5 font-semibold text-[#0A2540]">
                      {row.label}
                    </th>
                    <td
                      className={`px-4 py-3.5 text-[#334155] ${
                        row.label === "Scientific Name" ? "italic" : ""
                      }`}
                    >
                      {row.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-14">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-extrabold text-[#0A2540]">
                Related {product.category} Exports
              </h2>
              <Link
                href={`/products?category=${encodeURIComponent(product.category)}`}
                className="text-sm font-semibold text-[#0077B6] hover:underline"
              >
                View all {product.category} &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <ProductCard key={item.slug} product={item} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

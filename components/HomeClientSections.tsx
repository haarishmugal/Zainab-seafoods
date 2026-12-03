"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Anchor,
  ArrowRight,
  Award,
  CheckCircle2,
  Container,
  Fish,
  Globe2,
  Microscope,
  ShieldCheck,
  Ship,
  Snowflake,
  ThermometerSnowflake,
} from "lucide-react";
import type { ProductCategory, SeafoodProduct } from "@/lib/types";
import { AnimatedCounter, Reveal } from "./MotionPrimitives";
import { ProductCard } from "./ProductCard";

interface ApiResponse {
  total: number;
  categories: ProductCategory[];
  categoryCounts: Record<string, number>;
  products: SeafoodProduct[];
}

const CATEGORY_META: Array<{
  name: ProductCategory;
  subtitle: string;
  species: string;
  fallbackImage: string;
}> = [
  {
    name: "Fin Fish",
    subtitle: "Whole Round, Gutted, IWP & Plate Frozen",
    species: "Ribbon Fish, Silver Pomfret, Indian Mackerel, Croaker, Seer Fish",
    fallbackImage: "/images/products/frozen-ribbon-fish-iwp.jpg",
  },
  {
    name: "Cephalopods",
    subtitle: "Whole Cleaned, Whole Round & Tubes",
    species: "Indian Squid (Loligo), Pharaoh Cuttlefish, Whole Cleaned",
    fallbackImage: "/images/products/squid-big-size.jpg",
  },
  {
    name: "Crustaceans",
    subtitle: "Blanched IQF & Block Frozen Shrimps",
    species: "PUD Shrimps 20/40, 40/60, 60/80 IQF",
    fallbackImage: "/images/products/m-20-40-blanched-pud-shrimps-iqf.jpg",
  },
  {
    name: "Value-Added",
    subtitle: "Ready-to-Cook Retail & HoReCa Cuts",
    species: "Squid Rings Blanched, Squid Row Cut, Cuttlefish Skewers, Grouper Fillets",
    fallbackImage: "/images/products/grouper-fillet-fish.jpg",
  },
];

const CERTIFICATIONS = [
  {
    code: "HACCP",
    title: "Hazard Analysis Critical Control Point",
    desc: "Continuous CCP temperature & hygiene monitoring from harbor landing to container sealing.",
  },
  {
    code: "EU APPROVED",
    title: "European Union Export Certified",
    desc: "Compliant with strict EU veterinary, heavy-metal, and cold-chain traceability mandates.",
  },
  {
    code: "BRC FOOD",
    title: "Global Standard for Food Safety",
    desc: "Audited packaging integrity, allergen segregation, and batch recall readiness.",
  },
  {
    code: "ISO 22000",
    title: "Food Safety Management System",
    desc: "Standardized sanitation SOPs across pre-processing, glazing, and blast freezing halls.",
  },
  {
    code: "MPEDA",
    title: "Marine Products Export Development Authority",
    desc: "Registered Indian marine exporter under Ministry of Commerce & Industry, Govt. of India.",
  },
  {
    code: "FSSAI",
    title: "Food Safety & Standards Authority of India",
    desc: "Licensed seafood processing establishment in GIDC Fisheries Zone, Veraval.",
  },
];

const COLD_CHAIN_STEPS = [
  {
    step: "01",
    title: "Fresh Landing at Veraval Harbor",
    desc: "Direct vessel procurement from FAO Area 51 (Arabian Sea). Catch is immediately iced in insulated food-grade crates within minutes of landing.",
    icon: Anchor,
  },
  {
    step: "02",
    title: "Hygienic Grading & Processing",
    desc: "Precision size sorting, washing in chilled chlorinated potable water, cleaning, filleting, and organoleptic inspection under EU-compliant PPE norms.",
    icon: Microscope,
  },
  {
    step: "03",
    title: "IQF & Plate Freezing",
    desc: "Rapid core freezing to -18°C / -40°C via continuous IQF tunnels, horizontal contact plate freezers, and blast freezers to lock natural texture.",
    icon: Snowflake,
  },
  {
    step: "04",
    title: "Cold Storage & Reefer Dispatch",
    desc: "Stored in -20°C automated palletized cold rooms and stuffed directly into pre-cooled 20ft/40ft reefer containers for Pipavav & Mundra port dispatch.",
    icon: Container,
  },
];

export function HomeClientSections() {
  const [catalog, setCatalog] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    fetch("/api/products")
      .then((res) => res.json())
      .then((data: ApiResponse) => {
        if (active) {
          setCatalog(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const featuredProducts =
    catalog?.products.filter((p) => p.featured).slice(0, 6) ??
    catalog?.products.slice(0, 6) ??
    [];

  return (
    <>
      {/* Company Overview & Key Metrics */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-6 space-y-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#0077B6]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0077B6]">
                <Ship className="h-3.5 w-3.5" />
                About Zainab Seafoods • Veraval, Gujarat
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0A2540] sm:text-4xl">
                Trusted Indian Marine Processor &amp; Global Cold-Chain Exporter
              </h2>
              <p className="text-base leading-relaxed text-[#334155]">
                Strategically located at Gujarat&apos;s largest fishing hub in{" "}
                <strong>Veraval (FAO Area 51)</strong>, Zainab Seafoods sources
                wild-caught marine fish, cephalopods, and coastal crustaceans
                directly from day-boat and deep-sea trawler landings.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                Engineered around EU and HACCP food-safety protocols, our
                facility combines rapid flake-ice chilling, calibrated IQF &amp;
                contact plate freezing, and uninterrupted -20°C cold storage to
                deliver consistent export-grade quality to importers across
                Europe, East Asia, the Middle East, and Africa.
              </p>

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                {[
                  "Direct Veraval Harbor Catch Sourcing",
                  "Custom Glazing & Buyer Private Label",
                  "Strict Microbiological & Heavy-Metal Testing",
                  "Pipavav & Mundra Port FCL Dispatch",
                ].map((point) => (
                  <div
                    key={point}
                    className="flex items-center gap-2 text-sm font-medium text-[#0A2540]"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0077B6]" />
                    <span>{point}</span>
                  </div>
                ))}
              </div>

              <div className="pt-3">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#0077B6] hover:text-[#0A2540] transition-colors"
                >
                  <span>Read Corporate Profile &amp; Export Facts</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <div className="grid grid-cols-2 gap-4 sm:gap-5">
                <div className="rounded-2xl bg-[#0A2540] p-6 text-white shadow-lg">
                  <Globe2 className="h-7 w-7 text-[#38BDF8] mb-3" />
                  <div className="text-3xl sm:text-4xl font-extrabold">
                    <AnimatedCounter target={25} suffix="+" />
                  </div>
                  <p className="mt-1 text-sm font-semibold text-sky-100">
                    Countries Exported
                  </p>
                  <p className="mt-1 text-xs text-slate-300">
                    EU, China, UAE, Japan, South Korea &amp; ASEAN
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F8FAFC] p-6 border border-slate-200 shadow-sm">
                  <ShieldCheck className="h-7 w-7 text-[#0077B6] mb-3" />
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#0A2540]">
                    <AnimatedCounter target={100} suffix="%" />
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#0A2540]">
                    Traceable Catch
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    Vessel-to-carton lot coding for FAO Area 51 landings
                  </p>
                </div>

                <div className="rounded-2xl bg-[#F8FAFC] p-6 border border-slate-200 shadow-sm">
                  <ThermometerSnowflake className="h-7 w-7 text-[#E07A5F] mb-3" />
                  <div className="text-3xl sm:text-4xl font-extrabold text-[#0A2540]">
                    <AnimatedCounter target={45} suffix=" MT" />
                  </div>
                  <p className="mt-1 text-sm font-semibold text-[#0A2540]">
                    Daily Freezing Capacity
                  </p>
                  <p className="mt-1 text-xs text-slate-600">
                    IQF tunnels, plate freezers &amp; blast rooms
                  </p>
                </div>

                <div className="rounded-2xl bg-[#0077B6] p-6 text-white shadow-lg">
                  <Award className="h-7 w-7 text-amber-300 mb-3" />
                  <div className="text-3xl sm:text-4xl font-extrabold">
                    EU &amp; FDA
                  </div>
                  <p className="mt-1 text-sm font-semibold text-white">
                    Approved Standards
                  </p>
                  <p className="mt-1 text-xs text-sky-100">
                    HACCP, BRC, ISO 22000 &amp; MPEDA registered
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Product Categories Grid (Live from /api/products) */}
      <section className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0077B6]">
                Export Portfolio
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0A2540]">
                Frozen Seafood Categories
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#334155]">
                Explore our live export catalog sourced directly from Veraval
                waters — available in IQF, IWP, and Block Frozen formats.
              </p>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-lg bg-[#0A2540] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0077B6] transition-colors self-start md:self-auto"
            >
              <span>Browse Full Catalog ({catalog?.total ?? "..."})</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CATEGORY_META.map((cat, index) => {
              const count = catalog?.categoryCounts?.[cat.name] ?? 0;
              const representative = catalog?.products.find(
                (p) => p.category === cat.name && p.image
              );
              const imgSrc = representative?.image || cat.fallbackImage;

              return (
                <Reveal key={cat.name} delay={index * 0.06}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:border-[#0077B6]/50"
                  >
                    <div className="relative h-48 w-full overflow-hidden bg-slate-100">
                      <Image
                        src={imgSrc}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-[#0A2540]/20 to-transparent" />
                      <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between">
                        <span className="text-lg font-extrabold text-white">
                          {cat.name}
                        </span>
                        <span className="rounded-full bg-[#E07A5F] px-2.5 py-0.5 text-xs font-bold text-white">
                          {loading ? "..." : `${count} SKUs`}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wide text-[#0077B6]">
                          {cat.subtitle}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                          {cat.species}
                        </p>
                      </div>
                      <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0A2540] group-hover:text-[#0077B6]">
                        <span>Explore Category</span>
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>

          {/* Featured Products Row */}
          {featuredProducts.length > 0 && (
            <div className="mt-14">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-[#0A2540] flex items-center gap-2">
                  <Fish className="h-5 w-5 text-[#0077B6]" />
                  <span>Top Export Specifications</span>
                </h3>
                <Link
                  href="/products"
                  className="text-sm font-semibold text-[#0077B6] hover:underline"
                >
                  View all species &rarr;
                </Link>
              </div>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {featuredProducts.map((product) => (
                  <ProductCard key={product.slug} product={product} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Quality & Certifications Strip */}
      <section className="py-14 bg-[#0A2540] text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
              International Food Safety Compliance
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold">
              Certified Quality &amp; Regulatory Accreditations
            </h2>
            <p className="mt-2 text-sm text-slate-300">
              Every consignment ships with complete health certificates, catch
              certificates, and batch lab reports.
            </p>
          </Reveal>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {CERTIFICATIONS.map((cert, i) => (
              <Reveal
                key={cert.code}
                delay={i * 0.04}
                className="rounded-xl bg-white/5 p-4 text-center ring-1 ring-white/15 hover:bg-white/10 transition-colors"
              >
                <div className="mx-auto mb-2.5 flex h-10 w-10 items-center justify-center rounded-full bg-[#0077B6]/30 text-[#38BDF8]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="text-sm font-extrabold tracking-wide text-white">
                  {cert.code}
                </div>
                <p className="mt-1 text-[11px] leading-snug text-slate-300">
                  {cert.title}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Processing & Cold Chain Highlights */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0077B6]">
              From Ocean to Reefer
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0A2540]">
              Unbroken 4-Stage Cold Chain Workflow
            </h2>
            <p className="mt-2 text-sm text-[#334155]">
              Rapid temperature pull-down preserves natural ocean freshness,
              firm flesh texture, and export shelf life up to 24 months.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
            {COLD_CHAIN_STEPS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal
                  key={item.step}
                  delay={idx * 0.07}
                  className="relative rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A2540] text-white">
                      <Icon className="h-5 w-5 text-[#38BDF8]" />
                    </div>
                    <span className="text-2xl font-black text-slate-200">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                    {item.desc}
                  </p>
                </Reveal>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Reveal className="group relative h-64 sm:h-72 overflow-hidden rounded-2xl border border-slate-200 shadow-sm">
              <Image
                src="/images/processing-plant.jpg"
                alt="Hygienic EU-standard seafood grading and processing hall in Veraval"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-[#0A2540]/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="rounded bg-[#0077B6] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                  Processing Hall
                </span>
                <h4 className="mt-2 text-lg font-bold">
                  Temperature-Controlled Grading &amp; IQF Lines
                </h4>
                <p className="text-xs text-slate-200 mt-1">
                  Stainless-steel food contact surfaces, flake-ice chilling, and
                  metal detection at dispatch.
                </p>
              </div>
            </Reveal>

            <Reveal
              delay={0.1}
              className="group relative h-64 sm:h-72 overflow-hidden rounded-2xl border border-slate-200 shadow-sm"
            >
              <Image
                src="/images/cold-chain-reefer.jpg"
                alt="Reefer container loading dock for Veraval seafood exports"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/90 via-[#0A2540]/30 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 text-white">
                <span className="rounded bg-[#E07A5F] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider">
                  Reefer Logistics
                </span>
                <h4 className="mt-2 text-lg font-bold">
                  1,200 MT Cold Storage &amp; Container Plug-In Bays
                </h4>
                <p className="text-xs text-slate-200 mt-1">
                  Direct 20ft &amp; 40ft FCL loading with digital data-loggers
                  via Pipavav &amp; Mundra ports.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Global Export Footprint & Inquiry CTA Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#0A2540] via-[#0d3559] to-[#0077B6] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl space-y-3">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-sky-200">
                <Globe2 className="h-3.5 w-3.5" />
                Global Export Footprint: EU • China • Middle East • Japan • Korea • Africa
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                Sourcing Container Loads of Indian Frozen Seafood?
              </h2>
              <p className="text-sm sm:text-base text-slate-200">
                Partner directly with our Veraval processing plant for competitive
                FOB/CIF quotes, custom glazing, private-label packaging, and
                reliable year-round shipments.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/contact#inquiry-form"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E07A5F] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#cf694e] transition-colors"
              >
                <span>Request Export Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3.5 text-sm font-bold text-white ring-1 ring-white/25 hover:bg-white/20 transition-colors"
              >
                <span>Download / View Specs</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

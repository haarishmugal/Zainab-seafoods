import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Anchor, FileSpreadsheet } from "lucide-react";
import { HomeClientSections } from "@/components/HomeClientSections";

export default function HomePage() {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#0A2540] text-white">
        <div className="absolute inset-0">
          <Image
            src="/images/hero-harbor.jpg"
            alt="Veraval fishing fleet and deep-water seafood export harbor"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0A2540] via-[#0A2540]/85 to-[#0A2540]/45" />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-32">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wider text-sky-200 ring-1 ring-white/20 backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-[#E07A5F]" />
              <span>EU APPROVED • HACCP • BRC • MPEDA REGISTERED • FAO AREA 51</span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.1]">
              Premium Frozen Seafood Exported Worldwide from{" "}
              <span className="text-[#38BDF8]">Veraval, India</span>
            </h1>

            <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
              Zainab Seafoods processes and exports wild-caught Ribbon Fish,
              Indian Mackerel, Silver Pomfret, Squid, Cuttlefish, and Blanched
              IQF Shrimps under strict EU &amp; HACCP cold-chain standards.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0077B6] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#0284c7] transition-colors"
              >
                <Anchor className="h-4 w-4" />
                <span>Explore Products</span>
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                href="/contact#inquiry-form"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E07A5F] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:bg-[#cf694e] transition-colors"
              >
                <FileSpreadsheet className="h-4 w-4" />
                <span>Request Export Quote</span>
              </Link>
            </div>

            <div className="grid grid-cols-3 gap-4 border-t border-white/15 pt-6 max-w-xl text-xs sm:text-sm">
              <div>
                <div className="font-bold text-white">-18°C / -40°C</div>
                <div className="text-slate-300">IQF &amp; Plate Freezing</div>
              </div>
              <div>
                <div className="font-bold text-white">20ft / 40ft FCL</div>
                <div className="text-slate-300">Reefer Container Export</div>
              </div>
              <div>
                <div className="font-bold text-white">Pipavav &amp; Mundra</div>
                <div className="text-slate-300">Fast Port Connectivity</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <HomeClientSections />
    </div>
  );
}

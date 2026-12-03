import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  Anchor,
  ArrowRight,
  Award,
  CheckCircle2,
  Globe2,
  Ship,
  Users,
} from "lucide-react";

export const metadata: Metadata = {
  title: "About Zainab Seafoods",
  description:
    "Learn about Zainab Seafoods — an EU & HACCP approved Indian frozen seafood processor and international exporter in Veraval, Gujarat.",
};

const KEY_FACTS = [
  { label: "Business Type", value: "Manufacturer, Processor & Marine Exporter" },
  { label: "Headquarters & Plant", value: "GIDC Fisheries Zone, Veraval - 362269, Gujarat, India" },
  { label: "Fishing Origin", value: "FAO Area 51 (Arabian Sea / Western Indian Ocean)" },
  { label: "Daily Freezing Capacity", value: "45 MT / Day (IQF, Plate & Blast Freezing)" },
  { label: "Cold Storage Capacity", value: "1,200 MT Automated -20°C Holding Facility" },
  { label: "Primary Export Ports", value: "Pipavav Port, Mundra Port & Nhava Sheva (JNPT)" },
  {
    label: "Key Export Markets",
    value: "European Union, China, Japan, South Korea, Malaysia, Thailand, UAE, Kuwait, Africa",
  },
  {
    label: "Core Product Portfolio",
    value:
      "Ribbon Fish, Silver Pomfret, Indian Mackerel, Tiger Tooth & Yellow Croaker, Squid, Cuttlefish, Blanched PUD Shrimps, Grouper Fillets",
  },
];

export default function AboutPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header Banner */}
      <section className="bg-[#0A2540] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
            Corporate Profile • Veraval, Gujarat
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
            From Veraval Harbor to Global Tables
          </h1>
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
            Positioned in the heart of Gujarat&apos;s coastal seafood belt, Zainab
            Seafoods connects the rich marine biodiversity of FAO Area 51 with
            international wholesale importers, processors, and retail foodservice
            buyers worldwide.
          </p>
        </div>
      </section>

      {/* Split Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                Built on Direct Catch Sourcing &amp; Uncompromising Hygiene
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                Veraval is one of India&apos;s highest-volume marine landing
                centers, renowned for ribbon fish, squid, cuttlefish, pomfret,
                croakers, mackerel, and coastal shrimp. Being minutes away from
                the landing jetty allows Zainab Seafoods to procure raw material
                within hours of vessel arrival.
              </p>
              <p className="text-sm leading-relaxed text-slate-600">
                Our processing lines eliminate middlemen delays, ensuring rapid
                chilling in food-grade flake ice, accurate size grading,
                controlled glazing, and blast/IQF freezing. Every consignment is
                backed by MPEDA export documentation, Catch Certificates, and
                in-house microbiological clearance.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                {[
                  "100% Wild-Caught & Traceable Lots",
                  "Dedicated Pre-Processing & Packing Zones",
                  "Flexible FOB, CIF & CFR Container Terms",
                  "Private Label & Custom Glaze Calibration",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 text-sm font-medium text-[#0A2540]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#0077B6] shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative h-80 sm:h-96 overflow-hidden rounded-2xl border border-slate-200 shadow-lg">
                <Image
                  src="/images/hero-harbor.jpg"
                  alt="Zainab Seafoods Veraval Harbor Fleet"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                    Veraval Fishery Ecosystem
                  </div>
                  <div className="mt-1 text-lg font-bold">
                    Minutes from the Arabian Sea Landing Jetty
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Key Facts Table (Modeled after Sun Exports' Key Facts) */}
      <section className="py-16 bg-[#F8FAFC]">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0077B6]">
              Company Snapshot
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
              Corporate &amp; Export Key Facts
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <tbody className="divide-y divide-slate-200">
                {KEY_FACTS.map((fact, idx) => (
                  <tr
                    key={fact.label}
                    className={idx % 2 === 0 ? "bg-white" : "bg-[#F8FAFC]"}
                  >
                    <th className="w-2/5 sm:w-1/3 px-5 py-4 font-bold text-[#0A2540]">
                      {fact.label}
                    </th>
                    <td className="px-5 py-4 text-[#334155]">{fact.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Pillars */}
      <section className="py-16 bg-white border-t border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <Anchor className="h-7 w-7 text-[#0077B6] mb-3" />
              <h3 className="text-lg font-bold text-[#0A2540]">
                Sustainable Fisheries
              </h3>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                Strict adherence to seasonal monsoon fishing bans along Gujarat
                waters and juvenile mesh-size guidelines to protect marine stock.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <Users className="h-7 w-7 text-[#0077B6] mb-3" />
              <h3 className="text-lg font-bold text-[#0A2540]">
                Trained Quality Technologists
              </h3>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                Dedicated food technologists and microbiology QC teams verify
                core temperatures, net weights, and organoleptic freshness on
                every batch.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6">
              <Globe2 className="h-7 w-7 text-[#0077B6] mb-3" />
              <h3 className="text-lg font-bold text-[#0A2540]">
                Reliable Reefer Schedules
              </h3>
              <p className="mt-2 text-sm text-[#334155] leading-relaxed">
                Seamless container stuffing and customs clearance for weekly
                sailings out of Pipavav and Mundra ports to global destinations.
              </p>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0A2540] px-6 py-3.5 text-sm font-bold text-white hover:bg-[#0077B6] transition-colors"
            >
              <Ship className="h-4 w-4" />
              <span>View Export Products</span>
            </Link>
            <Link
              href="/quality"
              className="inline-flex items-center gap-2 rounded-xl border border-[#0A2540] px-6 py-3.5 text-sm font-bold text-[#0A2540] hover:bg-[#0A2540] hover:text-white transition-colors"
            >
              <Award className="h-4 w-4" />
              <span>Explore Quality &amp; Infrastructure</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

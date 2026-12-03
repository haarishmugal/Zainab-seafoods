import React from "react";
import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import {
  CheckCircle2,
  Container,
  FlaskConical,
  ShieldCheck,
  Snowflake,
  ThermometerSnowflake,
  Warehouse,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Processing, Quality & Infrastructure",
  description:
    "EU, HACCP, BRC, ISO 22000 & MPEDA quality standards, in-house microbiology testing, IQF tunnels, plate freezers, and -20°C cold storage in Veraval.",
};

const INFRASTRUCTURE_SPECS = [
  {
    title: "IQF Spiral & Tunnel Freezers",
    metric: "15 MT / Day",
    desc: "Continuous -40°C individual quick freezing for blanched PUD shrimps, squid rings, skewers, and grouper fillets with minimal drip loss.",
    icon: Snowflake,
  },
  {
    title: "Horizontal Contact Plate Freezers",
    metric: "20 MT / Day",
    desc: "High-density block freezing for 2 kg, 5 kg, and 10 kg export blocks of squid, cuttlefish, ribbon fish, and Indian mackerel.",
    icon: ThermometerSnowflake,
  },
  {
    title: "High-Velocity Blast Freezers",
    metric: "10 MT / Day",
    desc: "Rapid core pull-down for IWP whole-round ribbon fish, silver pomfret, seer fish, reef cod, and large yellow croaker.",
    icon: Container,
  },
  {
    title: "Automated Cold Storage",
    metric: "1,200 MT",
    desc: "Palletized cold storage chambers continuously logged at -20°C (±1°C) with backup diesel generators and digital alarms.",
    icon: Warehouse,
  },
];

const LAB_TESTS = [
  "Total Plate Count (TPC), E. coli, Salmonella & Vibrio cholerae screening",
  "Histamine & Total Volatile Base Nitrogen (TVBN) freshness analysis",
  "Antibiotic residue (Chloramphenicol / Nitrofurans) & heavy metal compliance",
  "Calibrated net-weight & glaze percentage verification per carton lot",
  "Inline metal detection (Fe, Non-Fe, Stainless Steel) prior to master carton sealing",
  "Potable RO + UV chilled water & flake ice plant with daily chlorine logging",
];

export default function QualityPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-14 sm:py-20 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
            EU &amp; HACCP Food Safety Systems
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Processing, Quality &amp; Cold-Chain Infrastructure
          </h1>
          <p className="mt-4 max-w-3xl text-sm sm:text-base leading-relaxed text-slate-300">
            Every consignment processed at Zainab Seafoods undergoes multi-stage
            hazard monitoring, laboratory verification, and uninterrupted
            sub-zero cold storage prior to reefer container stuffing.
          </p>
        </div>
      </section>

      {/* Quality & Lab Control */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-[#0077B6]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0077B6]">
                <FlaskConical className="h-3.5 w-3.5" />
                <span>In-House Quality &amp; Microbiology Lab</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0A2540]">
                Rigorous HACCP &amp; EU Compliance Protocols
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#334155]">
                Our quality assurance team enforces strict Critical Control
                Points (CCPs) from raw-material receiving at the Veraval dock
                through glazing, metal detection, and master carton coding.
              </p>

              <ul className="space-y-3 pt-2">
                {LAB_TESTS.map((test) => (
                  <li key={test} className="flex items-start gap-2.5 text-sm text-[#334155]">
                    <CheckCircle2 className="h-4 w-4 text-[#0077B6] shrink-0 mt-0.5" />
                    <span>{test}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-6 space-y-4">
              <div className="relative h-72 sm:h-80 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
                <Image
                  src="/images/processing-plant.jpg"
                  alt="Zainab Seafoods hygienic seafood grading hall"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                {["HACCP", "EU APPROVED", "BRC FOOD", "ISO 22000", "MPEDA", "FSSAI"].map(
                  (badge) => (
                    <div
                      key={badge}
                      className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 py-3 text-xs font-bold text-[#0A2540]"
                    >
                      <ShieldCheck className="h-4 w-4 text-[#0077B6]" />
                      <span>{badge}</span>
                    </div>
                  )
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Infrastructure Section */}
      <section id="infrastructure" className="py-16 sm:py-20 bg-[#F8FAFC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0077B6]">
              Plant &amp; Cold-Chain Machinery
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0A2540]">
              Veraval Processing &amp; Cold Storage Infrastructure
            </h2>
            <p className="mt-2 text-sm text-[#334155]">
              Engineered for high-throughput marine exports with redundant power
              generation, flake-ice production, and direct reefer container
              docking bays.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mb-12">
            {INFRASTRUCTURE_SPECS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#0A2540] text-white">
                      <Icon className="h-5 w-5 text-[#38BDF8]" />
                    </div>
                    <span className="rounded-full bg-[#0077B6]/10 px-3 py-1 text-xs font-bold text-[#0077B6]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#0A2540]">{item.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#334155]">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 items-center rounded-2xl bg-[#0A2540] p-6 sm:p-10 text-white shadow-lg">
            <div className="lg:col-span-6 space-y-4">
              <span className="rounded bg-[#E07A5F] px-3 py-1 text-xs font-bold uppercase tracking-wider">
                Port Logistics &amp; Dispatch
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold">
                Direct Reefer Plug-In Loading Bays
              </h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Our Veraval cold-store dock accommodates simultaneous 20ft and
                40ft High Cube reefer container stuffing under insulated dock
                shelters, ensuring zero thermal shock between storage and ocean
                transit via Pipavav and Mundra ports.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact#inquiry-form"
                  className="inline-flex items-center justify-center rounded-xl bg-[#E07A5F] px-5 py-3 text-sm font-bold text-white hover:bg-[#cf694e] transition-colors"
                >
                  Schedule Plant Audit or Request Quote
                </Link>
              </div>
            </div>
            <div className="lg:col-span-6">
              <div className="relative h-64 sm:h-72 overflow-hidden rounded-xl border border-white/15">
                <Image
                  src="/images/cold-chain-reefer.jpg"
                  alt="Reefer container loading at Zainab Seafoods export dock"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

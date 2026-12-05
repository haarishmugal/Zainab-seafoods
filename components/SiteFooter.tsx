import React from "react";
import Link from "next/link";
import { Globe2, Linkedin, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONTACT } from "@/lib/site-config";

const CERT_BADGES = ["HACCP", "EU APPROVED", "BRC FOOD", "ISO 22000", "MPEDA", "FSSAI"];

export function SiteFooter() {
  return (
    <footer className="bg-[#0A2540] text-slate-300 border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Profile */}
          <div className="space-y-4">
            <BrandLogo />
            <p className="text-sm leading-relaxed text-slate-300">
              Leading Indian processor and international exporter of frozen marine
              fin fish, cephalopods, crustaceans, and value-added seafood from
              Veraval, Gujarat — India&apos;s premier fishing harbor.
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              {CERT_BADGES.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1 rounded bg-white/10 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-sky-200 ring-1 ring-white/10"
                >
                  <ShieldCheck className="h-3 w-3 text-[#E07A5F]" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Corporate Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Zainab Seafoods
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Export Product Catalog
                </Link>
              </li>
              <li>
                <Link href="/quality" className="hover:text-white transition-colors">
                  Processing &amp; Quality Control
                </Link>
              </li>
              <li>
                <Link
                  href="/quality#infrastructure"
                  className="hover:text-white transition-colors"
                >
                  Cold Chain &amp; Infrastructure
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact &amp; Request Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Seafood Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  href="/products?category=Fin+Fish"
                  className="hover:text-white transition-colors"
                >
                  Fin Fish (Ribbon Fish, Pomfret, Mackerel)
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Cephalopods"
                  className="hover:text-white transition-colors"
                >
                  Cephalopods (Whole Squid, Cuttlefish)
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Crustaceans"
                  className="hover:text-white transition-colors"
                >
                  Crustaceans (Blanched PUD Shrimps IQF)
                </Link>
              </li>
              <li>
                <Link
                  href="/products?category=Value-Added"
                  className="hover:text-white transition-colors"
                >
                  Value-Added (Squid Rings, Skewers, Fillets)
                </Link>
              </li>
            </ul>
          </div>

          {/* Veraval Address & Export Desk */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-4">
              Processing Plant &amp; Export Desk
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-[#E07A5F] mt-0.5" />
                <span>
                  Plot No. 42, GIDC Fisheries Zone, Near Veraval Harbor,
                  Veraval - 362269, Dist. Gir Somnath, Gujarat, India
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a
                  href={SITE_CONTACT.emailHref}
                  className="hover:text-white transition-colors"
                >
                  {SITE_CONTACT.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a href={SITE_CONTACT.phoneHref} className="hover:text-white transition-colors">
                  {SITE_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Linkedin className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <a
                  href={SITE_CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  LinkedIn — {SITE_CONTACT.linkedinName}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Globe2 className="h-4 w-4 shrink-0 text-[#38BDF8]" />
                <span>Port of Loading: Pipavav / Mundra / Nhava Sheva</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} Zainab Seafoods. All rights reserved.
            FAO Area 51 Marine Exports.
          </p>
          <p>Exporting Quality Indian Seafood to Europe, Asia &amp; Middle East</p>
        </div>
      </div>
    </footer>
  );
}

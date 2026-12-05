"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/lib/site-config";

const PRODUCT_DROPDOWN = [
  { label: "All Frozen Seafood", href: "/products" },
  { label: "Fin Fish (Ribbon, Mackerel, Pomfret)", href: "/products?category=Fin+Fish" },
  { label: "Cephalopods (Squid, Cuttlefish)", href: "/products?category=Cephalopods" },
  { label: "Crustaceans (Blanched PUD Shrimps)", href: "/products?category=Crustaceans" },
  { label: "Value-Added (Fillets, Rings, Skewers)", href: "/products?category=Value-Added" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsMenuOpen, setProductsMenuOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href.split("#")[0]);
  };

  return (
    <header className="sticky top-0 z-50 w-full shadow-sm">
      {/* Top Utility Bar */}
      <div className="bg-[#0A2540] text-slate-200 border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <MapPin className="h-3.5 w-3.5 text-[#E07A5F]" />
              <span>GIDC Fisheries Zone, Veraval - 362269, Gujarat, India</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5 rounded bg-white/10 px-2 py-0.5 text-[11px] font-medium text-sky-200">
              EU &amp; MPEDA Approved Plant
            </span>
          </div>

          <div className="flex items-center gap-4 sm:gap-5">
            <a
              href={SITE_CONTACT.emailHref}
              className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>{SITE_CONTACT.email}</span>
            </a>
            <a
              href={SITE_CONTACT.phoneHref}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>{SITE_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={SITE_CONTACT.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`LinkedIn profile of ${SITE_CONTACT.linkedinName}`}
              className="hidden md:inline-flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <Linkedin className="h-3.5 w-3.5 text-[#38BDF8]" />
              <span>LinkedIn</span>
            </a>
            <a
              href={buildWhatsAppUrl(
                "Hello Zainab Seafoods, I would like to inquire about frozen seafood exports."
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded bg-emerald-600/90 px-2.5 py-0.5 font-medium text-white hover:bg-emerald-500 transition-colors"
            >
              <MessageCircle className="h-3 w-3" />
              <span>WhatsApp Export Desk</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-slate-200">
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="shrink-0">
            <BrandLogo darkText />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            <Link
              href="/"
              className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-colors ${
                isActive("/")
                  ? "text-[#0077B6] bg-sky-50"
                  : "text-[#334155] hover:text-[#0A2540] hover:bg-slate-100"
              }`}
            >
              Home
            </Link>

            <Link
              href="/about"
              className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-colors ${
                isActive("/about")
                  ? "text-[#0077B6] bg-sky-50"
                  : "text-[#334155] hover:text-[#0A2540] hover:bg-slate-100"
              }`}
            >
              About Us
            </Link>

            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setProductsMenuOpen(true)}
              onMouseLeave={() => setProductsMenuOpen(false)}
            >
              <Link
                href="/products"
                className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-md text-sm font-semibold transition-colors ${
                  isActive("/products")
                    ? "text-[#0077B6] bg-sky-50"
                    : "text-[#334155] hover:text-[#0A2540] hover:bg-slate-100"
                }`}
              >
                <span>Products</span>
                <ChevronDown className="h-4 w-4 transition-transform duration-200" />
              </Link>

              {productsMenuOpen && (
                <div className="absolute left-0 top-full pt-1 w-72 z-50">
                  <div className="rounded-xl bg-white p-2 shadow-xl ring-1 ring-slate-200">
                    {PRODUCT_DROPDOWN.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setProductsMenuOpen(false)}
                        className="block rounded-lg px-3.5 py-2.5 text-sm font-medium text-[#334155] hover:bg-[#F8FAFC] hover:text-[#0077B6] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/quality"
              className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-colors ${
                isActive("/quality")
                  ? "text-[#0077B6] bg-sky-50"
                  : "text-[#334155] hover:text-[#0A2540] hover:bg-slate-100"
              }`}
            >
              Processing &amp; Quality
            </Link>

            <Link
              href="/quality#infrastructure"
              className="px-3.5 py-2 rounded-md text-sm font-semibold text-[#334155] hover:text-[#0A2540] hover:bg-slate-100 transition-colors"
            >
              Infrastructure
            </Link>

            <Link
              href="/contact"
              className={`px-3.5 py-2 rounded-md text-sm font-semibold transition-colors ${
                isActive("/contact")
                  ? "text-[#0077B6] bg-sky-50"
                  : "text-[#334155] hover:text-[#0A2540] hover:bg-slate-100"
              }`}
            >
              Contact
            </Link>
          </nav>

          {/* CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <Link
              href="/contact#inquiry-form"
              className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#E07A5F] px-4 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-[#cf694e] transition-colors"
            >
              Request Quote
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex items-center justify-center rounded-md p-2 text-[#0A2540] hover:bg-slate-100 lg:hidden"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
            <div className="flex flex-col space-y-1">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0A2540] hover:bg-slate-50"
              >
                Home
              </Link>
              <Link
                href="/about"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0A2540] hover:bg-slate-50"
              >
                About Us
              </Link>
              <div className="px-3 py-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-1">
                  Products
                </p>
                <div className="flex flex-col space-y-1 pl-2 border-l-2 border-[#0077B6]/30">
                  {PRODUCT_DROPDOWN.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="rounded-md px-2.5 py-1.5 text-sm text-[#334155] hover:text-[#0077B6]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              </div>
              <Link
                href="/quality"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0A2540] hover:bg-slate-50"
              >
                Processing &amp; Quality
              </Link>
              <Link
                href="/quality#infrastructure"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0A2540] hover:bg-slate-50"
              >
                Infrastructure
              </Link>
              <Link
                href="/contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2.5 text-sm font-semibold text-[#0A2540] hover:bg-slate-50"
              >
                Contact
              </Link>
              <Link
                href="/contact#inquiry-form"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#E07A5F] px-4 py-3 text-sm font-semibold text-white"
              >
                Request Export Quote
              </Link>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

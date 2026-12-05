import React, { Suspense } from "react";
import type { Metadata } from "next";
import { Linkedin, Mail, MapPin, MessageCircle, Phone, Ship } from "lucide-react";
import { ContactFormClient } from "@/components/ContactFormClient";
import { SITE_CONTACT, buildWhatsAppUrl } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact & Request Export Quote",
  description:
    "Contact Zainab Seafoods in Veraval, Gujarat for FOB/CIF seafood export quotes, 20ft/40ft reefer container bookings, and custom packing specifications.",
};

export default function ContactPage() {
  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Header */}
      <section className="bg-[#0A2540] text-white py-14 sm:py-16 border-b border-white/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-[#38BDF8]">
            International Export Desk
          </span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Contact &amp; Request Export Quote
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-slate-300">
            Submit your species requirements, glazing preferences, and destination
            port below. Our Veraval trade desk responds to all FCL/LCL inquiries
            within 24 business hours.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-7 shadow-sm space-y-5">
              <h2 className="text-xl font-bold text-[#0A2540]">
                Zainab Seafoods — Veraval Plant
              </h2>

              <div className="space-y-4 text-sm text-[#334155]">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#E07A5F] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0A2540]">
                      Processing &amp; Cold Storage Address
                    </div>
                    <p className="mt-0.5">
                      Plot No. 42, GIDC Fisheries Zone, Near Veraval Harbor,
                      Veraval - 362269, Dist. Gir Somnath, Gujarat, India
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-[#0077B6] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0A2540]">Export Inquiry Email</div>
                    <a
                      href={SITE_CONTACT.emailHref}
                      className="mt-0.5 inline-block text-[#0077B6] hover:underline font-medium"
                    >
                      {SITE_CONTACT.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-[#0077B6] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0A2540]">Direct Telephone / WhatsApp</div>
                    <a
                      href={SITE_CONTACT.phoneHref}
                      className="mt-0.5 inline-block text-[#0077B6] hover:underline font-medium"
                    >
                      {SITE_CONTACT.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Linkedin className="h-5 w-5 text-[#0077B6] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0A2540]">LinkedIn Profile</div>
                    <a
                      href={SITE_CONTACT.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block text-[#0077B6] hover:underline font-medium"
                    >
                      {SITE_CONTACT.linkedinName}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Ship className="h-5 w-5 text-[#0077B6] shrink-0 mt-0.5" />
                  <div>
                    <div className="font-bold text-[#0A2540]">Ports of Loading</div>
                    <p className="mt-0.5">
                      Pipavav Port (INPAV), Mundra Port (INMUN), Nhava Sheva (INNSA)
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-2 space-y-2.5">
                <a
                  href={buildWhatsAppUrl(
                    "Hello Zainab Seafoods, I would like an export quotation."
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-3 text-sm font-bold text-white hover:bg-emerald-500 transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp Export Desk</span>
                </a>
                <a
                  href={SITE_CONTACT.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#0A66C2] bg-white px-4 py-3 text-sm font-bold text-[#0A66C2] hover:bg-[#0A66C2] hover:text-white transition-colors"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>Connect with {SITE_CONTACT.linkedinName} on LinkedIn</span>
                </a>
              </div>
            </div>

            <div className="rounded-2xl bg-[#0A2540] p-6 text-white shadow-sm space-y-2">
              <h3 className="text-sm font-bold uppercase tracking-wider text-[#38BDF8]">
                Export Documentation Included
              </h3>
              <p className="text-xs leading-relaxed text-slate-300">
                Commercial Invoice, Packing List, Bill of Lading, Certificate of
                Origin, MPEDA / EIA Health Certificate, Catch Certificate (EU IUU),
                and Pre-Shipment Microbiology Report.
              </p>
            </div>
          </div>

          {/* Interactive Export Inquiry Form */}
          <div id="inquiry-form" className="lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
              <div className="mb-6">
                <span className="text-xs font-bold uppercase tracking-widest text-[#0077B6]">
                  Request for Quotation (RFQ)
                </span>
                <h2 className="mt-1 text-2xl font-extrabold text-[#0A2540]">
                  International Buyer Inquiry Form
                </h2>
              </div>

              <Suspense
                fallback={
                  <div className="py-8 text-center text-sm text-slate-500">
                    Loading inquiry form...
                  </div>
                }
              >
                <ContactFormClient />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import React, { useState } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";

const CONTAINER_OPTIONS = [
  "20ft Reefer FCL (~12-14 MT)",
  "40ft High Cube Reefer FCL (~25-27 MT)",
  "Multiple 40ft FCL Containers",
  "LCL Trial Consolidation (<10 MT)",
];

const POPULAR_PRODUCTS = [
  "Frozen Ribbon Fish IWP",
  "Frozen Silver Pomfret",
  "Frozen Indian Mackerel Fish",
  "Squid Big Size",
  "Cuttle Fish Whole Cleaned",
  "M 20-40 Blanched PUD Shrimps IQF",
  "Grouper Fillet Fish",
  "Squid Rings Blanched",
  "Frozen Tiger Tooth Croaker",
  "Frozen Seer Fish",
];

export function ExportInquiryForm({
  initialProduct,
  compact = false,
  onSuccess,
}: {
  initialProduct?: string;
  compact?: boolean;
  onSuccess?: () => void;
}) {
  const [buyerName, setBuyerName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [portOfDestination, setPortOfDestination] = useState("");
  const [containerVolume, setContainerVolume] = useState(CONTAINER_OPTIONS[0]);
  const [selectedProducts, setSelectedProducts] = useState<string[]>(
    initialProduct ? [initialProduct] : []
  );
  const [message, setMessage] = useState(
    initialProduct
      ? `Please share FOB / CIF export pricing, available size grades, and lead time for ${initialProduct}.`
      : ""
  );

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const toggleProduct = (name: string) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const productOptions = initialProduct && !POPULAR_PRODUCTS.includes(initialProduct)
    ? [initialProduct, ...POPULAR_PRODUCTS]
    : POPULAR_PRODUCTS;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          buyerName,
          company,
          email,
          phone,
          country,
          portOfDestination,
          selectedProducts,
          containerVolume,
          message,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to submit inquiry. Please verify your details.");
      } else {
        setSubmittedRef(data.referenceId);
        if (onSuccess) onSuccess();
      }
    } catch {
      setError("Network error while submitting inquiry. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submittedRef) {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center">
        <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-7 w-7" />
        </div>
        <h3 className="text-xl font-bold text-[#0A2540]">
          Export Inquiry Received
        </h3>
        <p className="mt-2 text-sm text-[#334155]">
          Thank you, <span className="font-semibold">{buyerName}</span>. Our Veraval
          export desk has logged your RFQ under reference{" "}
          <span className="font-mono font-bold text-[#0077B6]">{submittedRef}</span>.
          We will respond with FOB/CIF proforma pricing within 24 business hours.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmittedRef(null);
            setBuyerName("");
            setCompany("");
            setEmail("");
            setMessage("");
          }}
          className="mt-5 inline-flex items-center rounded-lg bg-[#0A2540] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0077B6] transition-colors"
        >
          Submit Another Inquiry
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-1.5">
            Buyer Name *
          </label>
          <input
            type="text"
            required
            value={buyerName}
            onChange={(e) => setBuyerName(e.target.value)}
            placeholder="e.g. Tariq Al-Mansoor"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-1.5">
            Company / Importer Name *
          </label>
          <input
            type="text"
            required
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="e.g. Gulf Marine Foods LLC"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-1.5">
            Business Email *
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="procurement@company.com"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-1.5">
            Phone / WhatsApp
          </label>
          <input
            type="text"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+971 50 000 0000"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-1.5">
            Destination Country *
          </label>
          <input
            type="text"
            required
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. UAE, Spain, China, Japan"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-1.5">
            Port of Destination
          </label>
          <input
            type="text"
            value={portOfDestination}
            onChange={(e) => setPortOfDestination(e.target.value)}
            placeholder="e.g. Jebel Ali / Valencia / Ningbo"
            className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-1.5">
          Container Volume
        </label>
        <select
          value={containerVolume}
          onChange={(e) => setContainerVolume(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
        >
          {CONTAINER_OPTIONS.map((opt) => (
            <option key={opt} value={opt}>
              {opt}
            </option>
          ))}
        </select>
      </div>

      {!compact && (
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-2">
            Selected Products
          </label>
          <div className="flex flex-wrap gap-2">
            {productOptions.map((item) => {
              const active = selectedProducts.includes(item);
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleProduct(item)}
                  className={`rounded-full px-3 py-1.5 text-xs font-medium transition-colors border ${
                    active
                      ? "bg-[#0077B6] text-white border-[#0077B6]"
                      : "bg-white text-[#334155] border-slate-300 hover:border-[#0077B6]"
                  }`}
                >
                  {active ? "✓ " : "+ "}
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-[#0A2540] mb-1.5">
          Order Specifications / Message
        </label>
        <textarea
          rows={compact ? 3 : 4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Specify preferred size grades, glazing %, packing (IWP / IQF / Block), and Incoterms (FOB Pipavav / CIF)..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0A2540] focus:border-[#0077B6] focus:outline-none focus:ring-2 focus:ring-[#0077B6]/20"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#E07A5F] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-[#cf694e] disabled:opacity-60 transition-colors cursor-pointer"
      >
        {submitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>Submitting Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            <span>Submit Export Quote Request</span>
          </>
        )}
      </button>
    </form>
  );
}

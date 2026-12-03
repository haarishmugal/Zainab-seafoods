"use client";

import React, { useState } from "react";
import { X, MessageSquarePlus } from "lucide-react";
import { ExportInquiryForm } from "./ExportInquiryForm";

export function ProductInquiryModal({ productName }: { productName: string }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#E07A5F] px-6 py-3.5 text-sm font-semibold text-white shadow-sm hover:bg-[#cf694e] transition-colors cursor-pointer"
      >
        <MessageSquarePlus className="h-4 w-4" />
        <span>Inquire About This Product</span>
      </button>

      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A2540]/70 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
        >
          <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl bg-[#F8FAFC] p-6 sm:p-8 shadow-2xl border border-slate-200">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-4 rounded-lg p-2 text-slate-500 hover:bg-slate-200 hover:text-[#0A2540]"
              aria-label="Close inquiry modal"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="mb-5 pr-8">
              <span className="inline-block rounded bg-[#0077B6]/10 px-2.5 py-1 text-xs font-semibold text-[#0077B6]">
                Direct Export Desk RFQ
              </span>
              <h2 className="mt-2 text-xl font-bold text-[#0A2540]">
                Request Quote: {productName}
              </h2>
              <p className="mt-1 text-xs text-slate-600">
                Direct supply from Zainab Seafoods, Veraval (FAO Area 51). FOB Pipavav /
                Mundra or CIF worldwide ports.
              </p>
            </div>

            <ExportInquiryForm initialProduct={productName} compact />
          </div>
        </div>
      )}
    </>
  );
}

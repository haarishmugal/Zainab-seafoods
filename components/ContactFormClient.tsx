"use client";

import React from "react";
import { useSearchParams } from "next/navigation";
import { ExportInquiryForm } from "./ExportInquiryForm";

export function ContactFormClient() {
  const searchParams = useSearchParams();
  const product = searchParams.get("product") || undefined;
  return <ExportInquiryForm initialProduct={product} />;
}

import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Zainab Seafoods | Frozen Seafood Exporter from Veraval, India",
    template: "%s | Zainab Seafoods",
  },
  description:
    "EU & HACCP approved Indian seafood exporter based in Veraval, Gujarat. Exporting IQF & Block Frozen Fin Fish, Squid, Cuttlefish, Shrimps, and Value-Added Marine Products worldwide.",
  keywords: [
    "Indian seafood exporter",
    "Veraval seafood export",
    "Zainab Seafoods",
    "frozen ribbon fish exporter",
    "frozen squid cuttlefish India",
    "IQF shrimp exporter Gujarat",
    "FAO Area 51 seafood",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#F8FAFC] text-[#334155]">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}

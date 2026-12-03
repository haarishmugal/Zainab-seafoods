import React from "react";

export function BrandLogo({ darkText = false }: { darkText?: boolean }) {
  return (
    <div className="flex items-center gap-3 select-none">
      <div className="relative flex h-11 w-11 items-center justify-center rounded-lg bg-[#0A2540] ring-1 ring-[#0077B6]/40 shadow-sm">
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="h-8 w-8"
          aria-hidden="true"
        >
          {/* Compass / Anchor Wave Emblem */}
          <circle
            cx="20"
            cy="20"
            r="16"
            stroke="#0077B6"
            strokeWidth="1.5"
            strokeDasharray="3 2"
          />
          <path
            d="M8 22C11.5 18.5 15 18.5 18.5 22C22 25.5 25.5 25.5 32 20"
            stroke="#38BDF8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M10 27.5C13.5 24.5 17 24.5 20 27C23 29.5 26.5 29.5 30 26.5"
            stroke="#E07A5F"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13 15.5C16.5 11.5 23 11.5 27.5 15.5C23 18.5 16.5 18.5 13 15.5Z"
            fill="#F8FAFC"
          />
          <circle cx="24" cy="15" r="1.1" fill="#0A2540" />
        </svg>
      </div>
      <div className="flex flex-col leading-tight">
        <span
          className={`text-lg font-bold tracking-tight ${
            darkText ? "text-[#0A2540]" : "text-white"
          }`}
        >
          ZAINAB <span className="text-[#0077B6]">SEAFOODS</span>
        </span>
        <span
          className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
            darkText ? "text-slate-500" : "text-slate-300"
          }`}
        >
          Veraval • Gujarat • India
        </span>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { COMPANY_INFO } from "../data/roofingData";
import { CloseIcon, PhoneIcon, RoofLogoMark } from "./Icons";

interface SiteHeaderProps {
  onSelectQuote: (presetMessage?: string) => void;
}

const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Projects", href: "#projects" },
  { label: "Reviews", href: "#testimonials" },
  { label: "Contact", href: "#contact" },
];

export function SiteHeader({ onSelectQuote }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-emerald-900/10 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="flex items-center gap-2.5 text-slate-900 transition hover:opacity-90"
        >
          <RoofLogoMark className="h-9 w-9 shrink-0" />
          <div className="leading-tight">
            <span className="block font-display text-base sm:text-lg font-extrabold tracking-tight text-emerald-950">
              {COMPANY_INFO.shortName}
            </span>
            <span className="block text-[11px] font-medium text-emerald-700">
              OR CCB #248910 · Licensed &amp; Insured
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-700 transition hover:text-emerald-800"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-2 rounded-xl border border-emerald-800/20 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-100"
          >
            <PhoneIcon className="h-4 w-4 text-emerald-700" />
            <span>Call Now</span>
          </a>

          <button
            type="button"
            onClick={() => onSelectQuote()}
            className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-800 to-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-emerald-900/15 transition hover:brightness-110 cursor-pointer"
          >
            Get a Free Quote
          </button>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex lg:hidden items-center justify-center rounded-xl border border-slate-200 p-2.5 text-slate-700 hover:bg-emerald-50 hover:text-emerald-900 cursor-pointer"
        >
          {mobileOpen ? (
            <CloseIcon className="h-5 w-5" />
          ) : (
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-emerald-900/10 bg-white px-4 py-5 sm:px-6 space-y-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-2 py-1.5 text-base font-medium text-slate-800 hover:bg-emerald-50 hover:text-emerald-900"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-800/20 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-900"
            >
              <PhoneIcon className="h-4 w-4 text-emerald-700" />
              <span>Call Now · {COMPANY_INFO.phoneDisplay}</span>
            </a>

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onSelectQuote();
              }}
              className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-800 to-green-600 px-5 py-3 text-sm font-semibold text-white cursor-pointer"
            >
              Get a Free Quote
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

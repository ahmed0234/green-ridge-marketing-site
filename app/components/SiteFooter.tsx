"use client";

import { COMPANY_INFO } from "../data/roofingData";
import { MailIcon, MapPinIcon, PhoneIcon, RoofLogoMark } from "./Icons";

interface SiteFooterProps {
  onSelectQuote: (presetMessage?: string) => void;
}

export function SiteFooter({ onSelectQuote }: SiteFooterProps) {
  return (
    <footer className="bg-emerald-950 text-emerald-50 border-t border-emerald-800/40">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <a href="#top" className="inline-flex items-center gap-2.5">
              <RoofLogoMark className="h-9 w-9" />
              <div>
                <span className="block font-display text-lg font-extrabold text-white">
                  {COMPANY_INFO.name}
                </span>
                <span className="block text-xs text-emerald-300">{COMPANY_INFO.license}</span>
              </div>
            </a>

            <p className="text-sm leading-relaxed text-emerald-100/80 max-w-sm">
              Certified residential and commercial roofing specialists serving Portland and the
              Willamette Valley with 25-year written workmanship protection.
            </p>

            {/* Footer Conversion CTAs (for Track-Zen footer CTA location testing) */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-2 rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-green-500"
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Call Now</span>
              </a>

              <button
                type="button"
                onClick={() => onSelectQuote()}
                className="inline-flex items-center justify-center rounded-xl border border-emerald-400/30 bg-emerald-900/70 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-800 cursor-pointer"
              >
                Get a Free Quote
              </button>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-sm font-bold text-white">Company</h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <a href="#services" className="transition hover:text-white">
                  Roofing Services
                </a>
              </li>
              <li>
                <a href="#why-choose-us" className="transition hover:text-white">
                  Why Choose Us
                </a>
              </li>
              <li>
                <a href="#projects" className="transition hover:text-white">
                  View Projects
                </a>
              </li>
              <li>
                <a href="#testimonials" className="transition hover:text-white">
                  See Results
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">
                  Learn More
                </a>
              </li>
            </ul>
          </div>

          {/* Services Quick Links */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">Roofing Systems</h3>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <button
                  type="button"
                  onClick={() => onSelectQuote("Interested in Complete Roof Replacement.")}
                  className="text-left transition hover:text-white cursor-pointer"
                >
                  Book Now · Roof Replacement
                </button>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">
                  Standing Seam Metal Roofing
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">
                  Storm &amp; Emergency Repair
                </a>
              </li>
              <li>
                <a href="#services" className="transition hover:text-white">
                  Commercial TPO Systems
                </a>
              </li>
              <li>
                <a href="#contact" className="transition hover:text-white">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-sm font-bold text-white">Contact &amp; Dispatch</h3>
            <ul className="space-y-3 text-sm text-emerald-100/85">
              <li className="flex items-start gap-2.5">
                <PhoneIcon className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                <a href={COMPANY_INFO.phoneHref} className="font-semibold hover:text-white">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MailIcon className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPinIcon className="h-4 w-4 text-green-400 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.address}</span>
              </li>
            </ul>
            <p className="text-xs text-emerald-300/80 pt-1">{COMPANY_INFO.hours}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-emerald-800/60 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-emerald-200/75">
          <p>
            &copy; 2026 {COMPANY_INFO.name}. All rights reserved.
          </p>
          <p>Serving {COMPANY_INFO.serviceArea}</p>
        </div>
      </div>
    </footer>
  );
}

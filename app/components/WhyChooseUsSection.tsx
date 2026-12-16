"use client";

import Image from "next/image";
import { useState } from "react";
import { COMPANY_INFO, INSPECTION_CHECKLIST } from "../data/roofingData";
import { CheckCircleIcon, PhoneIcon, ShieldCheckIcon } from "./Icons";

interface WhyChooseUsSectionProps {
  onBookNow: () => void;
}

const DIFFERENTIATORS = [
  {
    title: "100% In-House W-2 Master Installers",
    description:
      "We never outsource your home to unvetted day crews. Every lead installer is factory-certified, background-checked, and salaried by Greenridge.",
  },
  {
    title: "Line-Item Transparent Proposals",
    description:
      "Your proposal breaks down shingle squares, flashing metals, ventilation calculations, and per-sheet decking rates before work begins—zero surprise change orders.",
  },
  {
    title: "Thermal & Drone Attic Diagnostics",
    description:
      "Hidden leaks start inside rafters and valleys. Every inspection includes high-resolution drone photography and interior attic moisture readings.",
  },
  {
    title: "Magnetic Yard Sweep & Property Protection",
    description:
      "We shield landscaping with breathable catch-tarps, roll magnetic nail bars three times across driveways and lawns, and haul every scrap off-site.",
  },
];

export function WhyChooseUsSection({ onBookNow }: WhyChooseUsSectionProps) {
  const [showChecklist, setShowChecklist] = useState(false);

  return (
    <section id="why-choose-us" className="relative py-16 sm:py-24 bg-white overflow-hidden">
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-emerald-100/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Image Showcase */}
          <div className="lg:col-span-6 relative">
            <div className="relative overflow-hidden rounded-3xl border border-emerald-900/10 shadow-2xl shadow-emerald-950/10 aspect-[4/3]">
              <Image
                src="/images/roofing-team-craft.jpg"
                alt="Greenridge Roofing certified installation crew inspecting architectural shingles on a pitched residential roof"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 rounded-2xl border border-emerald-900/15 bg-white/95 backdrop-blur-md p-4 sm:p-5 shadow-xl max-w-xs">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <ShieldCheckIcon className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">25-Year Transferable</p>
                  <p className="text-xs text-slate-600">Written Workmanship Warranty</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-6 space-y-7">
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-900">
                Why Homeowners Choose Greenridge
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                Craftsmanship Measured in Decades, Not Seasons
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Most roof failures happen at flashing seams, valleys, and poorly vented attics—not
                the middle of the shingle field. We engineer the entire roof assembly from decking to
                ridge cap.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {DIFFERENTIATORS.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-emerald-900/10 bg-emerald-50/40 p-5"
                >
                  <h3 className="text-base font-bold text-slate-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
                </div>
              ))}
            </div>

            {/* Expandable Inspection Checklist (non-conversion Read More interaction) */}
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    What Our Free 8-Point Roof Audit Covers
                  </p>
                  <p className="text-xs text-slate-600">
                    Full photo report delivered after every inspection
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowChecklist((prev) => !prev)}
                  aria-expanded={showChecklist}
                  className="rounded-lg border border-emerald-800/20 bg-white px-3.5 py-1.5 text-xs font-semibold text-emerald-900 transition hover:bg-emerald-50 cursor-pointer"
                >
                  {showChecklist ? "Show Less" : "Read More"}
                </button>
              </div>

              {showChecklist && (
                <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5 border-t border-slate-200 pt-4">
                  {INSPECTION_CHECKLIST.map((point) => (
                    <li key={point} className="flex items-start gap-2 text-xs text-slate-700">
                      <CheckCircleIcon className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Conversion CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={onBookNow}
                className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-800 to-green-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-900/15 transition hover:brightness-110 cursor-pointer"
              >
                Book Now
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-800/25 bg-white px-5 py-3.5 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50"
              >
                <PhoneIcon className="h-4 w-4 text-emerald-700" />
                <span>Call Now · {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

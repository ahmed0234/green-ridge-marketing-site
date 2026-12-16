"use client";

import { useState } from "react";
import { COMPANY_INFO, SERVICES, type ServiceItem } from "../data/roofingData";
import { DetailModal } from "./DetailModal";
import { ArrowRightIcon, CheckCircleIcon, PhoneIcon, ServiceGlyph } from "./Icons";

interface ServicesSectionProps {
  onBookService: (serviceTitle: string) => void;
  onScheduleInspection: () => void;
}

export function ServicesSection({
  onBookService,
  onScheduleInspection,
}: ServicesSectionProps) {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  return (
    <section id="services" className="relative py-16 sm:py-24 bg-slate-50/70 overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 right-0 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-900">
              Complete Roofing Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Engineered Roofing Services for Every Structure
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Whether your home needs a 50-year standing seam upgrade, rapid leak diagnostics, or a
              complete tear-off, every installation is built strictly to Pacific Northwest wind and
              rain standards.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onScheduleInspection}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-800 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-emerald-900/15 transition hover:bg-emerald-700 cursor-pointer"
            >
              Schedule an Inspection
            </button>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-900/20 bg-white px-5 py-3 text-sm font-semibold text-emerald-950 transition hover:bg-emerald-50"
            >
              <PhoneIcon className="h-4 w-4 text-emerald-700" />
              <span>Call Now</span>
            </a>
          </div>
        </div>

        {/* Service Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((service, idx) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-3xl border border-emerald-900/10 bg-white p-6 sm:p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-950/5"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-green-600 text-white shadow-sm">
                    <ServiceGlyph name={service.iconName} className="h-6 w-6" />
                  </div>
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200/80">
                    {service.badge}
                  </span>
                </div>

                <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4">
                  {service.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2 text-xs sm:text-sm text-slate-700">
                      <CheckCircleIcon className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                {/* Non-conversion buttons for Track-Zen filtering testing */}
                <button
                  type="button"
                  onClick={() => setSelectedService(service)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 transition hover:text-emerald-800 cursor-pointer"
                >
                  <span>{idx % 2 === 0 ? "Learn More" : "Read More"}</span>
                  <ArrowRightIcon className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </button>

                {/* Conversion CTA */}
                <button
                  type="button"
                  onClick={() => onBookService(service.title)}
                  className="inline-flex items-center justify-center rounded-xl bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-900 border border-emerald-700/20 transition hover:bg-emerald-800 hover:text-white cursor-pointer"
                >
                  Book Now
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Service Specification Modal (triggered by non-conversion Learn More / Read More) */}
      <DetailModal
        open={Boolean(selectedService)}
        onClose={() => setSelectedService(null)}
        title={selectedService?.title ?? ""}
        subtitle={selectedService?.badge}
      >
        {selectedService && (
          <div className="space-y-5">
            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {selectedService.details}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl bg-emerald-50/80 border border-emerald-900/10 p-4">
                <p className="text-xs font-semibold text-emerald-800">Typical Timeline</p>
                <p className="mt-1 text-base font-bold text-slate-900">{selectedService.turnaround}</p>
              </div>
              <div className="rounded-2xl bg-emerald-50/80 border border-emerald-900/10 p-4">
                <p className="text-xs font-semibold text-emerald-800">Coverage Included</p>
                <p className="mt-1 text-base font-bold text-slate-900">{selectedService.warranty}</p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-bold text-slate-900">Key Scope Highlights</p>
              <ul className="space-y-2">
                {selectedService.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircleIcon className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onBookService(title);
                }}
                className="rounded-xl bg-gradient-to-r from-emerald-800 to-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:brightness-110 cursor-pointer"
              >
                Get a Free Quote
              </button>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}

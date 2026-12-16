"use client";

import { COMPANY_INFO } from "../data/roofingData";
import { ArrowRightIcon, CheckCircleIcon, PhoneIcon, ShieldCheckIcon, StarIcon } from "./Icons";
import { QuoteForm } from "./QuoteForm";

interface HeroSectionProps {
  heroMessage: string;
  onHeroMessageChange: (value: string) => void;
  onScheduleInspection: () => void;
  onFocusHeroForm: () => void;
}

export function HeroSection({
  heroMessage,
  onHeroMessageChange,
  onScheduleInspection,
  onFocusHeroForm,
}: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative overflow-hidden bg-gradient-to-br from-white via-emerald-50/60 to-green-100/60 pt-10 pb-16 sm:pt-14 sm:pb-20 lg:pt-16 lg:pb-24"
    >
      {/* Subtle grid + decorative organic blobs */}
      <div className="pointer-events-none absolute inset-0 bg-roof-grid opacity-80" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-emerald-300/25 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute top-1/3 -right-24 h-[28rem] w-[28rem] rounded-full bg-green-200/40 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-1/3 h-64 w-64 rounded-full bg-emerald-100/60 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Headline, Description, Conversion CTAs & Non-CTA link */}
          <div className="lg:col-span-7 space-y-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-800/15 bg-white/90 px-4 py-1.5 shadow-sm">
              <ShieldCheckIcon className="h-4 w-4 text-emerald-700" />
              <span className="text-xs sm:text-sm font-semibold text-emerald-950">
                GAF Master Elite® Contractor · Top 2% Nationwide
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Portland Roofing Built to{" "}
                <span className="bg-gradient-to-r from-emerald-800 via-green-700 to-emerald-600 bg-clip-text text-transparent">
                  Weather Every Storm
                </span>
              </h1>
              <p className="max-w-2xl text-base sm:text-lg leading-relaxed text-slate-600">
                From architectural shingle replacements to custom standing-seam metal systems and
                rapid storm repair, Greenridge Roofing protects Greater Portland homes with
                in-house certified crews and a written 25-year workmanship warranty.
              </p>
            </div>

            {/* Conversion CTA Buttons + Ordinary Non-Conversion Link */}
            <div className="flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onFocusHeroForm}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:brightness-110 cursor-pointer"
              >
                <span>Get a Free Quote</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onScheduleInspection}
                className="inline-flex items-center justify-center rounded-xl border border-emerald-800/25 bg-white px-6 py-3.5 text-base font-semibold text-emerald-900 shadow-sm transition hover:border-emerald-700 hover:bg-emerald-50 cursor-pointer"
              >
                Schedule an Inspection
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-950 px-5 py-3.5 text-base font-semibold text-white shadow-md transition hover:bg-emerald-900"
              >
                <PhoneIcon className="h-4 w-4 text-green-400" />
                <span>Call Now · {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Non-CTA informational link */}
            <div className="flex flex-wrap items-center gap-6 pt-1 text-sm">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-800 underline decoration-emerald-600/40 underline-offset-4 transition hover:text-emerald-950 hover:decoration-emerald-800"
              >
                <span>See Results</span>
                <ArrowRightIcon className="h-3.5 w-3.5" />
              </a>

              <a
                href="#services"
                className="inline-flex items-center gap-1.5 font-medium text-slate-600 transition hover:text-emerald-800"
              >
                <span>Explore Roofing Systems</span>
              </a>
            </div>

            {/* Quick Value Points & Social Proof */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-2">
              <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-900/10 bg-white/85 p-3.5 shadow-sm">
                <CheckCircleIcon className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">1–3 Day Install</p>
                  <p className="text-xs text-slate-600">Same-day magnetic cleanup</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-900/10 bg-white/85 p-3.5 shadow-sm">
                <CheckCircleIcon className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-bold text-slate-900">Free Drone Audit</p>
                  <p className="text-xs text-slate-600">Thermal &amp; attic moisture check</p>
                </div>
              </div>

              <div className="flex items-start gap-2.5 rounded-2xl border border-emerald-900/10 bg-white/85 p-3.5 shadow-sm">
                <div className="flex items-center gap-0.5 text-amber-500 shrink-0 mt-1">
                  <StarIcon className="h-4 w-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">4.9 ★ (642 Reviews)</p>
                  <p className="text-xs text-slate-600">BBB A+ Accredited</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Quote / Query Form */}
          <div className="lg:col-span-5">
            <QuoteForm
              formId="hero-quote-form"
              title="Request Your Free Roof Estimate"
              subtitle="Share your roof details below for an itemized, zero-pressure estimate within 24 hours."
              submitLabel="Get My Free Quote"
              messageValue={heroMessage}
              onMessageChange={onHeroMessageChange}
              variant="hero"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

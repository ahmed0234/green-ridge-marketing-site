"use client";

import { useState } from "react";
import { TESTIMONIALS } from "../data/roofingData";
import { ArrowRightIcon, StarIcon } from "./Icons";

interface TestimonialsSectionProps {
  onContactClick: () => void;
}

export function TestimonialsSection({ onContactClick }: TestimonialsSectionProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  return (
    <section id="testimonials" className="relative py-16 sm:py-24 bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-900">
              Verified Homeowner Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Trusted by Over 3,800 Oregon Property Owners
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Read why homeowners and commercial property managers across Portland rate Greenridge
              4.9 out of 5 stars for communication, cleanliness, and lasting craft.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:border-emerald-700/30 hover:text-emerald-900"
            >
              <span>See Results</span>
              <ArrowRightIcon className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onContactClick}
              className="inline-flex items-center justify-center rounded-xl bg-emerald-800 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 cursor-pointer"
            >
              Contact Us
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((review) => {
            const isExpanded = expandedId === review.id;
            return (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-3xl border border-emerald-900/10 bg-gradient-to-b from-emerald-50/40 to-white p-6 sm:p-7 shadow-sm"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-amber-500" aria-label={`${review.rating} out of 5 stars`}>
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <StarIcon key={idx} className="h-4 w-4" />
                      ))}
                    </div>
                    <span className="text-xs font-medium text-slate-500">{review.verifiedDate}</span>
                  </div>

                  <blockquote className="text-sm sm:text-base leading-relaxed text-slate-700">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>

                  {isExpanded && (
                    <p className="rounded-2xl bg-emerald-50/70 border border-emerald-900/10 p-3.5 text-xs sm:text-sm leading-relaxed text-slate-700">
                      {review.fullStory}
                    </p>
                  )}
                </div>

                <div className="mt-6 pt-4 border-t border-slate-100 space-y-3">
                  <div>
                    <p className="text-sm font-bold text-slate-900">{review.name}</p>
                    <p className="text-xs text-slate-600">{review.neighborhood}</p>
                    <p className="mt-1 inline-block rounded-full bg-emerald-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-900">
                      {review.projectType}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setExpandedId(isExpanded ? null : review.id)}
                    aria-expanded={isExpanded}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-800 hover:text-emerald-950 cursor-pointer"
                  >
                    <span>{isExpanded ? "Show Less" : "Read More"}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

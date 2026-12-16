import { CERTIFICATIONS, TRUST_METRICS } from "../data/roofingData";
import { ShieldCheckIcon, StarIcon } from "./Icons";

export function TrustSection() {
  return (
    <section
      aria-label="Customer trust indicators and certifications"
      className="relative border-y border-emerald-900/10 bg-white py-12 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Metrics Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {TRUST_METRICS.map((metric) => (
            <div
              key={metric.label}
              className="rounded-2xl border border-emerald-900/10 bg-gradient-to-b from-emerald-50/70 to-white p-5 sm:p-6 shadow-sm"
            >
              <div className="flex items-center gap-2">
                <span className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-emerald-900">
                  {metric.value}
                </span>
                {metric.value.includes("4.9") && (
                  <span className="inline-flex text-amber-500" aria-hidden="true">
                    <StarIcon className="h-5 w-5" />
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm font-bold text-slate-900">{metric.label}</p>
              <p className="mt-0.5 text-xs text-slate-600">{metric.detail}</p>
            </div>
          ))}
        </div>

        {/* Certifications Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-green-900 px-6 py-6 sm:px-8 sm:py-7 text-white shadow-lg shadow-emerald-950/10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CERTIFICATIONS.map((cert) => (
              <div key={cert.name} className="flex items-start gap-3">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-800/80 text-green-300 border border-green-400/20">
                  <ShieldCheckIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-white">{cert.name}</p>
                  <p className="text-xs text-emerald-100/80 leading-relaxed">{cert.subtitle}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

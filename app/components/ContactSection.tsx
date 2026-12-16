import { COMPANY_INFO } from "../data/roofingData";
import { ClockIcon, MailIcon, MapPinIcon, PhoneIcon } from "./Icons";
import { QuoteForm } from "./QuoteForm";

interface ContactSectionProps {
  contactMessage: string;
  onContactMessageChange: (value: string) => void;
}

export function ContactSection({ contactMessage, onContactMessageChange }: ContactSectionProps) {
  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 bg-gradient-to-br from-emerald-50 via-white to-green-50 overflow-hidden border-t border-emerald-900/10"
    >
      <div
        className="pointer-events-none absolute -bottom-24 right-0 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-900">
                Direct Local Support
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
                Schedule Your Free Roof Inspection Today
              </h2>
              <p className="text-base text-slate-600 leading-relaxed">
                Have an active leak, aging shingles, or storm damage? Speak directly with our
                Portland estimating desk or send your property details using the form.
              </p>
            </div>

            <div className="space-y-4 rounded-3xl border border-emerald-900/10 bg-white p-6 shadow-sm">
              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <PhoneIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    24/7 Dispatch &amp; Estimates
                  </p>
                  <a
                    href={COMPANY_INFO.phoneHref}
                    className="text-lg font-extrabold text-emerald-900 hover:underline"
                  >
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <MailIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Estimating Email
                  </p>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="text-sm font-semibold text-slate-800 hover:text-emerald-800"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <MapPinIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Showroom &amp; Yard
                  </p>
                  <p className="text-sm font-medium text-slate-800">{COMPANY_INFO.address}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{COMPANY_INFO.serviceArea}</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-800">
                  <ClockIcon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                    Operating Hours
                  </p>
                  <p className="text-sm font-medium text-slate-800">{COMPANY_INFO.hours}</p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition hover:bg-emerald-900"
              >
                <PhoneIcon className="h-4 w-4 text-green-400" />
                <span>Call Now · {COMPANY_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right Column: Contact / Inspection Query Form */}
          <div className="lg:col-span-7">
            <QuoteForm
              formId="contact-inspection-form"
              title="Book an On-Site Roof Inspection"
              subtitle="Tell us your preferred timeline and roof concerns—no pressure, no obligation."
              submitLabel="Schedule an Inspection"
              messageValue={contactMessage}
              onMessageChange={onContactMessageChange}
              variant="contact"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

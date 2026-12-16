"use client";

import { useState, type FormEvent } from "react";
import { CheckCircleIcon, ShieldCheckIcon } from "./Icons";
import { COMPANY_INFO } from "../data/roofingData";

interface QuoteFormProps {
  formId: string;
  title: string;
  subtitle: string;
  submitLabel: string;
  messageValue: string;
  onMessageChange: (value: string) => void;
  variant?: "hero" | "contact";
}

interface FormErrors {
  name?: string;
  email?: string;
  phone?: string;
  message?: string;
}

interface SubmittedSummary {
  name: string;
  email: string;
  phone: string;
  message: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function QuoteForm({
  formId,
  title,
  subtitle,
  submitLabel,
  messageValue,
  onMessageChange,
  variant = "hero",
}: QuoteFormProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [submittedSummary, setSubmittedSummary] = useState<SubmittedSummary | null>(null);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};

    if (!name.trim() || name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    if (!email.trim() || !EMAIL_REGEX.test(email.trim())) {
      nextErrors.email = "Please enter a valid email address (e.g. name@domain.com).";
    }

    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      nextErrors.phone = "Please enter a valid 10-digit US phone number.";
    }

    if (!messageValue.trim() || messageValue.trim().length < 10) {
      nextErrors.message = "Please describe your roof project or question (at least 10 characters).";
    }

    return nextErrors;
  };

  const clearError = (field: keyof FormErrors) => {
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);

    const snapshot: SubmittedSummary = {
      name,
      email,
      phone,
      message: messageValue,
    };

    // Simulate realistic async lead submission while keeping native form submit semantics intact.
    setTimeout(() => {
      const refCode = `GR-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedSummary(snapshot);
      setSubmittedRef(refCode);
      setIsSubmitting(false);
    }, 350);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setSubmittedSummary(null);
    setName("");
    setEmail("");
    setPhone("");
    onMessageChange("");
    setErrors({});
  };

  const isHero = variant === "hero";

  return (
    <div
      id={formId}
      className={`relative overflow-hidden rounded-3xl bg-white border border-emerald-900/10 ${
        isHero
          ? "shadow-2xl shadow-emerald-950/10 p-6 sm:p-7"
          : "shadow-xl shadow-emerald-950/5 p-6 sm:p-8"
      }`}
    >
      <div className="absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r from-emerald-800 via-green-600 to-emerald-500" />

      {submittedRef && submittedSummary ? (
        <div
          role="status"
          aria-live="polite"
          className="py-4 text-left space-y-5"
        >
          <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
            <CheckCircleIcon className="h-7 w-7" />
          </div>

          <div className="space-y-2">
            <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
              Request Confirmed · {submittedRef}
            </span>
            <h3 className="text-2xl font-bold tracking-tight text-slate-900">
              Thank you, {submittedSummary.name.split(" ")[0]}!
            </h3>
            <p className="text-sm leading-relaxed text-slate-600">
              Our Portland estimating team has received your roofing inquiry. A certified project specialist will call{" "}
              <span className="font-semibold text-slate-900">{submittedSummary.phone}</span> or email{" "}
              <span className="font-semibold text-slate-900">{submittedSummary.email}</span> within 2 business hours.
            </p>
          </div>

          <div className="rounded-2xl bg-emerald-50/70 border border-emerald-900/10 p-4 text-xs text-slate-700 space-y-1.5">
            <p className="font-semibold text-emerald-950">Submitted Request Summary</p>
            <p>
              <span className="text-slate-500">Project Notes:</span> {submittedSummary.message}
            </p>
            <p>
              <span className="text-slate-500">Direct Line:</span>{" "}
              <a href={COMPANY_INFO.phoneHref} className="font-semibold text-emerald-800 underline">
                {COMPANY_INFO.phoneDisplay}
              </a>
            </p>
          </div>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex w-full items-center justify-center rounded-xl border border-emerald-700/25 bg-white px-5 py-3 text-sm font-semibold text-emerald-900 transition hover:bg-emerald-50 cursor-pointer"
          >
            Send Another Request
          </button>
        </div>
      ) : (
        <form
          name={formId}
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4"
        >
          <div className="space-y-1 pt-1">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
              {title}
            </h2>
            <p className="text-sm text-slate-600">{subtitle}</p>
          </div>

          <div className="space-y-3.5">
            <div>
              <label
                htmlFor={`${formId}-name`}
                className="block text-sm font-semibold text-slate-800 mb-1"
              >
                Full Name <span className="text-emerald-700">*</span>
              </label>
              <input
                id={`${formId}-name`}
                name="name"
                type="text"
                autoComplete="name"
                required
                placeholder="Jordan Miller"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearError("name");
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? `${formId}-name-error` : undefined}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
                  errors.name
                    ? "border-red-500 focus:ring-red-200 bg-red-50/30"
                    : "border-slate-200 bg-slate-50/50 focus:border-emerald-600 focus:bg-white focus:ring-emerald-500/20"
                }`}
              />
              {errors.name && (
                <p id={`${formId}-name-error`} className="mt-1 text-xs font-medium text-red-600">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor={`${formId}-email`}
                  className="block text-sm font-semibold text-slate-800 mb-1"
                >
                  Email Address <span className="text-emerald-700">*</span>
                </label>
                <input
                  id={`${formId}-email`}
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="jordan@homeowner.com"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError("email");
                  }}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? `${formId}-email-error` : undefined}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
                    errors.email
                      ? "border-red-500 focus:ring-red-200 bg-red-50/30"
                      : "border-slate-200 bg-slate-50/50 focus:border-emerald-600 focus:bg-white focus:ring-emerald-500/20"
                  }`}
                />
                {errors.email && (
                  <p id={`${formId}-email-error`} className="mt-1 text-xs font-medium text-red-600">
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor={`${formId}-phone`}
                  className="block text-sm font-semibold text-slate-800 mb-1"
                >
                  Phone Number <span className="text-emerald-700">*</span>
                </label>
                <input
                  id={`${formId}-phone`}
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  required
                  placeholder="(503) 555-0142"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearError("phone");
                  }}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? `${formId}-phone-error` : undefined}
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 ${
                    errors.phone
                      ? "border-red-500 focus:ring-red-200 bg-red-50/30"
                      : "border-slate-200 bg-slate-50/50 focus:border-emerald-600 focus:bg-white focus:ring-emerald-500/20"
                  }`}
                />
                {errors.phone && (
                  <p id={`${formId}-phone-error`} className="mt-1 text-xs font-medium text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor={`${formId}-message`}
                className="block text-sm font-semibold text-slate-800 mb-1"
              >
                How Can We Help? <span className="text-emerald-700">*</span>
              </label>
              <textarea
                id={`${formId}-message`}
                name="message"
                rows={isHero ? 3 : 4}
                required
                placeholder="Tell us about your roof (shingle replacement, leak repair, metal upgrade, or storm inspection)..."
                value={messageValue}
                onChange={(e) => {
                  onMessageChange(e.target.value);
                  clearError("message");
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? `${formId}-message-error` : undefined}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition focus:outline-none focus:ring-2 resize-none ${
                  errors.message
                    ? "border-red-500 focus:ring-red-200 bg-red-50/30"
                    : "border-slate-200 bg-slate-50/50 focus:border-emerald-600 focus:bg-white focus:ring-emerald-500/20"
                }`}
              />
              {errors.message && (
                <p id={`${formId}-message-error`} className="mt-1 text-xs font-medium text-red-600">
                  {errors.message}
                </p>
              )}
            </div>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl bg-gradient-to-r from-emerald-800 via-emerald-700 to-green-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:brightness-110 active:scale-[0.99] disabled:opacity-70 cursor-pointer"
          >
            {isSubmitting ? "Sending Request..." : submitLabel}
          </button>

          <div className="flex items-center justify-center gap-2 pt-1 text-xs text-slate-500">
            <ShieldCheckIcon className="h-4 w-4 text-emerald-700 shrink-0" />
            <span>No obligation · Same-week drone inspection · Zero spam</span>
          </div>
        </form>
      )}
    </div>
  );
}

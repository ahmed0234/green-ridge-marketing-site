"use client";

import { useEffect } from "react";
import { CloseIcon } from "./Icons";

interface DetailModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  subtitle?: string;
  children: React.ReactNode;
}

export function DetailModal({ open, onClose, title, subtitle, children }: DetailModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-emerald-950/60 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-emerald-900/10"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close details dialog"
          className="absolute right-5 top-5 inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition hover:bg-emerald-100 hover:text-emerald-900 cursor-pointer"
        >
          <CloseIcon className="h-5 w-5" />
        </button>

        <div className="pr-10">
          {subtitle && (
            <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700 mb-1">
              {subtitle}
            </p>
          )}
          <h3 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h3>
        </div>

        <div className="mt-5">{children}</div>
      </div>
    </div>
  );
}

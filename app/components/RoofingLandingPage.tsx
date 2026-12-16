"use client";

import { useState } from "react";
import { ContactSection } from "./ContactSection";
import { HeroSection } from "./HeroSection";
import { ProjectsSection } from "./ProjectsSection";
import { ServicesSection } from "./ServicesSection";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";
import { TestimonialsSection } from "./TestimonialsSection";
import { TrustSection } from "./TrustSection";
import { WhyChooseUsSection } from "./WhyChooseUsSection";

export function RoofingLandingPage() {
  const [heroMessage, setHeroMessage] = useState("");
  const [contactMessage, setContactMessage] = useState("");

  const focusHeroQuoteForm = (presetMessage?: string) => {
    if (presetMessage) {
      setHeroMessage(presetMessage);
    }
    const formContainer = document.getElementById("hero-quote-form");
    if (formContainer) {
      formContainer.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => {
      const nameInput = document.getElementById("hero-quote-form-name");
      nameInput?.focus({ preventScroll: true });
    }, 300);
  };

  const scrollToInspectionForm = (presetMessage?: string) => {
    setContactMessage(
      presetMessage ?? "I would like to schedule a complimentary drone & attic roof inspection."
    );
    const contactSection = document.getElementById("contact-inspection-form");
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    setTimeout(() => {
      const nameInput = document.getElementById("contact-inspection-form-name");
      nameInput?.focus({ preventScroll: true });
    }, 300);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <SiteHeader onSelectQuote={focusHeroQuoteForm} />

      <main className="flex-1">
        <HeroSection
          heroMessage={heroMessage}
          onHeroMessageChange={setHeroMessage}
          onFocusHeroForm={() => focusHeroQuoteForm()}
          onScheduleInspection={() => scrollToInspectionForm()}
        />

        <TrustSection />

        <ServicesSection
          onBookService={(serviceTitle) =>
            focusHeroQuoteForm(`I would like to book an estimate for: ${serviceTitle}.`)
          }
          onScheduleInspection={() => scrollToInspectionForm()}
        />

        <WhyChooseUsSection
          onBookNow={() =>
            scrollToInspectionForm("I would like to book an 8-point roof audit and written quote.")
          }
        />

        <ProjectsSection
          onRequestQuote={(msg) => focusHeroQuoteForm(msg)}
        />

        <TestimonialsSection
          onContactClick={() =>
            scrollToInspectionForm("I would like to speak with your estimating team about my roof.")
          }
        />

        <ContactSection
          contactMessage={contactMessage}
          onContactMessageChange={setContactMessage}
        />
      </main>

      <SiteFooter onSelectQuote={focusHeroQuoteForm} />
    </div>
  );
}

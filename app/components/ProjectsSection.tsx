"use client";

import Image from "next/image";
import { useState } from "react";
import { COMPANY_INFO, PROJECTS, type ProjectCaseStudy } from "../data/roofingData";
import { DetailModal } from "./DetailModal";
import { ArrowRightIcon, CheckCircleIcon, PhoneIcon } from "./Icons";

interface ProjectsSectionProps {
  onRequestQuote: (presetMessage?: string) => void;
}

type CategoryFilter = "All" | "Residential" | "Metal" | "Commercial";

export function ProjectsSection({ onRequestQuote }: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const visibleProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  return (
    <section
      id="projects"
      className="relative py-16 sm:py-24 bg-gradient-to-b from-emerald-50/70 via-white to-slate-50/70 overflow-hidden"
    >
      <div
        className="pointer-events-none absolute top-24 left-0 h-72 w-72 rounded-full bg-green-200/40 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center rounded-full bg-emerald-100 px-3.5 py-1 text-xs font-bold tracking-wide text-emerald-900">
              Proven Installations &amp; Results
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-950">
              Recent Projects Across Greater Portland
            </h2>
            <p className="text-base sm:text-lg text-slate-600">
              Explore documented roof transformations, thermal efficiency gains, and completed
              architectural builds from neighborhoods across Oregon.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2" role="tablist" aria-label="Filter projects by category">
            {(["All", "Residential", "Metal", "Commercial"] as CategoryFilter[]).map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                onClick={() => setActiveCategory(category)}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition cursor-pointer ${
                  activeCategory === category
                    ? "bg-emerald-900 text-white shadow-sm"
                    : "bg-white text-slate-700 border border-slate-200 hover:border-emerald-700/30 hover:text-emerald-900"
                }`}
              >
                {category === "All" ? "View Projects" : category}
              </button>
            ))}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
          {visibleProjects.map((project, idx) => (
            <article
              key={project.id}
              className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-emerald-900/10 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-emerald-950/5"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-emerald-950">
                  <Image
                    src={project.image}
                    alt={project.imageAlt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3.5 left-3.5 flex items-center gap-2">
                    <span className="rounded-full bg-emerald-950/85 backdrop-blur-sm px-3 py-1 text-xs font-semibold text-white">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-emerald-950">
                      {project.location}
                    </span>
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <p className="text-xs font-semibold text-emerald-700">{project.system}</p>
                    <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
                      {project.title}
                    </h3>
                  </div>

                  {/* Before / After Results */}
                  <div className="space-y-2 rounded-2xl bg-slate-50 p-3.5 text-xs border border-slate-100">
                    <p className="text-slate-600">
                      <span className="font-bold text-slate-800">Challenge:</span> {project.beforeIssue}
                    </p>
                    <p className="text-emerald-900">
                      <span className="font-bold">Result:</span> {project.afterResult}
                    </p>
                  </div>

                  {/* Measurable Metrics */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    {project.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="rounded-xl bg-emerald-50/70 px-2.5 py-2 text-center border border-emerald-900/10"
                      >
                        <p className="text-sm font-extrabold text-emerald-900">{metric.value}</p>
                        <p className="text-[11px] font-medium text-slate-600">{metric.label}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Non-conversion action links/buttons */}
              <div className="px-6 pb-6 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-800 transition hover:text-emerald-950 cursor-pointer"
                >
                  <span>{idx === 0 ? "See Results" : idx === 1 ? "Read More" : "Learn More"}</span>
                  <ArrowRightIcon className="h-4 w-4" />
                </button>

                <span className="text-xs font-medium text-slate-500">
                  {project.area} · {project.duration}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* Mid-page Conversion Banner */}
        <div className="mt-12 relative overflow-hidden rounded-3xl bg-gradient-to-r from-emerald-950 via-emerald-900 to-green-800 p-7 sm:p-10 text-white shadow-xl">
          <div className="pointer-events-none absolute inset-0 bg-roof-diagonal" aria-hidden="true" />
          <div className="relative flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div className="max-w-2xl space-y-2">
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
                Want Results Like These for Your Roof?
              </h3>
              <p className="text-sm sm:text-base text-emerald-100/90">
                Book a complimentary drone &amp; attic inspection and receive an itemized replacement or
                repair quote with transparent material options.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => onRequestQuote("I saw your recent roof projects and would like a free quote.")}
                className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-md transition hover:bg-emerald-50 cursor-pointer"
              >
                Get a Free Quote
              </button>

              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-emerald-800/70 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-800"
              >
                <PhoneIcon className="h-4 w-4 text-green-300" />
                <span>Call Now</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Project Case Study Modal */}
      <DetailModal
        open={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        title={selectedProject?.title ?? ""}
        subtitle={selectedProject ? `${selectedProject.category} · ${selectedProject.location}` : undefined}
      >
        {selectedProject && (
          <div className="space-y-5">
            <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl">
              <Image
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 640px"
                className="object-cover"
              />
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600">
              {selectedProject.summary}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Before</p>
                <p className="mt-1 text-sm text-slate-700">{selectedProject.beforeIssue}</p>
              </div>
              <div className="rounded-2xl bg-emerald-50 border border-emerald-900/10 p-4">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">After</p>
                <p className="mt-1 text-sm text-emerald-950">{selectedProject.afterResult}</p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-slate-600">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 font-semibold text-emerald-900">
                <CheckCircleIcon className="h-3.5 w-3.5 text-emerald-700" />
                System: {selectedProject.system}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1 font-semibold text-slate-800">
                Area: {selectedProject.area}
              </span>
            </div>

            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const title = selectedProject.title;
                  setSelectedProject(null);
                  onRequestQuote(`I'm interested in a roof similar to: ${title}`);
                }}
                className="rounded-xl bg-gradient-to-r from-emerald-800 to-green-600 px-5 py-2.5 text-sm font-semibold text-white shadow-md hover:brightness-110 cursor-pointer"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </DetailModal>
    </section>
  );
}

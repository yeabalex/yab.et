"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import NavOverlay, { type NavSection } from "./components/NavOverlay";
import Footer from "./components/Footer";
import {
  DEVELOPER,
  PROJECTS,
  EXPERIENCE,
  EDUCATION,
  CERTIFICATIONS,
  STACK_GROUPS,
  type ProjectCategory,
} from "./data/projects";

const CATEGORIES: ("all" | ProjectCategory)[] = [
  "all",
  "Full-Stack",
  "AI / ML",
  "Cloud / AWS",
  "Mobile",
];

const MARQUEE_STACK = [
  "Next.js",
  "NestJS",
  "FastAPI",
  "TypeScript",
  "Python",
  "PostgreSQL",
  "Neo4j",
  "Redis",
  "AWS",
  "Terraform",
  "Docker",
  "LangChain",
  "React Native",
  "Stripe",
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "all" | ProjectCategory
  >("all");
  const [eatTime, setEatTime] = useState("12:00");
  const [activeSection, setActiveSection] = useState<NavSection>("work");

  const sectionRefs = useRef<Record<NavSection, HTMLElement | null>>({
    work: null,
    experience: null,
    stack: null,
    contact: null,
  });

  useEffect(() => {
    const updateClock = () => {
      const formatted = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Africa/Addis_Ababa",
        hour: "2-digit",
        minute: "2-digit",
      }).format(new Date());
      setEatTime(formatted);
    };
    updateClock();
    const id = setInterval(updateClock, 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id") as NavSection | null;
            if (id) setActiveSection(id);
          }
        });
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.01,
      }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const filteredProjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter((project) => {
      const matchesCategory =
        selectedCategory === "all" ||
        project.categories.includes(selectedCategory);
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.role.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q)) ||
        project.year.includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [searchQuery, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F2ECE1] flex flex-col justify-between">
      <NavOverlay activeSection={activeSection} />

      <main className="flex-1">
        {/* =========================================================
            DEV INTRO — CUT FULL-BLEED PORTRAIT HERO, KEPT SPATIAL DESIGN
        ========================================================= */}
        <section className="px-5 sm:px-12 pt-24 sm:pt-36 pb-12 sm:pb-24 max-w-6xl mx-auto">
          <div className="animate-fade-up flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#F2ECE1]/45">
            <span className="inline-flex items-center gap-2 text-[#F2ECE1]/75">
              <span className="w-1.5 h-1.5 rounded-full bg-[#D97742] animate-pulse" />
              {DEVELOPER.name}
            </span>
            <span>{DEVELOPER.location}</span>
            <span>{eatTime} EAT</span>
            <span className="text-[#D97742]">open to engineering</span>
          </div>

          <h1 className="animate-fade-up delay-100 mt-7 sm:mt-10 font-display font-extrabold text-[clamp(2.5rem,11.5vw,5.5rem)] leading-[0.94] tracking-tight text-[#F2ECE1]">
            full-stack{" "}
            <span className="font-serif italic font-normal text-[#D97742]">
              systems,
            </span>
            <span className="block mt-1.5 sm:mt-2">
              cloud{" "}
              <span className="font-serif italic font-normal text-[#F2ECE1]/85">
                &amp; production ai.
              </span>
            </span>
          </h1>

          <p className="animate-fade-up delay-200 mt-5 sm:mt-8 text-base sm:text-lg font-light text-[#F2ECE1]/60 max-w-2xl leading-relaxed">
            Software engineer architecting scalable fullstack Agentic platforms,
            Terraform-provisioned AWS infrastructure, and RAG / multimodal AI
            pipelines.
          </p>

          {/* Bare Floating Dev Links — No Boxes, No Buttons */}
          <div className="animate-fade-up delay-300 mt-8 sm:mt-12 flex flex-col items-start sm:flex-row sm:items-center sm:justify-between gap-5 sm:gap-4">
            <div className="flex flex-wrap gap-x-5 sm:gap-x-6 gap-y-2 text-xs sm:text-sm font-light tracking-wide text-[#F2ECE1]/70">
              {DEVELOPER.socials.map((s) => (
                <a
                  key={s.name}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-1 hover:text-[#F2ECE1] hover:font-serif hover:italic transition-all"
                >
                  {s.name.toLowerCase()}
                </a>
              ))}
              <a
                href={`mailto:${DEVELOPER.email}`}
                className="py-1 hover:text-[#D97742] hover:font-serif hover:italic transition-all"
              >
                email
              </a>
            </div>

            <a
              href="#work"
              className="py-1 font-serif italic text-lg sm:text-xl text-[#F2ECE1]/80 hover:text-[#D97742] transition-colors"
            >
              selected systems ({PROJECTS.length}) ↓
            </a>
          </div>

          {/* Subtle Unboxed Stack Marquee */}
          <div
            aria-hidden="true"
            className="mt-12 sm:mt-20 overflow-hidden relative border-y border-[#F2ECE1]/10 py-3 sm:py-3.5"
          >
            <div className="animate-marquee gap-6 sm:gap-8 font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#F2ECE1]/30">
              {[...MARQUEE_STACK, ...MARQUEE_STACK].map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="inline-flex items-center gap-6 sm:gap-8"
                >
                  <span>{tech}</span>
                  <span className="text-[#D97742]/50">·</span>
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* =========================================================
            STAGGERED SPATIAL SYSTEMS WITH UNBOXED SEARCH & FILTER
        ========================================================= */}
        <section
          id="work"
          ref={(el) => {
            sectionRefs.current.work = el;
          }}
          className="py-12 sm:py-24 px-5 sm:px-12 max-w-6xl mx-auto"
        >
          {/* Unboxed Search & Domain Filter — Zero Pills, Zero Borders */}
          <div className="mb-14 sm:mb-28 flex flex-col gap-6 sm:gap-7 max-w-2xl">
            <span className="font-mono text-xs uppercase tracking-widest text-[#F2ECE1]/35">
              01 — selected systems
            </span>

            <div className="relative flex items-baseline justify-between border-b border-[#F2ECE1]/15 focus-within:border-[#F2ECE1]/60 transition-colors pb-2">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="filter by stack or system..."
                aria-label="Filter projects"
                className="w-full bg-transparent border-0 text-xl sm:text-3xl md:text-4xl font-serif italic text-[#F2ECE1] placeholder:text-[#F2ECE1]/25 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="ml-3 shrink-0 py-1 text-xs font-mono uppercase tracking-widest text-[#F2ECE1]/40 hover:text-[#D97742] transition-colors cursor-pointer"
                >
                  clear
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-baseline gap-x-5 sm:gap-x-6 gap-y-2">
              {CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`py-1 text-sm sm:text-base transition-all cursor-pointer ${
                      isSelected
                        ? "font-serif italic text-lg sm:text-xl text-[#D97742]"
                        : "font-light text-[#F2ECE1]/40 hover:text-[#F2ECE1]"
                    }`}
                  >
                    {category.toLowerCase()}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className="py-12 sm:py-16 flex flex-col gap-4">
              <p className="font-serif italic text-2xl sm:text-5xl text-[#F2ECE1]/50">
                no systems match &ldquo;{searchQuery || selectedCategory}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("all");
                }}
                className="w-fit py-1 font-mono text-xs uppercase tracking-widest text-[#D97742] hover:text-[#F2ECE1] transition-colors cursor-pointer"
              >
                reset →
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-20 sm:gap-28 lg:gap-32">
              {filteredProjects.map((project, idx) => {
                const screenshots = project.screenshots ?? [];
                const isMobile = project.screenshotLayout === "mobile";
                const alignmentClass =
                  idx % 3 === 1
                    ? "sm:ml-[18%] lg:ml-[24%]"
                    : idx % 3 === 2
                    ? "sm:ml-[8%] lg:ml-[38%]"
                    : "sm:ml-0";

                return (
                  <article
                    key={project.slug}
                    className={`group flex flex-col w-full sm:w-[480px] lg:w-[580px] ${alignmentClass}`}
                  >
                    {/* Unframed Visual Preview Canvas */}
                    <Link
                      href={`/projects/${project.slug}`}
                      aria-label={`Inspect ${project.title}`}
                      className={`relative w-full ${
                        isMobile ? "aspect-[4/3] sm:aspect-video" : "aspect-video"
                      } overflow-hidden bg-[#12100E] block`}
                    >
                      {isMobile && screenshots.length > 0 ? (
                        <>
                          {/* Mobile: 2 spacious portrait screens; Tablet/Desktop: 3 screens */}
                          <div className="w-full h-full grid grid-cols-2 sm:grid-cols-3 gap-3 px-5 pt-4 sm:px-6 sm:pt-5 items-start opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700">
                            {screenshots.slice(0, 3).map((shot, sIdx) => (
                              <div
                                key={shot.src}
                                className={`w-full h-full overflow-hidden ${
                                  sIdx === 2 ? "hidden sm:block" : ""
                                }`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={shot.src}
                                  alt={shot.caption}
                                  loading="lazy"
                                  className="w-full h-auto block object-cover object-top"
                                />
                              </div>
                            ))}
                          </div>
                        </>
                      ) : screenshots[0] ? (
                        <>
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={screenshots[0].src}
                            alt={project.title}
                            loading="lazy"
                            className="w-full h-full object-cover object-top opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700"
                          />
                        </>
                      ) : null}

                      <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#0B0A09] via-[#0B0A09]/25 to-transparent opacity-90" />
                      <span className="hidden sm:inline absolute bottom-10 right-4 font-serif italic text-lg text-[#F2ECE1]/85 group-hover:text-[#D97742] transition-colors">
                        inspect architecture →
                      </span>
                    </Link>

                    {/* Title & Meta — Clean stack on mobile, overlapping edge bleed on desktop */}
                    <div className="relative z-10 flex flex-col gap-2.5 mt-4 sm:-mt-8">
                      {/* Mobile mono header line keeps index aligned cleanly */}
                      <div className="flex sm:hidden items-center justify-between font-mono text-[11px] uppercase tracking-widest text-[#F2ECE1]/45">
                        <span className="text-[#D97742]">N° {project.number}</span>
                        <span>{project.year}</span>
                      </div>

                      <div className="flex items-baseline gap-4">
                        <span className="hidden sm:inline font-mono text-xs text-[#F2ECE1]/35 group-hover:text-[#D97742] transition-colors shrink-0">
                          {project.number}
                        </span>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="text-left font-display font-bold text-2xl sm:text-5xl tracking-tight text-[#F2ECE1]/95 group-hover:font-serif group-hover:italic group-hover:font-normal hover:text-[#D97742] transition-all leading-[1.02] sm:leading-[0.95]"
                        >
                          {project.title}
                        </Link>
                      </div>

                      <p className="sm:pl-8 text-sm text-[#F2ECE1]/60 font-light leading-relaxed max-w-lg">
                        {project.summary}
                      </p>

                      <div className="sm:pl-8 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] sm:text-xs font-mono text-[#F2ECE1]/45">
                        <span>{project.role}</span>
                        <span className="text-[#F2ECE1]/65">
                          {project.stack.slice(0, 4).join(" / ")}
                        </span>
                        <span className="hidden sm:inline">{project.year}</span>
                        {project.clientWork && (
                          <span className="text-[#D97742]/90">client</span>
                        )}
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="py-0.5 text-[#F2ECE1]/75 hover:text-[#D97742] transition-colors whitespace-nowrap"
                          >
                            live ↗
                          </a>
                        )}
                      </div>

                      {/* Mobile bare italic inspect link below card */}
                      <Link
                        href={`/projects/${project.slug}`}
                        className="sm:hidden w-fit pt-0.5 font-serif italic text-base text-[#D97742]"
                      >
                        inspect architecture →
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* =========================================================
            EXPERIENCE & CREDENTIALS — UNBOXED SPATIAL TIMELINE
        ========================================================= */}
        <section
          id="experience"
          ref={(el) => {
            sectionRefs.current.experience = el;
          }}
          className="py-14 sm:py-32 px-5 sm:px-12 max-w-6xl mx-auto"
        >
          <div className="flex flex-col gap-2.5 sm:gap-3 mb-10 sm:mb-20">
            <span className="font-mono text-xs uppercase tracking-widest text-[#F2ECE1]/35">
              02 — experience &amp; credentials
            </span>
            <h2 className="font-serif italic text-3xl sm:text-6xl text-[#F2ECE1] tracking-tight leading-none">
              engineering history.
            </h2>
          </div>

          <div className="divide-y divide-[#F2ECE1]/10">
            {EXPERIENCE.map((item) => (
              <div
                key={item.period}
                className="py-6 sm:py-10 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-4 font-mono text-xs uppercase tracking-wider text-[#F2ECE1]/45">
                  <span>{item.period}</span>
                  <span className="block text-[11px] text-[#F2ECE1]/30 mt-0.5 sm:mt-1">
                    {item.location}
                  </span>
                </div>

                <div className="md:col-span-8 space-y-1.5 sm:space-y-2">
                  <h3 className="font-display font-bold text-lg sm:text-2xl tracking-tight text-[#F2ECE1]">
                    {item.role}{" "}
                    <span className="inline-block font-serif italic font-normal text-[#D97742]">
                      — {item.org}
                    </span>
                  </h3>
                  <p className="text-sm sm:text-base font-light text-[#F2ECE1]/60 leading-relaxed max-w-2xl">
                    {item.notes}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Education & Certifications — Bare Typographic Columns */}
          <div className="mt-10 sm:mt-14 pt-8 sm:pt-12 border-t border-[#F2ECE1]/10 grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-5 space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#F2ECE1]/35 block">
                education
              </span>
              <p className="font-display font-bold text-lg sm:text-xl text-[#F2ECE1]">
                {EDUCATION.degree}
              </p>
              <p className="text-sm font-light text-[#F2ECE1]/55">
                {EDUCATION.school}
              </p>
            </div>

            <div className="md:col-span-7 space-y-2">
              <span className="font-mono text-xs uppercase tracking-widest text-[#F2ECE1]/35 block">
                certifications
              </span>
              <ul className="space-y-2 text-sm sm:text-base font-light text-[#F2ECE1]/75">
                {CERTIFICATIONS.map((cert) => {
                  const words = cert.title.split(" ");
                  const lastWord = words.pop() ?? "";
                  const prefix = words.join(" ");
                  return (
                    <li key={cert.title}>
                      <a
                        href={cert.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block py-0.5 hover:text-[#D97742] hover:font-serif hover:italic transition-all"
                      >
                        {prefix ? `${prefix} ` : ""}
                        <span className="whitespace-nowrap">{lastWord} ↗</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        </section>

        {/* =========================================================
            CORE STACK — UNBOXED ARCHITECTURAL INVENTORY
        ========================================================= */}
        <section
          id="stack"
          ref={(el) => {
            sectionRefs.current.stack = el;
          }}
          className="py-12 sm:py-24 px-5 sm:px-12 max-w-6xl mx-auto"
        >
          <div className="flex flex-col gap-2.5 sm:gap-3 mb-10 sm:mb-16">
            <span className="font-mono text-xs uppercase tracking-widest text-[#F2ECE1]/35">
              03 — architecture &amp; tooling
            </span>
            <h2 className="font-serif italic text-3xl sm:text-6xl text-[#F2ECE1] tracking-tight leading-none">
              preferred stack.
            </h2>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-10 sm:gap-12">
            {STACK_GROUPS.map((group, idx) => {
              const isLast = idx === STACK_GROUPS.length - 1;
              return (
                <div
                  key={group.label}
                  className={`space-y-3 sm:space-y-4 ${
                    isLast ? "col-span-2 sm:col-span-1" : ""
                  }`}
                >
                  <span className="font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#D97742] block">
                    {group.label}
                  </span>
                  <ul
                    className={`${
                      isLast
                        ? "grid grid-cols-2 gap-x-6 gap-y-1 sm:block sm:space-y-1.5"
                        : "space-y-1 sm:space-y-1.5"
                    } text-base sm:text-xl font-light text-[#F2ECE1]/80`}
                  >
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </section>

        {/* =========================================================
            DIRECT CONTACT — BARE TYPOGRAPHY IN SPACE
        ========================================================= */}
        <section
          id="contact"
          ref={(el) => {
            sectionRefs.current.contact = el;
          }}
          className="py-16 sm:py-32 px-5 sm:px-12 max-w-6xl mx-auto"
        >
          <div className="flex flex-col gap-3 sm:gap-4">
            <span className="text-[11px] sm:text-sm font-mono tracking-widest uppercase text-[#F2ECE1]/40">
              engineering inquiries &amp; collaboration
            </span>
            <a
              href={`mailto:${DEVELOPER.email}`}
              className="font-serif italic text-[clamp(1.75rem,8vw,6rem)] tracking-tight text-[#F2ECE1] hover:text-[#D97742] transition-colors w-fit leading-[1.05]"
            >
              {DEVELOPER.email}
            </a>
            <p className="text-sm sm:text-base font-light text-[#F2ECE1]/45 max-w-md pt-1 sm:pt-2">
              for full-stack architecture, cloud infrastructure, and production
              ai systems.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

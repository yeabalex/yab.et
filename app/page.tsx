"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { getProjectBySlug } from "./data/projects";

type WorkItem = {
  id: string;
  slug: string;
  number: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  stack: string[];
  clientWork?: boolean;
  link?: string;
};

const WORKS: WorkItem[] = [
  {
    id: "01",
    slug: "zemene-tewahedo",
    number: "01",
    title: "Zemene Tewahedo Marketplace",
    role: "Full-Stack & AWS",
    year: "2026",
    clientWork: true,
    summary:
      "Online tutoring platform across 5 user roles with live Jitsi video classrooms, OCR QR onboarding, and Stripe 70/30 payout splits, deployed to AWS via Terraform and Docker.",
    stack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "AWS",
      "Terraform",
    ],
    link: "https://www.zemenetewahdo.com",
  },
  {
    id: "02",
    slug: "calidar-ai",
    number: "02",
    title: "Calidar AI — Nutrition & Fitness",
    role: "iOS & AI Backend",
    year: "2026",
    clientWork: true,
    summary:
      "iOS app using LiDAR depth sensing (~90% accuracy) and Google Gemini 2.5 to estimate meal portions and nutritional breakdowns, with RevenueCat subscription gating.",
    stack: ["React Native / iOS", "LiDAR", "Gemini 2.5", "RevenueCat", "Cloud"],
  },
  {
    id: "03",
    slug: "paza-ai",
    number: "03",
    title: "PAZA AI — Event & Ticketing Platform",
    role: "AI & Cloud",
    year: "2025",
    summary:
      "Full-stack event discovery and dynamic QR ticketing platform with automated social-media ingestion pipelines (Whisper STT + LLMs), deployed on AWS.",
    stack: ["FastAPI", "React 19", "PostgreSQL", "Redis", "AWS", "Terraform"],
    link: "https://paza-bot.netlify.app/",
  },
  {
    id: "04",
    slug: "kstm-ai",
    number: "04",
    title: "KSTM AI — Custom RAG SaaS",
    role: "AI & RAG Architecture",
    year: "2025",
    summary:
      "Subscription-based SaaS enabling users to generate custom RAG-driven large language models from PDFs, CSVs, URLs, and JSON data.",
    stack: ["LangChain", "Neo4j", "NestJS", "Python", "Redis", "AWS"],
    link: "https://kstm-ai.vercel.app/",
  },
];

const EXPERIENCE = [
  {
    period: "Mar 2026 — Present",
    role: "Freelance Full-Stack Developer",
    org: "Self-Employed",
    location: "Remote (US)",
    notes:
      "Delivering custom web and mobile applications for private clients from initial system design to AWS production deployment.",
  },
  {
    period: "Aug 2025 — Jan 2026",
    role: "AI/ML Engineer & Research Intern",
    org: "iCog Labs",
    location: "Addis Ababa, Ethiopia",
    notes:
      "Developed and deployed YOLO object detection, CNNs, RNNs, and RAG pipelines into production full-stack FastAPI and React applications.",
  },
  {
    period: "Apr 2025 — Jul 2025",
    role: "SWE Intern",
    org: "Crossroads Tech Solutions",
    location: "Addis Ababa, Ethiopia",
    notes:
      "Optimized backend systems for a high-traffic marketplace (improving API response times by 35%) and integrated Santim Pay payment gateways.",
  },
];

export default function EditorialLookbookPage() {
  const [noir, setNoir] = useState<boolean>(false);
  const [expandedWork, setExpandedWork] = useState<string>("01");
  const [activeSlideBySlug, setActiveSlideBySlug] = useState<
    Record<string, number>
  >({});
  const [eatTime, setEatTime] = useState<string>("12:00");
  const [visibleSections, setVisibleSections] = useState<
    Record<string, boolean>
  >({
    front: true,
  });

  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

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
          const id = entry.target.getAttribute("data-section-id");
          if (!id) return;
          setVisibleSections((prev) => ({
            ...prev,
            [id]: entry.isIntersecting,
          }));
        });
      },
      {
        rootMargin: "-18% 0px -18% 0px",
        threshold: 0.08,
      }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const borderClass = noir ? "border-white/20" : "border-black/20";
  const mutedText = noir ? "text-zinc-400" : "text-stone-600";
  const subtleText = noir ? "text-zinc-500" : "text-stone-500";
  const cardBg = noir ? "bg-white/[0.03]" : "bg-black/[0.025]";
  const inkHover = noir
    ? "hover:bg-[#f4f1ea] hover:text-[#0c0c0b]"
    : "hover:bg-[#121211] hover:text-[#f3efe6]";

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-500 relative ${
        noir
          ? "archival-noir text-[#f4f1ea] selection:bg-[#f4f1ea] selection:text-[#0c0c0b]"
          : "archival-light text-[#121211] selection:bg-[#121211] selection:text-[#f3efe6]"
      }`}
    >
      {/* Tactile Archival Paper Fiber Overlay */}
      <div
        aria-hidden="true"
        className={`paper-grain fixed inset-0 pointer-events-none z-50 ${
          noir
            ? "opacity-[0.05] mix-blend-screen"
            : "opacity-[0.06] mix-blend-multiply"
        }`}
      />

      {/* ==================== OUTER NEWSPAPER FRAME ==================== */}
      <div className="max-w-[1440px] mx-auto border-x border-transparent sm:border-current/20">
        {/* ==================== TOP MASTHEAD BAR ==================== */}
        <header
          className={`sticky top-0 z-30 backdrop-blur-md border-b-4 border-double ${borderClass} ${
            noir ? "bg-[#0c0c0b]/90" : "bg-[#f2ede2]/90"
          }`}
        >
          <div className="grid grid-cols-2 md:grid-cols-12 items-center text-[11px] font-mono uppercase tracking-[0.14em]">
            <div
              className={`col-span-1 md:col-span-3 px-5 py-3.5 border-r ${borderClass} flex items-center`}
            >
              <a
                href="#front"
                className="font-headline text-sm font-bold tracking-[0.18em] hover:opacity-75 transition-opacity"
              >
                THE YAB.ET
              </a>
            </div>

            <div
              className={`hidden md:flex md:col-span-4 px-5 py-3.5 border-r ${borderClass} items-center justify-between ${mutedText}`}
            >
              <span>ADDIS ABABA, ET</span>
              <span>{eatTime} EAT</span>
            </div>

            <nav
              className={`hidden md:flex md:col-span-3 px-5 py-3.5 border-r ${borderClass} items-center justify-around`}
            >
              <a href="#works" className="hover:underline underline-offset-4">
                Index
              </a>
              <a href="#cv" className="hover:underline underline-offset-4">
                Vitae
              </a>
              <a href="#contact" className="hover:underline underline-offset-4">
                Contact
              </a>
            </nav>

            <div className="col-span-1 md:col-span-2 px-5 py-2.5 flex items-center justify-end">
              <button
                onClick={() => setNoir((prev) => !prev)}
                aria-label="Toggle theme"
                className={`p-2 border ${borderClass} cursor-pointer transition-colors hover:opacity-75`}
              >
                {noir ? (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="4" />
                    <path d="M12 2v2" />
                    <path d="M12 20v2" />
                    <path d="m4.93 4.93 1.41 1.41" />
                    <path d="m17.66 17.66 1.41 1.41" />
                    <path d="M2 12h2" />
                    <path d="M20 12h2" />
                    <path d="m6.34 17.66-1.41 1.41" />
                    <path d="m19.07 4.93-1.41 1.41" />
                  </svg>
                ) : (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="15"
                    height="15"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </header>

        {/* ==================== SPREAD 01: FRONT PAGE ==================== */}
        <section
          id="front"
          data-section-id="front"
          ref={(el) => {
            sectionRefs.current.front = el;
          }}
          className={`spread-reveal ${
            visibleSections.front ? "is-visible" : ""
          } min-h-[calc(100vh-53px)] p-6 sm:p-12 lg:p-16 border-b ${borderClass} flex flex-col justify-between`}
        >
          <div className="spread-child-1">
            <div className="pb-3 flex items-center font-mono text-[11px] uppercase tracking-[0.18em]">
              <span className={mutedText}>
                FULL-STACK SOFTWARE ENGINEER · AWS CLOUD · AI/ML
              </span>
            </div>
            <div className={`ink-rule-draw border-b ${borderClass}`} />
          </div>

          <div className="spread-child-2 my-14 sm:my-20">
            <h1 className="font-headline text-5xl sm:text-7xl xl:text-[6.25rem] tracking-tight leading-[0.94]">
              YEABSIRA A.
              <span className="block italic font-normal text-4xl sm:text-6xl xl:text-[4.75rem] mt-2 tracking-normal">
                Systems &amp; Intelligence.
              </span>
            </h1>
          </div>

          {/* Broadsheet Two-Column Lead Copy + Table of Contents */}
          <div
            className={`spread-child-3 pt-8 border-t-2 border-double ${borderClass} grid grid-cols-1 md:grid-cols-12 gap-8 items-center`}
          >
            <div className="md:col-span-8 max-w-2xl">
              <p className="text-base sm:text-[18px] leading-[1.65] text-justify">
                <span className="font-headline text-5xl float-left leading-[0.82] pr-3 pt-1">
                  F
                </span>
                ull-stack software engineer specializing in scalable web and
                mobile architectures, AWS cloud infrastructure, and production
                AI/ML systems.
              </p>
            </div>

            <div
              className={`md:col-span-4 md:border-l ${borderClass} md:pl-8`}
            >
              <ul className="space-y-1.5 font-mono text-xs">
                <li className="flex justify-between">
                  <a href="#works" className="hover:underline">
                    I. Selected Works
                  </a>
                  <span className={subtleText}>P. 01</span>
                </li>
                <li className="flex justify-between">
                  <a href="#cv" className="hover:underline">
                    II. Experience &amp; CV
                  </a>
                  <span className={subtleText}>P. 02</span>
                </li>
                <li className="flex justify-between">
                  <a href="#contact" className="hover:underline">
                    III. Contact
                  </a>
                  <span className={subtleText}>P. 03</span>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* ==================== SPREAD 02: SELECTED WORKS ==================== */}
        <section
          id="works"
          data-section-id="works"
          ref={(el) => {
            sectionRefs.current.works = el;
          }}
          className={`spread-reveal ${
            visibleSections.works ? "is-visible" : ""
          } min-h-[calc(100vh-53px)] border-b ${borderClass} flex flex-col justify-between`}
        >
          <div className="spread-child-1">
            <div className="px-6 sm:px-12 py-7 flex items-baseline justify-between">
              <div className="flex items-baseline gap-4">
                <span className="font-mono text-xs uppercase tracking-[0.18em] opacity-60">
                  SECTION I
                </span>
                <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight">
                  Selected <span className="italic font-normal">Works</span>
                </h2>
              </div>
              <span className={`font-mono text-xs ${mutedText}`}>01 — 04</span>
            </div>
            <div
              className={`ink-rule-draw border-b-2 border-double ${borderClass}`}
            />
          </div>

          <div className={`divide-y ${borderClass} my-auto`}>
            {WORKS.map((work, idx) => {
              const isOpen = expandedWork === work.id;
              const detailData = getProjectBySlug(work.slug);
              const screenshots = detailData?.screenshots ?? [];
              const isMobileLayout = detailData?.screenshotLayout === "mobile";
              const activeSlide = activeSlideBySlug[work.slug] ?? 0;

              return (
                <div
                  key={work.id}
                  className="stagger-item transition-colors"
                  style={{ transitionDelay: `${idx * 110 + 180}ms` }}
                >
                  <button
                    onClick={() => setExpandedWork(isOpen ? "" : work.id)}
                    className={`w-full px-6 sm:px-12 py-6 text-left grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline cursor-pointer transition-colors ${
                      isOpen ? cardBg : "hover:bg-current/[0.02]"
                    }`}
                  >
                    <div className="md:col-span-1 font-mono text-xs opacity-60">
                      N° {work.number}
                    </div>
                    <div className="md:col-span-6 flex flex-wrap items-center gap-3">
                      <h3 className="font-headline text-2xl sm:text-[28px] font-bold tracking-tight">
                        {work.title}
                      </h3>
                      {work.clientWork && (
                        <span
                          className={`px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.16em] border ${borderClass}`}
                        >
                          Client
                        </span>
                      )}
                    </div>
                    <div
                      className={`md:col-span-3 font-mono text-xs uppercase tracking-wider ${mutedText}`}
                    >
                      {work.role}
                    </div>
                    <div className="md:col-span-1 font-mono text-xs opacity-60">
                      {work.year}
                    </div>
                    <div className="md:col-span-1 font-mono text-sm text-right">
                      {isOpen ? "−" : "+"}
                    </div>
                  </button>

                  {isOpen && (
                    <div
                      className={`px-6 sm:px-12 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${cardBg}`}
                    >
                      <div className="lg:col-start-2 lg:col-span-5 space-y-4">
                        <p
                          className={`text-base sm:text-[17px] leading-relaxed ${mutedText}`}
                        >
                          {work.summary}
                        </p>

                        <div className="flex flex-wrap gap-2">
                          {work.stack.map((tech) => (
                            <span
                              key={tech}
                              className={`px-2.5 py-1 text-[11px] font-mono border ${borderClass}`}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-4 pt-2">
                          <Link
                            href={`/projects/${work.slug}`}
                            className={`inline-block px-4 py-2 font-mono text-xs uppercase tracking-[0.14em] border ${borderClass} font-bold transition-colors ${inkHover}`}
                          >
                            Architecture &amp; Details →
                          </Link>
                          {work.link && (
                            <a
                              href={work.link}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-block font-mono text-xs uppercase tracking-wider underline underline-offset-4 hover:opacity-70"
                            >
                              Live Project ↗
                            </a>
                          )}
                        </div>
                      </div>

                      {screenshots.length > 0 && (
                        <div className="lg:col-span-6 space-y-3">
                          {isMobileLayout ? (
                            <Link
                              href={`/projects/${work.slug}`}
                              className="group/preview block space-y-2"
                            >
                              <div className="grid grid-cols-3 gap-3">
                                {screenshots.slice(0, 3).map((shot) => (
                                  <div
                                    key={shot.src}
                                    className={`overflow-hidden border ${borderClass}`}
                                  >
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img
                                      src={shot.src}
                                      alt={shot.caption}
                                      className="w-full h-auto block grayscale-[40%] group-hover/preview:grayscale-0 transition-all duration-500"
                                      loading="lazy"
                                    />
                                  </div>
                                ))}
                              </div>
                            </Link>
                          ) : (
                            <div className="space-y-2.5">
                              <Link
                                href={`/projects/${work.slug}`}
                                className={`group/plate block overflow-hidden border ${borderClass}`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={
                                    screenshots[activeSlide]?.src ??
                                    screenshots[0].src
                                  }
                                  alt={
                                    screenshots[activeSlide]?.caption ??
                                    work.title
                                  }
                                  className="w-full h-auto block grayscale-[40%] group-hover/plate:grayscale-0 transition-all duration-500"
                                  loading="lazy"
                                />
                              </Link>

                              {screenshots.length > 1 && (
                                <div className="flex items-center gap-2 font-mono text-[10px]">
                                  {screenshots.map((shot, sIdx) => {
                                    const selected = sIdx === activeSlide;
                                    return (
                                      <button
                                        key={shot.src}
                                        type="button"
                                        onClick={() =>
                                          setActiveSlideBySlug((prev) => ({
                                            ...prev,
                                            [work.slug]: sIdx,
                                          }))
                                        }
                                        className={`px-2 py-0.5 border ${borderClass} cursor-pointer transition-colors ${
                                          selected
                                            ? noir
                                              ? "bg-[#f4f1ea] text-[#0c0c0b] font-bold"
                                            : "bg-[#121211] text-[#f3efe6] font-bold"
                                            : "opacity-65 hover:opacity-100"
                                        }`}
                                      >
                                        0{sIdx + 1}
                                      </button>
                                    );
                                  })}
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>

        {/* ==================== SPREAD 03: EXPERIENCE & EDUCATION ==================== */}
        <section
          id="cv"
          data-section-id="cv"
          ref={(el) => {
            sectionRefs.current.cv = el;
          }}
          className={`spread-reveal ${
            visibleSections.cv ? "is-visible" : ""
          } min-h-[calc(100vh-53px)] border-b ${borderClass} grid grid-cols-1 lg:grid-cols-12`}
        >
          <div
            className={`spread-child-1 lg:col-span-4 p-6 sm:p-12 border-b lg:border-b-0 lg:border-r ${borderClass} flex flex-col justify-between`}
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.18em] opacity-60 block">
                SECTION II
              </span>
              <h2 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight mt-2">
                Curriculum <span className="italic font-normal">Vitae</span>
              </h2>
            </div>

            <div className="mt-8 pt-6 border-t border-current/15 space-y-6">
              <div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-widest block ${subtleText}`}
                >
                  EDUCATION
                </span>
                <span className="font-headline text-xl font-bold block mt-1">
                  B.Sc. in Software Engineering
                </span>
                <span className={`text-sm ${mutedText}`}>
                  HiLCoE School of Computer Science &amp; Technology
                </span>
              </div>

              <div>
                <span
                  className={`font-mono text-[10px] uppercase tracking-widest block ${subtleText}`}
                >
                  CERTIFICATIONS
                </span>
                <ul className="mt-1 space-y-1 text-sm">
                  <li>
                    <a
                      href="https://www.credly.com/badges/ab91685e-9207-4256-bbb8-a768cd163081/public_url"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4"
                    >
                      AWS Certified Cloud Practitioner ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://coursera.org/share/54fe6a002f2a244446684fdff02abc06"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:underline underline-offset-4"
                    >
                      Advanced Learning Algorithms — DeepLearning.AI ↗
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div
            className={`lg:col-span-8 divide-y ${borderClass} flex flex-col justify-center`}
          >
            {EXPERIENCE.map((item, idx) => (
              <div
                key={item.period}
                className="stagger-item p-6 sm:p-10 grid grid-cols-1 sm:grid-cols-12 gap-4 items-baseline"
                style={{ transitionDelay: `${idx * 130 + 180}ms` }}
              >
                <div
                  className={`sm:col-span-4 font-mono text-xs uppercase tracking-wider ${mutedText}`}
                >
                  {item.period}
                  <span className="block text-[11px] opacity-70 mt-0.5">
                    {item.location}
                  </span>
                </div>

                <div className="sm:col-span-8 space-y-1">
                  <h3 className="font-headline text-xl sm:text-2xl font-bold tracking-tight">
                    {item.role}{" "}
                    <span className="italic font-normal opacity-80">
                      — {item.org}
                    </span>
                  </h3>
                  <p className={`text-base ${mutedText}`}>{item.notes}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ==================== COLOPHON / FOOTER ==================== */}
        <footer
          id="contact"
          data-section-id="contact"
          ref={(el) => {
            sectionRefs.current.contact = el;
          }}
          className={`spread-reveal ${
            visibleSections.contact ? "is-visible" : ""
          } min-h-[calc(100vh-53px)] p-6 sm:p-12 lg:p-16 flex flex-col justify-center`}
        >
          <div className="spread-child-2 grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8">
              <span className="font-mono text-xs uppercase tracking-[0.18em] opacity-60 block mb-3">
                III / COLOPHON
              </span>
              <h2 className="font-headline text-4xl sm:text-6xl font-bold tracking-tight leading-none">
                Direct{" "}
                <span className="italic font-normal">Correspondence.</span>
              </h2>
              <div className="mt-6">
                <a
                  href="mailto:yeabalex18@gmail.com"
                  className="inline-block text-xl sm:text-2xl font-mono underline underline-offset-8 hover:opacity-70 transition-opacity"
                >
                  yeabalex18@gmail.com ↗
                </a>
              </div>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col justify-between gap-4 font-mono text-xs uppercase tracking-widest lg:text-right">
              <div className="space-y-2">
                <a
                  href="https://github.com/yeabalex"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:underline"
                >
                  GitHub (@yeabalex) ↗
                </a>
                <a
                  href="https://www.linkedin.com/in/yeabsiralex/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:underline"
                >
                  LinkedIn ↗
                </a>
                <a
                  href="/yeabsira-resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block hover:underline"
                >
                  Resume PDF ↗
                </a>
              </div>

              <div className={`text-[10px] ${subtleText}`}>
                © {new Date().getFullYear()} YEABSIRA A. · YAB.ET
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { PROJECTS, type ProjectData } from "../../data/projects";
import { EditorialBackground } from "../../components/EditorialBackground";

export default function ProjectDetailClient({
  project,
}: {
  project: ProjectData;
}) {
  const [noir, setNoir] = useState<boolean>(false);
  const [activePlate, setActivePlate] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const screenshots = project.screenshots ?? [];
  const isMobile = project.screenshotLayout === "mobile";

  const borderClass = noir ? "border-white/20" : "border-black/20";
  const mutedText = noir ? "text-zinc-400" : "text-stone-600";
  const subtleText = noir ? "text-zinc-500" : "text-stone-500";
  const inkHover = noir
    ? "hover:bg-[#f4f1ea] hover:text-[#0c0c0b]"
    : "hover:bg-[#121211] hover:text-[#f3efe6]";

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  const handlePrevLightbox = useCallback(() => {
    if (screenshots.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + screenshots.length) % screenshots.length
    );
  }, [screenshots.length]);

  const handleNextLightbox = useCallback(() => {
    if (screenshots.length === 0) return;
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % screenshots.length
    );
  }, [screenshots.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrevLightbox();
      if (e.key === "ArrowRight") handleNextLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, handlePrevLightbox, handleNextLightbox]);

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-500 flex flex-col justify-between relative ${
        noir
          ? "archival-noir text-[#f4f1ea] selection:bg-[#f4f1ea] selection:text-[#0c0c0b]"
          : "archival-light text-[#121211] selection:bg-[#121211] selection:text-[#f3efe6]"
      }`}
    >
      {/* Architectural & Geometric Background Shapes */}
      <EditorialBackground noir={noir} />

      {/* Tactile Archival Paper Fiber Overlay */}
      <div
        aria-hidden="true"
        className={`paper-grain fixed inset-0 pointer-events-none z-40 ${
          noir ? "opacity-[0.045] mix-blend-screen" : "opacity-[0.055] mix-blend-multiply"
        }`}
      />

      <div className="relative z-10 max-w-4xl w-full mx-auto px-6 sm:px-12 py-8 sm:py-12 flex-1 flex flex-col justify-between">
        {/* Top Bar */}
        <header
          className={`pb-6 border-b-2 border-double ${borderClass} flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]`}
        >
          <Link
            href="/#works"
            className="hover:underline underline-offset-4 flex items-center gap-2 font-bold transition-transform hover:-translate-x-0.5"
          >
            <span>←</span>
            <span>THE YAB.ET</span>
          </Link>

          <button
            onClick={() => setNoir((prev) => !prev)}
            aria-label="Toggle theme"
            className={`p-2 border ${borderClass} cursor-pointer transition-colors duration-200 ${inkHover}`}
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
        </header>

        {/* Main Content: Project Title + Brief Architecture Description + Interactive Plates */}
        <main className="my-14 sm:my-20 space-y-8">
          <div className="reveal-1 space-y-4">
            <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em]">
              <span className={subtleText}>N° {project.number}</span>
              {project.clientWork && (
                <span className={`px-2 py-0.5 text-[10px] border ${borderClass}`}>
                  Client
                </span>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`ml-auto px-3 py-1 border ${borderClass} transition-colors duration-200 ${inkHover}`}
                >
                  Live Project ↗
                </a>
              )}
            </div>

            <h1 className="font-headline text-4xl sm:text-6xl font-bold tracking-tight leading-tight">
              {project.title}
            </h1>
          </div>

          <div className={`reveal-2 pt-8 border-t ${borderClass} space-y-4`}>
            <h2
              className={`font-mono text-xs uppercase tracking-[0.18em] ${subtleText}`}
            >
              Architecture &amp; System Design
            </h2>
            <p
              className={`text-lg sm:text-xl leading-relaxed ${mutedText} max-w-3xl`}
            >
              {project.architecture}
            </p>
          </div>

          <div className="reveal-2 flex flex-wrap gap-2 pt-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`px-2.5 py-1 text-xs font-mono border ${borderClass}`}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Interactive Screenshot Plates */}
          {screenshots.length > 0 && (
            <div className={`reveal-3 pt-10 border-t ${borderClass} space-y-6`}>
              {isMobile ? (
                /* Mobile Portrait Showcase Grid with Lightbox Zoom */
                <div className="space-y-4">
                  <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]">
                    <span className={subtleText}>
                      INTERFACE PLATES (01 — 0{screenshots.length})
                    </span>
                    <span className={subtleText}>CLICK ANY PLATE TO ZOOM</span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                    {screenshots.map((shot, idx) => (
                      <figure key={shot.src} className="space-y-2.5">
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(idx)}
                          className={`group relative w-full text-left overflow-hidden border ${borderClass} cursor-zoom-in transition-transform duration-300 hover:-translate-y-1`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={shot.src}
                            alt={`${project.title} — ${shot.caption}`}
                            className="w-full h-auto block grayscale-[35%] group-hover:grayscale-0 transition-all duration-500"
                            loading="lazy"
                          />
                          <span
                            className={`absolute bottom-2 right-2 px-2 py-0.5 font-mono text-[10px] uppercase tracking-widest border ${borderClass} opacity-0 group-hover:opacity-100 transition-opacity ${
                              noir
                                ? "bg-[#0c0c0b]/90 text-[#f4f1ea]"
                                : "bg-[#f3efe6]/90 text-[#121211]"
                            }`}
                          >
                            Zoom ↗
                          </span>
                        </button>
                        <figcaption
                          className={`font-mono text-xs uppercase tracking-[0.14em] ${subtleText}`}
                        >
                          {shot.caption}
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              ) : (
                /* Desktop Interactive Plate Switcher + Thumbnail Filmstrip */
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.16em]">
                    <span className={subtleText}>
                      FIG. 0{activePlate + 1} OF 0{screenshots.length} —{" "}
                      {screenshots[activePlate]?.caption}
                    </span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() =>
                          setActivePlate(
                            (prev) =>
                              (prev - 1 + screenshots.length) %
                              screenshots.length
                          )
                        }
                        className={`px-2.5 py-1 border ${borderClass} cursor-pointer transition-colors ${inkHover}`}
                      >
                        ← Prev
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setActivePlate(
                            (prev) => (prev + 1) % screenshots.length
                          )
                        }
                        className={`px-2.5 py-1 border ${borderClass} cursor-pointer transition-colors ${inkHover}`}
                      >
                        Next →
                      </button>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(activePlate)}
                        className={`px-2.5 py-1 border ${borderClass} cursor-pointer transition-colors ${inkHover}`}
                      >
                        Zoom ↗
                      </button>
                    </div>
                  </div>

                  {/* Primary Active Plate Stage */}
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(activePlate)}
                    className={`group relative w-full block overflow-hidden border ${borderClass} cursor-zoom-in`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={screenshots[activePlate]?.src}
                      alt={`${project.title} — ${screenshots[activePlate]?.caption}`}
                      className="w-full h-auto block grayscale-[25%] group-hover:grayscale-0 transition-all duration-500"
                    />
                    <span
                      className={`absolute bottom-3 right-3 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest border ${borderClass} opacity-0 group-hover:opacity-100 transition-opacity ${
                        noir
                          ? "bg-[#0c0c0b]/90 text-[#f4f1ea]"
                          : "bg-[#f3efe6]/90 text-[#121211]"
                      }`}
                    >
                      Click to Expand Plate ↗
                    </span>
                  </button>

                  {/* Thumbnail Filmstrip */}
                  {screenshots.length > 1 && (
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 pt-1">
                      {screenshots.map((shot, idx) => {
                        const isSelected = idx === activePlate;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setActivePlate(idx)}
                            className={`group text-left border ${borderClass} overflow-hidden cursor-pointer transition-all ${
                              isSelected
                                ? "ring-2 ring-current opacity-100"
                                : "opacity-55 hover:opacity-100"
                            }`}
                          >
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img
                              src={shot.src}
                              alt={shot.caption}
                              className="w-full h-auto block grayscale group-hover:grayscale-0 transition-all"
                              loading="lazy"
                            />
                            <div
                              className={`px-2 py-1 font-mono text-[10px] truncate border-t ${borderClass}`}
                            >
                              0{idx + 1}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </main>

        {/* Simple Prev / Next Footer */}
        <footer
          className={`pt-6 border-t ${borderClass} flex items-center justify-between font-mono text-xs uppercase tracking-widest`}
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="hover:underline underline-offset-4 transition-transform hover:-translate-x-0.5"
          >
            ← {prevProject.title}
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="hover:underline underline-offset-4 text-right transition-transform hover:translate-x-0.5"
          >
            {nextProject.title} →
          </Link>
        </footer>
      </div>

      {/* ==================== FULL-SCREEN EDITORIAL LIGHTBOX ==================== */}
      {lightboxIndex !== null && screenshots[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
          className={`fixed inset-0 z-50 flex flex-col justify-between p-4 sm:p-8 backdrop-blur-md ${
            noir ? "bg-[#0c0c0b]/95 text-[#f4f1ea]" : "bg-[#f3efe6]/95 text-[#121211]"
          }`}
        >
          {/* Lightbox Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className={`pb-4 border-b ${borderClass} flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]`}
          >
            <span>
              PLATE 0{lightboxIndex + 1} OF 0{screenshots.length} —{" "}
              {screenshots[lightboxIndex].caption}
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className={`px-3 py-1 border ${borderClass} cursor-pointer transition-colors ${inkHover}`}
            >
              ESC / CLOSE ✕
            </button>
          </div>

          {/* Lightbox Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center my-4 overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={screenshots[lightboxIndex].src}
              alt={screenshots[lightboxIndex].caption}
              className={`max-h-[78vh] max-w-full w-auto h-auto object-contain border ${borderClass}`}
            />
          </div>

          {/* Lightbox Bottom Navigation */}
          <div
            onClick={(e) => e.stopPropagation()}
            className={`pt-4 border-t ${borderClass} flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]`}
          >
            <button
              type="button"
              onClick={handlePrevLightbox}
              className={`px-3.5 py-1.5 border ${borderClass} cursor-pointer transition-colors ${inkHover}`}
            >
              ← Previous Plate
            </button>
            <span className={`hidden sm:inline ${subtleText}`}>
              USE ← / → ARROW KEYS TO NAVIGATE
            </span>
            <button
              type="button"
              onClick={handleNextLightbox}
              className={`px-3.5 py-1.5 border ${borderClass} cursor-pointer transition-colors ${inkHover}`}
            >
              Next Plate →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

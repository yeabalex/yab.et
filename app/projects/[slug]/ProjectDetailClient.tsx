"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import NavOverlay from "../../components/NavOverlay";
import Footer from "../../components/Footer";
import { PROJECTS, type ProjectData } from "../../data/projects";

function cleanCaption(caption: string): string {
  return caption.replace(/^\d+\s*—\s*/, "");
}

export default function ProjectDetailClient({
  project,
}: {
  project: ProjectData;
}) {
  const [activePlate, setActivePlate] = useState<number>(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const screenshots = project.screenshots ?? [];
  const isMobile = project.screenshotLayout === "mobile";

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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowLeft") handlePrevLightbox();
      if (e.key === "ArrowRight") handleNextLightbox();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [lightboxIndex, handlePrevLightbox, handleNextLightbox]);

  return (
    <div className="min-h-screen bg-[#0B0A09] text-[#F2ECE1] flex flex-col justify-between">
      <NavOverlay activeSection="work" />

      <main className="px-5 sm:px-12 pt-24 sm:pt-36 pb-16 sm:pb-20 max-w-5xl w-full mx-auto flex-1 space-y-12 sm:space-y-20">
        {/* Top Metadata & Back Link */}
        <div className="animate-fade-up space-y-5 sm:space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4 font-mono text-xs uppercase tracking-[0.16em]">
            <Link
              href="/#work"
              className="py-1 text-[#F2ECE1]/60 hover:text-[#D97742] transition-colors flex items-center gap-2"
            >
              <span>←</span>
              <span>all systems</span>
            </Link>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="py-1 font-serif italic text-base sm:text-lg lowercase tracking-normal text-[#F2ECE1]/85 hover:text-[#D97742] transition-colors"
              >
                live deployment ↗
              </a>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#F2ECE1]/40 pt-2 sm:pt-4">
            <span className="text-[#D97742]">N° {project.number}</span>
            <span>{project.role}</span>
            <span>{project.year}</span>
            {project.clientWork && (
              <span className="text-[#F2ECE1]/70">client work</span>
            )}
          </div>

          <h1 className="font-display font-extrabold text-[clamp(1.75rem,7.8vw,4.5rem)] tracking-tight leading-[0.98] text-[#F2ECE1] break-words">
            {project.title}
          </h1>
        </div>

        {/* Architecture & Stack — Bare Editorial Space */}
        <div className="animate-fade-up delay-100 pt-6 sm:pt-8 border-t border-[#F2ECE1]/10 space-y-5 sm:space-y-6">
          <span className="font-mono text-xs uppercase tracking-widest text-[#F2ECE1]/35 block">
            architecture &amp; system design
          </span>

          <p className="text-base sm:text-xl font-light leading-relaxed text-[#F2ECE1]/75 max-w-3xl">
            {project.architecture}
          </p>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-1 sm:pt-2 font-mono text-[11px] sm:text-xs uppercase tracking-wider text-[#F2ECE1]/75">
            {project.stack.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </div>

        {/* Unframed Interface Plates */}
        {screenshots.length > 0 && (
          <div className="animate-fade-up delay-200 pt-8 sm:pt-10 border-t border-[#F2ECE1]/10 space-y-5 sm:space-y-6">
            {isMobile ? (
              <div className="space-y-5 sm:space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] sm:text-xs uppercase tracking-widest text-[#F2ECE1]/40">
                  <span>interface plates (01 — 0{screenshots.length})</span>
                  <span>tap any plate to expand</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-8">
                  {screenshots.map((shot, idx) => (
                    <figure key={shot.src} className="space-y-2 sm:space-y-3">
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(idx)}
                        className="group relative w-full text-left overflow-hidden bg-[#12100E] cursor-zoom-in block"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={shot.src}
                          alt={`${project.title} — ${shot.caption}`}
                          className="w-full h-auto block opacity-85 group-hover:opacity-100 group-hover:scale-[1.03] transition-all duration-700"
                          loading="lazy"
                        />
                        <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#0B0A09]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                        <span className="hidden sm:inline absolute bottom-3 right-3 font-serif italic text-sm text-[#D97742] opacity-0 group-hover:opacity-100 transition-opacity">
                          expand ↗
                        </span>
                      </button>
                      <figcaption className="font-mono text-[10px] sm:text-[11px] uppercase tracking-wider text-[#F2ECE1]/45 leading-snug">
                        {shot.caption}
                      </figcaption>
                    </figure>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-4 sm:space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 font-mono text-[11px] sm:text-xs uppercase tracking-widest">
                  <span className="text-[#F2ECE1]/45 leading-relaxed">
                    fig. 0{activePlate + 1} / 0{screenshots.length} —{" "}
                    <span className="text-[#F2ECE1]/80">
                      {cleanCaption(screenshots[activePlate]?.caption ?? "")}
                    </span>
                  </span>

                  <div className="flex items-center gap-5">
                    <button
                      type="button"
                      onClick={() =>
                        setActivePlate(
                          (prev) =>
                            (prev - 1 + screenshots.length) % screenshots.length
                        )
                      }
                      className="py-1 text-[#F2ECE1]/55 hover:text-[#D97742] transition-colors cursor-pointer"
                    >
                      ← prev
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setActivePlate((prev) => (prev + 1) % screenshots.length)
                      }
                      className="py-1 text-[#F2ECE1]/55 hover:text-[#D97742] transition-colors cursor-pointer"
                    >
                      next →
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(activePlate)}
                      className="py-1 font-serif italic text-base lowercase tracking-normal text-[#F2ECE1]/80 hover:text-[#D97742] transition-colors cursor-pointer"
                    >
                      expand ↗
                    </button>
                  </div>
                </div>

                {/* Primary Active Plate Stage */}
                <button
                  type="button"
                  onClick={() => setLightboxIndex(activePlate)}
                  className="group relative w-full block overflow-hidden bg-[#12100E] cursor-zoom-in"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={screenshots[activePlate]?.src}
                    alt={`${project.title} — ${screenshots[activePlate]?.caption}`}
                    className="w-full h-auto block opacity-90 group-hover:opacity-100 group-hover:scale-[1.01] transition-all duration-700"
                  />
                  <div className="hidden sm:block absolute inset-0 bg-gradient-to-t from-[#0B0A09]/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <span className="hidden sm:inline absolute bottom-4 right-4 font-serif italic text-base sm:text-lg text-[#D97742] opacity-0 group-hover:opacity-100 transition-opacity">
                    click to expand ↗
                  </span>
                </button>

                {/* Minimal Thumbnail Filmstrip */}
                {screenshots.length > 1 && (
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-2.5 sm:gap-3 pt-1 sm:pt-2">
                    {screenshots.map((shot, idx) => {
                      const isSelected = idx === activePlate;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setActivePlate(idx)}
                          className={`group text-left overflow-hidden cursor-pointer transition-all ${
                            isSelected
                              ? "opacity-100 ring-1 ring-[#D97742]"
                              : "opacity-40 hover:opacity-85"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={shot.src}
                            alt={shot.caption}
                            className="w-full h-auto block"
                            loading="lazy"
                          />
                          <div className="pt-1 sm:pt-1.5 font-mono text-[10px] text-[#F2ECE1]/50">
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

        {/* Bare Typographic Prev / Next Navigation */}
        <nav
          aria-label="Project pagination"
          className="pt-10 sm:pt-12 border-t border-[#F2ECE1]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group flex flex-col gap-1 py-1"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#F2ECE1]/35">
              ← previous system
            </span>
            <span className="font-serif italic text-2xl sm:text-3xl text-[#F2ECE1]/80 group-hover:text-[#D97742] transition-colors">
              {prevProject.title}
            </span>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group flex flex-col gap-1 py-1 sm:items-end sm:text-right"
          >
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#F2ECE1]/35">
              next system →
            </span>
            <span className="font-serif italic text-2xl sm:text-3xl text-[#F2ECE1]/80 group-hover:text-[#D97742] transition-colors">
              {nextProject.title}
            </span>
          </Link>
        </nav>
      </main>

      <Footer />

      {/* =========================================================
          FULL-SCREEN LIGHTBOX (WITH MOBILE TOUCH SWIPE)
      ========================================================= */}
      {lightboxIndex !== null && screenshots[lightboxIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={(e) => {
            touchStartX.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
            const delta = endX - touchStartX.current;
            touchStartX.current = null;
            if (Math.abs(delta) > 45) {
              if (delta > 0) handlePrevLightbox();
              else handleNextLightbox();
            }
          }}
          className="fixed inset-0 z-[70] flex flex-col justify-between p-4 sm:p-8 bg-[#0B0A09]/95 text-[#F2ECE1] backdrop-blur-md"
        >
          {/* Lightbox Top Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="pb-3 sm:pb-4 border-b border-[#F2ECE1]/10 flex items-center justify-between gap-3 font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em]"
          >
            <span className="text-[#F2ECE1]/60 truncate">
              plate 0{lightboxIndex + 1} / 0{screenshots.length} —{" "}
              <span className="text-[#F2ECE1]">
                {cleanCaption(screenshots[lightboxIndex].caption)}
              </span>
            </span>
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              className="shrink-0 py-1 font-serif italic text-base sm:text-lg lowercase tracking-normal text-[#F2ECE1]/80 hover:text-[#D97742] transition-colors cursor-pointer"
            >
              close ✕
            </button>
          </div>

          {/* Lightbox Image Stage */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex-1 flex items-center justify-center my-3 sm:my-4 overflow-hidden"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={screenshots[lightboxIndex].src}
              alt={screenshots[lightboxIndex].caption}
              className="max-h-[75vh] sm:max-h-[78vh] max-w-full w-auto h-auto object-contain"
            />
          </div>

          {/* Lightbox Bottom Navigation */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="pt-3 sm:pt-4 border-t border-[#F2ECE1]/10 flex items-center justify-between font-mono text-[11px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.16em]"
          >
            <button
              type="button"
              onClick={handlePrevLightbox}
              className="py-1.5 text-[#F2ECE1]/70 hover:text-[#D97742] transition-colors cursor-pointer"
            >
              ← prev plate
            </button>
            <span className="hidden sm:inline text-[#F2ECE1]/30">
              use ← / → arrow keys · esc to close
            </span>
            <button
              type="button"
              onClick={handleNextLightbox}
              className="py-1.5 text-[#F2ECE1]/70 hover:text-[#D97742] transition-colors cursor-pointer"
            >
              next plate →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

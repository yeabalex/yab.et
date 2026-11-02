"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PROJECTS, type ProjectData } from "../../data/projects";

export default function ProjectDetailClient({
  project,
}: {
  project: ProjectData;
}) {
  const [noir, setNoir] = useState<boolean>(false);

  const borderClass = noir ? "border-white/20" : "border-black/20";
  const mutedText = noir ? "text-zinc-400" : "text-stone-600";
  const subtleText = noir ? "text-zinc-500" : "text-stone-500";

  const currentIdx = PROJECTS.findIndex((p) => p.slug === project.slug);
  const prevProject =
    PROJECTS[(currentIdx - 1 + PROJECTS.length) % PROJECTS.length];
  const nextProject = PROJECTS[(currentIdx + 1) % PROJECTS.length];

  return (
    <div
      className={`min-h-screen w-full transition-colors duration-500 flex flex-col justify-between ${
        noir
          ? "bg-[#0c0c0b] text-[#f4f1ea] selection:bg-[#f4f1ea] selection:text-[#0c0c0b]"
          : "bg-[#f3efe6] text-[#121211] selection:bg-[#121211] selection:text-[#f3efe6]"
      }`}
    >
      <div className="max-w-4xl w-full mx-auto px-6 sm:px-12 py-8 sm:py-12 flex-1 flex flex-col justify-between">
        {/* Top Bar */}
        <header
          className={`pb-6 border-b-2 border-double ${borderClass} flex items-center justify-between font-mono text-xs uppercase tracking-[0.16em]`}
        >
          <Link
            href="/#works"
            className="hover:underline underline-offset-4 flex items-center gap-2 font-bold"
          >
            <span>←</span>
            <span>THE YAB.ET</span>
          </Link>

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
        </header>

        {/* Main Content: Project Title + Brief Architecture Description */}
        <main className="my-16 sm:my-24 space-y-8">
          <div className="space-y-4">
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
                  className="ml-auto underline underline-offset-4 hover:opacity-70"
                >
                  Live Project ↗
                </a>
              )}
            </div>

            <h1 className="font-headline text-4xl sm:text-6xl font-bold tracking-tight leading-tight">
              {project.title}
            </h1>
          </div>

          <div className={`pt-8 border-t ${borderClass} space-y-4`}>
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

          <div className="flex flex-wrap gap-2 pt-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className={`px-2.5 py-1 text-xs font-mono border ${borderClass}`}
              >
                {tech}
              </span>
            ))}
          </div>

          {project.screenshots && project.screenshots.length > 0 && (
            <div
              className={`pt-10 border-t ${borderClass} ${
                project.screenshotLayout === "mobile"
                  ? "grid grid-cols-2 sm:grid-cols-3 gap-6"
                  : "space-y-10"
              }`}
            >
              {project.screenshots.map((shot) => (
                <figure key={shot.src} className="space-y-2.5">
                  <div className={`overflow-hidden border ${borderClass}`}>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={shot.src}
                      alt={`${project.title} — ${shot.caption}`}
                      className="w-full h-auto block"
                      loading="lazy"
                    />
                  </div>
                  <figcaption
                    className={`font-mono text-xs uppercase tracking-[0.14em] ${subtleText}`}
                  >
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </main>

        {/* Simple Prev / Next Footer */}
        <footer
          className={`pt-6 border-t ${borderClass} flex items-center justify-between font-mono text-xs uppercase tracking-widest`}
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="hover:underline underline-offset-4"
          >
            ← {prevProject.title}
          </Link>
          <Link
            href={`/projects/${nextProject.slug}`}
            className="hover:underline underline-offset-4 text-right"
          >
            {nextProject.title} →
          </Link>
        </footer>
      </div>
    </div>
  );
}


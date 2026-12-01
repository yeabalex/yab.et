"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DEVELOPER } from "../data/projects";

export type NavSection = "work" | "experience" | "stack" | "contact";

const LINKS: { id: NavSection; label: string; href: string }[] = [
  { id: "work", label: "work", href: "/#work" },
  { id: "experience", label: "experience", href: "/#experience" },
  { id: "stack", label: "stack", href: "/#stack" },
  { id: "contact", label: "contact", href: "/#contact" },
];

export default function NavOverlay({
  activeSection,
}: {
  activeSection?: NavSection;
}) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const currentActive: NavSection =
    activeSection ?? (pathname.startsWith("/projects") ? "work" : "work");

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  return (
    <>
      {/* Mobile Subtle Top Scrim — Prevents Scroll Text Overlap Under Sigil & Index */}
      <div
        aria-hidden="true"
        className="md:hidden fixed top-0 inset-x-0 h-16 z-30 bg-gradient-to-b from-[#0B0A09] via-[#0B0A09]/85 to-transparent pointer-events-none"
      />

      {/* Top-Left Floating Sigil — Standalone Emblem */}
      <Link
        href="/"
        onClick={() => setIsOpen(false)}
        aria-label="YAB.ET Home"
        className="fixed top-4 left-5 md:top-10 md:left-12 z-[60] md:mix-blend-difference text-[#F2ECE1] hover:opacity-65 transition-opacity"
      >
        <svg
          viewBox="0 0 512 512"
          fill="none"
          className="w-9 h-9 md:w-12 md:h-12"
          aria-hidden="true"
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M289.1 57.1 Q296.2 56.2 300.5 56.5 Q304.8 56.8 295.5 59.5 Q286.2 62.2 278.2 65.8 Q270.2 69.2 262.2 74.2 Q254.2 79.2 249.2 83.2 Q244.2 87.2 235.2 97.2 Q226.2 107.2 218.8 119.8 Q211.2 132.2 204.1 151.1 Q197.0 170.0 192.5 187.0 Q188.0 204.0 186.0 215.5 Q184.0 227.0 183.0 229.5 Q182.0 232.0 182.0 234.5 Q182.0 237.0 181.0 239.5 Q180.0 242.0 180.0 244.5 Q180.0 247.0 179.0 249.5 Q178.0 252.0 178.0 254.5 Q178.0 257.0 177.0 259.5 Q176.0 262.0 176.0 265.0 Q176.0 268.0 175.0 270.5 Q174.0 273.0 173.0 280.5 Q172.0 288.0 165.5 315.0 Q159.0 342.0 154.9 353.9 Q150.8 365.8 143.8 380.2 Q136.8 394.8 132.8 400.2 Q128.8 405.8 124.2 410.2 Q119.8 414.8 111.8 419.8 Q103.8 424.8 95.4 425.9 Q87.0 427.0 81.6 425.9 Q76.2 424.8 72.8 422.8 Q69.2 420.8 66.2 417.8 Q63.2 414.8 60.1 408.9 Q57.0 403.0 56.5 396.5 Q56.0 390.0 57.6 382.1 Q59.2 374.2 62.2 367.8 Q65.2 361.2 71.2 353.2 Q77.2 345.2 84.8 338.2 Q92.2 331.2 98.1 327.6 Q104.0 324.0 104.4 324.4 Q104.8 324.8 98.5 332.0 Q92.2 339.2 89.2 344.8 Q86.2 350.2 84.1 357.1 Q82.0 364.0 82.0 367.5 Q82.0 371.0 84.1 375.4 Q86.2 379.8 90.6 380.4 Q95.0 381.0 97.4 380.4 Q99.8 379.8 102.8 376.8 Q105.8 373.8 109.2 368.8 Q112.8 363.8 115.2 358.2 Q117.8 352.8 122.4 338.4 Q127.0 324.0 130.0 312.0 Q133.0 300.0 134.0 293.0 Q135.0 286.0 129.1 282.9 Q123.2 279.8 116.8 273.8 Q110.2 267.8 108.2 265.2 Q106.2 262.8 102.2 254.8 Q98.2 246.8 94.1 232.4 Q90.0 218.0 87.0 196.0 Q84.0 174.0 81.4 164.1 Q78.8 154.2 77.2 151.2 Q75.8 148.2 73.2 146.2 Q70.8 144.2 67.4 143.6 Q64.0 143.0 60.6 144.4 Q57.2 145.8 57.2 144.5 Q57.2 143.2 59.2 139.8 Q61.2 136.2 66.2 131.2 Q71.2 126.2 74.8 124.2 Q78.2 122.2 83.1 120.6 Q88.0 119.0 91.0 119.0 Q94.0 119.0 97.9 120.1 Q101.8 121.2 106.2 124.8 Q110.8 128.2 113.2 133.2 Q115.8 138.2 117.9 145.6 Q120.0 153.0 122.0 171.0 Q124.0 189.0 126.5 203.0 Q129.0 217.0 132.1 226.4 Q135.2 235.8 137.2 239.2 Q139.2 242.8 141.5 244.8 Q143.8 246.8 148.9 223.4 Q154.0 200.0 160.1 178.1 Q166.2 156.2 171.2 144.8 Q176.2 133.2 184.2 120.8 Q192.2 108.2 202.8 97.8 Q213.2 87.2 223.2 80.8 Q233.2 74.2 245.1 69.1 Q257.0 64.0 269.5 61.0 Q282.0 58.0 289.1 57.1 Z M279.8 90.2 Q288.2 87.2 290.5 87.5 Q292.8 87.8 290.0 92.5 Q287.2 97.2 285.6 102.1 Q284.0 107.0 283.0 113.0 Q282.0 119.0 282.0 129.0 Q282.0 139.0 285.5 162.0 Q289.0 185.0 295.0 208.5 Q301.0 232.0 292.4 236.4 Q283.8 240.8 277.9 242.9 Q272.0 245.0 270.1 244.9 Q268.2 244.8 261.2 209.5 Q254.2 174.2 251.1 182.6 Q248.0 191.0 244.0 207.0 Q240.0 223.0 235.1 248.9 Q230.2 274.8 240.2 270.0 Q250.2 265.2 272.5 258.0 Q294.8 250.8 304.8 245.2 Q314.8 239.8 317.2 236.8 Q319.8 233.8 321.9 227.4 Q324.0 221.0 323.5 195.5 Q323.0 170.0 321.4 162.1 Q319.8 154.2 317.8 150.2 Q315.8 146.2 312.0 142.8 Q308.2 139.2 314.2 134.8 Q320.2 130.2 329.6 126.1 Q339.0 122.0 351.5 119.5 Q364.0 117.0 372.0 117.5 Q380.0 118.0 385.9 119.6 Q391.8 121.2 398.8 124.8 Q405.8 128.2 410.8 133.2 Q415.8 138.2 418.8 143.8 Q421.8 149.2 423.4 156.1 Q425.0 163.0 424.5 172.5 Q424.0 182.0 420.9 189.4 Q417.8 196.8 414.8 201.2 Q411.8 205.8 405.0 212.8 Q398.2 219.8 405.5 222.0 Q412.8 224.2 419.2 227.8 Q425.8 231.2 432.2 237.2 Q438.8 243.2 441.8 247.2 Q444.8 251.2 447.8 257.2 Q450.8 263.2 452.9 270.6 Q455.0 278.0 455.5 282.5 Q456.0 287.0 455.5 297.5 Q455.0 308.0 450.9 321.4 Q446.8 334.8 444.2 339.8 Q441.8 344.8 436.8 352.2 Q431.8 359.8 420.8 372.2 Q409.8 384.8 396.8 395.2 Q383.8 405.8 371.8 413.2 Q359.8 420.8 339.8 429.8 Q319.8 438.8 301.4 444.4 Q283.0 450.0 276.5 451.0 Q270.0 452.0 267.5 453.0 Q265.0 454.0 256.6 454.9 Q248.2 455.8 265.5 449.2 Q282.8 442.8 295.8 436.2 Q308.8 429.8 326.2 418.2 Q343.8 406.8 357.2 394.2 Q370.8 381.8 375.8 375.8 Q380.8 369.8 388.9 356.4 Q397.0 343.0 401.0 332.5 Q405.0 322.0 406.5 314.0 Q408.0 306.0 408.0 297.5 Q408.0 289.0 405.4 279.1 Q402.8 269.2 398.8 263.2 Q394.8 257.2 391.2 254.2 Q387.8 251.2 386.5 251.0 Q385.2 250.8 385.0 250.0 Q384.8 249.2 379.4 247.6 Q374.0 246.0 365.1 246.6 Q356.2 247.2 333.1 259.6 Q310.0 272.0 315.5 296.0 Q321.0 320.0 322.0 314.0 Q323.0 308.0 323.6 293.6 Q324.2 279.2 338.8 271.2 Q353.2 263.2 354.1 263.6 Q355.0 264.0 354.0 287.5 Q353.0 311.0 351.0 323.0 Q349.0 335.0 346.4 344.9 Q343.8 354.8 338.8 365.2 Q333.8 375.8 330.8 380.2 Q327.8 384.8 321.8 391.2 Q315.8 397.8 311.8 400.8 Q307.8 403.8 299.9 407.4 Q292.0 411.0 288.5 412.0 Q285.0 413.0 283.0 412.5 Q281.0 412.0 283.9 406.9 Q286.8 401.8 288.9 395.4 Q291.0 389.0 291.5 376.0 Q292.0 363.0 291.5 362.0 Q291.0 361.0 291.0 355.0 Q291.0 349.0 290.0 346.0 Q289.0 343.0 288.0 334.5 Q287.0 326.0 282.5 306.5 Q278.0 287.0 277.1 286.1 Q276.2 285.2 269.8 287.8 Q263.2 290.2 260.5 292.0 Q257.8 293.8 256.0 294.0 Q254.2 294.2 247.8 298.2 Q241.2 302.2 235.2 307.8 Q229.2 313.2 225.2 319.8 Q221.2 326.2 216.0 344.5 Q210.8 362.8 208.8 368.2 Q206.8 373.8 201.8 383.8 Q196.8 393.8 190.2 403.2 Q183.8 412.8 176.8 419.8 Q169.8 426.8 162.2 432.2 Q154.8 437.8 141.4 443.9 Q128.0 450.0 114.5 453.0 Q101.0 456.0 88.1 455.9 Q75.2 455.8 87.5 452.8 Q99.8 449.8 105.8 447.2 Q111.8 444.8 117.8 441.2 Q123.8 437.8 134.2 428.2 Q144.8 418.8 151.2 409.8 Q157.8 400.8 163.8 388.2 Q169.8 375.8 175.9 356.9 Q182.0 338.0 195.5 273.0 Q209.0 208.0 213.0 193.0 Q217.0 178.0 223.1 161.1 Q229.2 144.2 236.2 131.8 Q243.2 119.2 250.2 111.2 Q257.2 103.2 264.2 98.2 Q271.2 93.2 279.8 90.2 Z M365.5 148.0 Q361.0 148.0 358.6 148.6 Q356.2 149.2 355.6 150.1 Q355.0 151.0 355.1 183.4 Q355.2 215.8 364.0 210.2 Q372.8 204.8 377.8 199.2 Q382.8 193.8 384.8 189.8 Q386.8 185.8 388.4 179.9 Q390.0 174.0 389.5 169.5 Q389.0 165.0 387.9 162.1 Q386.8 159.2 383.8 155.8 Q380.8 152.2 375.4 150.1 Q370.0 148.0 365.5 148.0 Z"
          />
        </svg>
      </Link>

      {/* Desktop Spatial Floating Navigation — Right Edge, Vertical Stagger, Zero Boxes */}
      <nav
        aria-label="Primary"
        className="hidden md:flex fixed right-8 lg:right-12 top-1/2 -translate-y-1/2 z-40 mix-blend-difference flex-col items-end gap-5"
      >
        {LINKS.map((item) => {
          const isActive = currentActive === item.id;
          return (
            <Link
              key={item.id}
              href={item.href}
              className={`text-lg lg:text-xl transition-all duration-300 ${
                isActive
                  ? "font-serif italic text-[#F2ECE1] -translate-x-2"
                  : "font-sans font-light text-[#F2ECE1]/65 hover:text-[#F2ECE1] hover:font-serif hover:italic hover:-translate-x-1"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
        <a
          href={DEVELOPER.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-lg lg:text-xl font-sans font-light text-[#F2ECE1]/65 hover:text-[#F2ECE1] hover:font-serif hover:italic hover:-translate-x-1 transition-all duration-300"
        >
          resume ↗
        </a>
      </nav>

      {/* Mobile Floating Trigger — Bare Word, No Button Box */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
        className="md:hidden fixed top-4 right-5 py-1.5 px-1 z-[60] text-[#F2ECE1] font-serif italic text-xl tracking-wide cursor-pointer"
      >
        {isOpen ? "close" : "index"}
      </button>

      {/* Mobile Stark Fullscreen Index */}
      <div
        aria-hidden={!isOpen}
        className={`md:hidden fixed inset-0 h-dvh w-screen z-50 bg-[#0B0A09] text-[#F2ECE1] transition-opacity duration-300 flex flex-col justify-between px-6 pt-24 pb-8 overflow-y-auto ${
          isOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="flex flex-col items-start gap-2 my-auto py-4">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className={`py-1 text-[clamp(2rem,8.5vw,2.75rem)] leading-[1.08] tracking-tight ${
              pathname !== "/"
                ? "font-display font-bold uppercase text-[#F2ECE1]/85"
                : "font-display font-bold uppercase text-[#F2ECE1]/45"
            }`}
          >
            home
          </Link>
          {LINKS.map((item) => {
            const isActive = currentActive === item.id;
            return (
              <Link
                key={item.id}
                href={item.href}
                onClick={() => setIsOpen(false)}
                className={`py-1 text-[clamp(2rem,8.5vw,2.75rem)] leading-[1.08] tracking-tight transition-colors ${
                  isActive
                    ? "font-serif italic text-[#D97742]"
                    : "font-display font-bold uppercase text-[#F2ECE1]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={DEVELOPER.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="py-1 text-[clamp(2rem,8.5vw,2.75rem)] leading-[1.08] tracking-tight font-display font-bold uppercase text-[#F2ECE1]/70 hover:text-[#D97742]"
          >
            resume ↗
          </a>
        </div>

        <div className="pt-6 border-t border-[#F2ECE1]/10 flex flex-wrap gap-x-5 gap-y-3 text-xs font-mono uppercase tracking-widest text-[#F2ECE1]/50">
          {DEVELOPER.socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="py-1 hover:text-[#F2ECE1] transition-colors"
            >
              {s.name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
}

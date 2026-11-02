"use client";

import React, { useEffect, useRef, useState } from "react";

export type SectionId = "front" | "works" | "cv" | "contact";

export type SectionMeta = {
  id: SectionId;
  numeral: string;
  kicker: string;
  titlePrimary: string;
  titleItalic: string;
  subtitle: string;
};

export const SECTION_META: Record<SectionId, SectionMeta> = {
  front: {
    id: "front",
    numeral: "0",
    kicker: "00 · HOME",
    titlePrimary: "Yeabsira ",
    titleItalic: "A.",
    subtitle: "SOFTWARE ENGINEER",
  },
  works: {
    id: "works",
    numeral: "I",
    kicker: "SECTION I · 01 — 04",
    titlePrimary: "Selected ",
    titleItalic: "Works.",
    subtitle: "WEB · MOBILE · CLOUD & AI",
  },
  cv: {
    id: "cv",
    numeral: "II",
    kicker: "SECTION II · CV",
    titlePrimary: "Experience & ",
    titleItalic: "CV.",
    subtitle: "WORK · EDUCATION · CERTIFICATIONS",
  },
  contact: {
    id: "contact",
    numeral: "III",
    kicker: "SECTION III · CONTACT",
    titlePrimary: "Contact",
    titleItalic: ".",
    subtitle: "ADDIS ABABA, ET",
  },
};

export const SECTION_ORDER: SectionId[] = ["front", "works", "cv", "contact"];

// Progress milestones:
// 0.00 -> 0.25 : White curtain slides down slowly from top (-100% -> 0%) covering the screen
// 0.25 -> 0.75 : Section title types out & hand-drawn underline sketches across (0% -> 100%)
// 0.75 -> 1.00 : After a brief hold on the completed title, curtain slides back up (0% -> -100%)
const ENTER_END = 0.25;
const TYPE_END = 0.75;

export function SectionTransitionScreen({
  noir,
  currentSection,
  onSectionChange,
  navRequest,
}: {
  noir: boolean;
  currentSection: SectionId;
  onSectionChange: (next: SectionId) => void;
  navRequest: { id: SectionId; seq: number } | null;
}) {
  const [activeSection, setActiveSection] = useState<SectionId | null>(null);
  const [progress, setProgress] = useState<number>(0);

  const currentSectionRef = useRef<SectionId>(currentSection);
  const onSectionChangeRef = useRef(onSectionChange);

  useEffect(() => {
    currentSectionRef.current = currentSection;
  }, [currentSection]);

  useEffect(() => {
    onSectionChangeRef.current = onSectionChange;
  }, [onSectionChange]);

  const activeSectionRef = useRef<SectionId | null>(null);
  const directionRef = useRef<"forward" | "backward">("forward");
  const triggerModeRef = useRef<"scroll" | "nav">("scroll");
  const originScrollYRef = useRef<number>(0);
  const hasSwitchedSectionRef = useRef<boolean>(false);

  // Phases:
  // - "idle": no transition active
  // - "entering": curtain gliding down from top (0 -> ENTER_END)
  // - "scrubbing": curtain covers screen; scroll (or auto in nav mode) types title (ENTER_END -> TYPE_END)
  // - "holding": brief pause at 100% typed so user can read the completed title
  // - "exiting": curtain gliding back up to top (TYPE_END -> 1.0) to reveal target section
  // - "cancelling": curtain gliding back up to top (-> 0.0) when user reverses out
  const phaseRef = useRef<
    "idle" | "entering" | "scrubbing" | "holding" | "exiting" | "cancelling"
  >("idle");

  const targetProgressRef = useRef<number>(0);
  const currentProgressRef = useRef<number>(0);
  const rafRef = useRef<number>(0);
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enterCooldownUntilRef = useRef<number>(0);
  const settleUntilRef = useRef<number>(0);
  const touchLastYRef = useRef<number | null>(null);
  const startTransitionRef = useRef<
    | ((
        targetSectionId: SectionId,
        direction: "forward" | "backward",
        mode: "scroll" | "nav"
      ) => void)
    | null
  >(null);

  useEffect(() => {
    const switchUnderlyingSection = (targetId: SectionId) => {
      onSectionChangeRef.current(targetId);
      currentSectionRef.current = targetId;
      window.scrollTo({ top: 0, behavior: "instant" });
      if (typeof window !== "undefined" && window.history?.replaceState) {
        window.history.replaceState(null, "", `#${targetId}`);
      }
    };

    const finishAndReset = (completed: boolean) => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }

      if (completed && activeSectionRef.current) {
        if (!hasSwitchedSectionRef.current) {
          switchUnderlyingSection(activeSectionRef.current);
          hasSwitchedSectionRef.current = true;
        } else {
          window.scrollTo({ top: 0, behavior: "instant" });
        }
      } else if (!completed) {
        window.scrollTo({ top: originScrollYRef.current, behavior: "instant" });
      }

      // Absorb trailing trackpad momentum for 550ms after curtain slides back up
      settleUntilRef.current = performance.now() + 550;
      phaseRef.current = "idle";
      activeSectionRef.current = null;
      hasSwitchedSectionRef.current = false;
      targetProgressRef.current = 0;
      currentProgressRef.current = 0;
      setActiveSection(null);
      setProgress(0);
    };

    const runAnimationLoop = () => {
      const phase = phaseRef.current;
      if (phase === "idle" || phase === "holding") return;

      const current = currentProgressRef.current;
      const target = targetProgressRef.current;
      const diff = target - current;

      if (Math.abs(diff) > 0.0005) {
        const sign = diff > 0 ? 1 : -1;
        // Deliberate, unhurried speeds:
        // - entering / exiting / cancelling: ~0.0052 per frame (~750ms slide down or slide up)
        // - scrubbing (typing): ~0.0040 per frame (~2.0s full title typing)
        const maxSpeed =
          phase === "entering" || phase === "exiting" || phase === "cancelling"
            ? 0.0052
            : 0.004;
        const minSpeed =
          phase === "entering" || phase === "exiting" || phase === "cancelling"
            ? 0.0028
            : 0.0014;
        const step =
          sign *
          Math.min(Math.max(Math.abs(diff) * 0.09, minSpeed), maxSpeed);
        const nextVal = Math.max(0, Math.min(1, current + step));
        currentProgressRef.current = nextVal;
        setProgress(nextVal);
      } else {
        currentProgressRef.current = target;
        setProgress(target);
      }

      const nowVal = currentProgressRef.current;

      // Transition from "entering" -> "scrubbing" once the curtain has fully covered the screen
      if (phase === "entering" && nowVal >= ENTER_END - 0.002) {
        currentProgressRef.current = ENTER_END;
        setProgress(ENTER_END);
        phaseRef.current = "scrubbing";

        if (triggerModeRef.current === "nav") {
          // When a navigation link was clicked, automatically type the full title after landing
          targetProgressRef.current = TYPE_END;
          rafRef.current = requestAnimationFrame(runAnimationLoop);
        } else {
          // Absorb leftover inertia from the initial trigger swipe for 220ms
          enterCooldownUntilRef.current = performance.now() + 220;
        }
        return;
      }

      // Once typing reaches 100% (TYPE_END), switch the underlying page to the target section
      // at scrollY = 0 while covered, hold for 550ms so the user can read the title, then slide back up!
      if (phase === "scrubbing" && nowVal >= TYPE_END - 0.002) {
        currentProgressRef.current = TYPE_END;
        setProgress(TYPE_END);

        if (!hasSwitchedSectionRef.current && activeSectionRef.current) {
          switchUnderlyingSection(activeSectionRef.current);
          hasSwitchedSectionRef.current = true;
        }

        phaseRef.current = "holding";
        if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
        holdTimerRef.current = setTimeout(() => {
          phaseRef.current = "exiting";
          targetProgressRef.current = 1;
          cancelAnimationFrame(rafRef.current);
          rafRef.current = requestAnimationFrame(runAnimationLoop);
        }, 550);
        return;
      }

      // When curtain finishes sliding back up to the top (1.0)
      if (phaseRef.current === "exiting" && nowVal >= 0.997) {
        finishAndReset(true);
        return;
      }

      // When curtain finishes sliding back up on reverse cancel (0.0)
      if (phaseRef.current === "cancelling" && nowVal <= 0.003) {
        finishAndReset(false);
        return;
      }

      rafRef.current = requestAnimationFrame(runAnimationLoop);
    };

    const startTransition = (
      targetSectionId: SectionId,
      direction: "forward" | "backward",
      mode: "scroll" | "nav"
    ) => {
      if (holdTimerRef.current) {
        clearTimeout(holdTimerRef.current);
        holdTimerRef.current = null;
      }

      originScrollYRef.current = window.scrollY;
      hasSwitchedSectionRef.current = false;
      directionRef.current = direction;
      triggerModeRef.current = mode;
      activeSectionRef.current = targetSectionId;

      // Start at 0 (above the top of the screen) and glide down slowly to cover the screen first (ENTER_END)
      currentProgressRef.current = 0;
      targetProgressRef.current = ENTER_END;
      phaseRef.current = "entering";

      setProgress(0);
      setActiveSection(targetSectionId);

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(runAnimationLoop);
    };

    startTransitionRef.current = startTransition;

    const handleActiveScrollDelta = (rawDeltaY: number) => {
      const phase = phaseRef.current;
      if (
        phase === "entering" ||
        phase === "holding" ||
        phase === "exiting" ||
        phase === "cancelling"
      ) {
        return;
      }

      // If triggered by nav click, typing is already auto-running
      if (triggerModeRef.current === "nav") {
        return;
      }

      if (performance.now() < enterCooldownUntilRef.current) {
        return;
      }

      const signedDelta =
        directionRef.current === "forward" ? rawDeltaY : -rawDeltaY;
      const clamped = Math.max(-26, Math.min(26, signedDelta));

      const nextTarget = Math.max(
        0,
        Math.min(TYPE_END, targetProgressRef.current + clamped / 1650)
      );

      // If user scrolls backwards past the start of typing, slide the curtain back up to cancel
      if (
        signedDelta < 0 &&
        currentProgressRef.current <= ENTER_END + 0.04 &&
        nextTarget <= ENTER_END + 0.005
      ) {
        phaseRef.current = "cancelling";
        targetProgressRef.current = 0;
      } else {
        targetProgressRef.current = Math.max(ENTER_END, nextTarget);
      }

      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(runAnimationLoop);
    };

    const checkBoundaryTrigger = (
      deltaY: number
    ): { targetId: SectionId; direction: "forward" | "backward" } | null => {
      const currentId = currentSectionRef.current;
      const idx = SECTION_ORDER.indexOf(currentId);
      if (idx === -1) return null;

      const currentEl = document.getElementById(currentId);
      if (!currentEl) return null;

      const rect = currentEl.getBoundingClientRect();

      // Scrolling DOWN at the bottom of the current section -> transition to next section
      if (deltaY > 0 && idx < SECTION_ORDER.length - 1) {
        if (rect.bottom <= window.innerHeight + 6) {
          return {
            targetId: SECTION_ORDER[idx + 1],
            direction: "forward",
          };
        }
      }

      // Scrolling UP at the top of the current section -> slide back to previous section
      if (deltaY < 0 && idx > 0) {
        if (window.scrollY <= 6) {
          return {
            targetId: SECTION_ORDER[idx - 1],
            direction: "backward",
          };
        }
      }

      return null;
    };

    const onWheel = (e: WheelEvent) => {
      if (performance.now() < settleUntilRef.current) {
        e.preventDefault();
        return;
      }

      if (phaseRef.current !== "idle") {
        e.preventDefault();
        handleActiveScrollDelta(e.deltaY);
        return;
      }

      const trigger = checkBoundaryTrigger(e.deltaY);
      if (trigger) {
        e.preventDefault();
        startTransition(trigger.targetId, trigger.direction, "scroll");
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        touchLastYRef.current = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length === 0 || touchLastYRef.current === null) return;
      const currentY = e.touches[0].clientY;
      const deltaY = touchLastYRef.current - currentY;
      touchLastYRef.current = currentY;

      if (performance.now() < settleUntilRef.current) {
        e.preventDefault();
        return;
      }

      if (phaseRef.current !== "idle") {
        e.preventDefault();
        handleActiveScrollDelta(deltaY * 1.2);
        return;
      }

      const trigger = checkBoundaryTrigger(deltaY * 1.2);
      if (trigger) {
        e.preventDefault();
        startTransition(trigger.targetId, trigger.direction, "scroll");
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const isDown =
        e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ";
      const isUp = e.key === "ArrowUp" || e.key === "PageUp";
      if (!isDown && !isUp) return;

      const syntheticDelta = isDown ? 90 : -90;

      if (phaseRef.current !== "idle") {
        e.preventDefault();
        handleActiveScrollDelta(syntheticDelta);
        return;
      }

      const trigger = checkBoundaryTrigger(syntheticDelta);
      if (trigger) {
        e.preventDefault();
        startTransition(trigger.targetId, trigger.direction, "scroll");
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("keydown", onKeyDown);

    return () => {
      cancelAnimationFrame(rafRef.current);
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  // Trigger full-screen transition animation whenever a navigation link is clicked
  useEffect(() => {
    if (!navRequest || !startTransitionRef.current) return;
    const currentIdx = SECTION_ORDER.indexOf(currentSectionRef.current);
    const targetIdx = SECTION_ORDER.indexOf(navRequest.id);
    const direction = targetIdx >= currentIdx ? "forward" : "backward";
    startTransitionRef.current(navRequest.id, direction, "nav");
  }, [navRequest]);

  if (!activeSection) return null;

  const meta = SECTION_META[activeSection];
  const totalChars = meta.titlePrimary.length + meta.titleItalic.length;

  // Compute slide position (from top: -100% -> 0% on entry, 0% -> -100% on slide-back exit)
  let translateYPercent = 0;
  let typeProgress = 0;

  if (progress < ENTER_END) {
    const t = Math.max(0, Math.min(1, progress / ENTER_END));
    const eased =
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    translateYPercent = -(1 - eased) * 100;
    typeProgress = 0;
  } else if (progress <= TYPE_END) {
    translateYPercent = 0;
    typeProgress = Math.max(
      0,
      Math.min(1, (progress - ENTER_END) / (TYPE_END - ENTER_END))
    );
  } else {
    typeProgress = 1;
    const t = Math.max(0, Math.min(1, (progress - TYPE_END) / (1 - TYPE_END)));
    const eased =
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    translateYPercent = -eased * 100;
  }

  const typedCount = Math.round(typeProgress * totalChars);
  const primaryTyped = meta.titlePrimary.slice(
    0,
    Math.min(typedCount, meta.titlePrimary.length)
  );
  const italicTyped =
    typedCount > meta.titlePrimary.length
      ? meta.titleItalic.slice(0, typedCount - meta.titlePrimary.length)
      : "";

  const progressPct = Math.round(typeProgress * 100);
  const swooshDashOffset = Math.round(420 * (1 - typeProgress));

  return (
    <div
      aria-hidden="true"
      style={{
        transform: `translate3d(0, ${translateYPercent}%, 0)`,
      }}
      className={`fixed inset-0 z-50 w-screen h-screen overflow-hidden select-none will-change-transform border-b-4 border-double shadow-2xl ${
        noir
          ? "bg-[#121211] text-[#f4f1ea] border-white/30"
          : "bg-[#fbfaf6] text-[#121211] border-black/30"
      }`}
    >
      {/* Subtle Sketchbook Grid on the White Transition Sheet */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: noir
            ? "linear-gradient(to right, rgba(244, 241, 234, 0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(244, 241, 234, 0.045) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(18, 18, 17, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(18, 18, 17, 0.05) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Full-Screen Double-Ruled Plate Frame */}
      <div className="relative w-full h-full p-5 sm:p-8 lg:p-10 flex flex-col justify-between">
        <div
          className={`w-full h-full border-4 border-double ${
            noir ? "border-white/25" : "border-black/25"
          } p-6 sm:p-10 lg:p-14 flex flex-col justify-between relative overflow-hidden`}
        >
          {/* Hand-Drawn Ink Doodles Backdrop */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <svg
              className={`w-full h-full ${
                noir ? "text-[#f4f1ea]/[0.18]" : "text-[#121211]/[0.16]"
              }`}
              viewBox="0 0 1440 900"
              preserveAspectRatio="xMidYMid slice"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {/* Top-left hand-drawn curly loop arrow pointing toward the center title */}
              <g transform="translate(150, 145)">
                <path
                  d="M 10 20 C 80 10, 130 65, 95 95 C 65 120, 40 75, 85 55 C 135 35, 210 85, 265 130"
                  strokeWidth="2"
                />
                <path
                  d="M 246 132 L 268 133 L 258 112"
                  strokeWidth="2"
                />
                {/* Sparkle star */}
                <path
                  d="M 40 95 Q 40 115 20 115 Q 40 115 40 135 Q 40 115 60 115 Q 40 115 40 95 Z"
                  strokeWidth="1.6"
                />
              </g>

              {/* Top-right hand-drawn Paper Airplane + Dashed Loop Trail */}
              <g transform="translate(1020, 125)">
                <path
                  d="M 220 24 L 110 68 L 152 88 L 220 24 Z M 152 88 L 162 122 L 180 98 M 220 24 L 180 98 L 208 112 L 220 24 Z"
                  strokeWidth="1.9"
                />
                <path
                  d="M 98 76 C 45 102, 2 80, 12 46 C 22 14, 65 24, 48 66 C 32 108, -32 128, -95 110"
                  strokeWidth="1.6"
                  strokeDasharray="6 8"
                />
                {/* Hand-drawn 3-peak crown above the title area */}
                <g transform="translate(-140, 40)">
                  <path
                    d="M 14 48 L 6 18 L 32 34 L 52 10 L 72 34 L 98 18 L 90 48 Z"
                    strokeWidth="1.8"
                  />
                  <path d="M 12 58 Q 52 50 92 58" strokeWidth="1.6" />
                </g>
              </g>

              {/* Bottom-left Saturn + Code Braces < / > */}
              <g transform="translate(160, 610)">
                <path
                  d="M 56 22 C 78 20, 96 36, 94 58 C 92 80, 72 94, 50 92 C 28 90, 14 72, 16 50 C 18 30, 34 24, 56 22 Z"
                  strokeWidth="1.8"
                />
                <path
                  d="M 8 70 C -14 80, 20 84, 64 62 C 108 40, 128 24, 98 32"
                  strokeWidth="1.8"
                />
                <g transform="translate(165, 35)">
                  <path d="M 28 12 L 6 32 L 28 52" strokeWidth="1.9" />
                  <path d="M 56 6 L 40 58" strokeWidth="1.8" />
                  <path d="M 68 12 L 90 32 L 68 52" strokeWidth="1.9" />
                </g>
              </g>

              {/* Bottom-right Cloud + Lightning + Spiral Squiggle */}
              <g transform="translate(1040, 600)">
                <path
                  d="M 34 64 H 116 C 138 64, 146 40, 124 32 C 122 10, 90 6, 76 22 C 58 8, 28 16, 30 40 C 10 42, 12 64, 34 64 Z"
                  strokeWidth="1.8"
                />
                <path
                  d="M 78 74 L 60 98 L 78 98 L 64 124"
                  strokeWidth="1.9"
                />
                <path
                  d="M 190 50 C 204 40, 218 54, 208 66 C 196 78, 176 68, 182 48 C 188 26, 220 24, 228 50 C 236 76, 204 96, 176 80"
                  strokeWidth="1.7"
                />
              </g>
            </svg>

            {/* Giant Ghosted Numeral Behind Text */}
            <span
              className={`absolute font-headline italic font-bold text-[15rem] sm:text-[23rem] leading-none select-none ${
                noir ? "text-white/[0.04]" : "text-black/[0.04]"
              }`}
            >
              {meta.numeral}
            </span>
          </div>

          {/* Top Viewfinder Bar */}
          <div className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] opacity-75">
            <span>┌ {meta.kicker}</span>
            <span>{progressPct}% ┐</span>
          </div>

          {/* Center Scroll-Driven Typewriter Title */}
          <div className="relative z-10 my-auto text-center max-w-5xl mx-auto px-4">
            <div className="inline-block mb-4 px-3 py-1 border border-current/25 font-mono text-[11px] uppercase tracking-[0.24em]">
              {meta.kicker}
            </div>

            <h2 className="font-headline text-5xl sm:text-7xl md:text-8xl xl:text-[6.5rem] font-bold tracking-tight leading-[0.95] min-h-[1.05em]">
              <span>{primaryTyped}</span>
              <span className="italic font-normal">{italicTyped}</span>
              <span
                className="inline-block w-[3px] sm:w-[4px] h-[0.82em] bg-current ml-1.5 align-baseline animate-pulse"
                aria-hidden="true"
              />
            </h2>

            {/* Hand-Drawn Ink Double-Swoosh Underline that Draws with Scroll */}
            <div className="mt-5 flex justify-center">
              <svg
                className="w-64 sm:w-96 h-7 overflow-visible"
                viewBox="0 0 400 28"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
              >
                <path
                  d="M 8 14 Q 195 4 392 12"
                  strokeWidth="2.4"
                  strokeDasharray="420"
                  strokeDashoffset={swooshDashOffset}
                />
                <path
                  d="M 42 23 Q 210 15 356 21"
                  strokeWidth="1.5"
                  strokeDasharray="420"
                  strokeDashoffset={swooshDashOffset}
                  opacity="0.7"
                />
              </svg>
            </div>

            <p className="mt-3 font-mono text-[11px] uppercase tracking-[0.2em] opacity-70">
              {meta.subtitle}
            </p>
          </div>

          {/* Bottom Viewfinder Bar */}
          <div className="relative z-10 flex items-center justify-between font-mono text-xs uppercase tracking-[0.22em] opacity-75">
            <span>└ THE YAB.ET</span>
            <span>SCROLL TO CONTINUE · CHAPTER {meta.numeral} ┘</span>
          </div>
        </div>
      </div>
    </div>
  );
}

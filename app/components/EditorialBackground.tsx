import React from "react";

export function EditorialBackground({ noir }: { noir: boolean }) {
  const inkTone = noir ? "text-[#f4f1ea]/[0.15]" : "text-[#121211]/[0.14]";

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none overflow-hidden z-0 select-none"
    >
      <svg
        className={`w-full h-full ${inkTone}`}
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Top-Left / Inner-Left: Hand-drawn Curly Loop Arrow + Sparkle Star */}
        <g transform="translate(165, 135)">
          <path
            d="M 10 20 C 75 10, 122 60, 90 90 C 62 114, 38 70, 80 52 C 126 34, 195 80, 248 122"
            strokeWidth="1.7"
          />
          <path d="M 230 124 L 250 125 L 241 106" strokeWidth="1.7" />
          <path
            d="M 38 90 Q 38 108 20 108 Q 38 108 38 126 Q 38 108 56 108 Q 38 108 38 90 Z"
            strokeWidth="1.4"
          />
        </g>

        {/* Upper-Center: Hand-drawn 3-Peak Crown + Sparkle */}
        <g transform="translate(650, 115)">
          <path
            d="M 14 44 L 6 16 L 30 31 L 48 10 L 66 31 L 90 16 L 82 44 Z"
            strokeWidth="1.6"
          />
          <path d="M 12 54 Q 48 46 84 54" strokeWidth="1.4" />
          <path
            d="M 125 6 Q 125 18 113 18 Q 125 18 125 30 Q 125 18 137 18 Q 125 18 125 6 Z"
            strokeWidth="1.3"
          />
        </g>

        {/* Top-Right / Inner-Right: Paper Airplane + Loopy Dashed Flight Trail */}
        <g transform="translate(990, 120)">
          <path
            d="M 205 22 L 102 64 L 142 82 L 205 22 Z M 142 82 L 152 114 L 168 92 M 205 22 L 168 92 L 194 105 L 205 22 Z"
            strokeWidth="1.7"
          />
          <path
            d="M 90 72 C 42 96, 2 76, 12 44 C 22 14, 60 22, 45 62 C 30 102, -30 120, -88 104"
            strokeWidth="1.5"
            strokeDasharray="6 8"
          />
        </g>

        {/* Center-Left: Code Braces { / } + Spring Squiggle */}
        <g transform="translate(460, 390)">
          <path
            d="M 24 10 C 13 10, 13 20, 14 30 C 15 39, 9 43, 4 43 C 9 43, 15 47, 14 56 C 13 66, 13 76, 24 76"
            strokeWidth="1.5"
          />
          <path d="M 45 22 L 32 64" strokeWidth="1.4" />
          <path
            d="M 53 10 C 64 10, 64 20, 63 30 C 62 39, 68 43, 73 43 C 68 43, 62 47, 63 56 C 64 66, 64 76, 53 76"
            strokeWidth="1.5"
          />
          <path
            d="M 95 45 C 107 31, 120 45, 110 54 C 101 63, 97 45, 118 38 C 134 32, 140 50, 129 56 C 120 61, 120 43, 140 39 C 155 36, 162 49, 175 43"
            strokeWidth="1.4"
          />
        </g>

        {/* Center-Right: Filament Lightbulb Idea Doodle */}
        <g transform="translate(865, 365)">
          <path
            d="M 42 36 C 24 36, 14 50, 18 66 C 20 76, 28 82, 30 92 H 54 C 56 82, 64 76, 66 66 C 70 50, 60 36, 42 36 Z"
            strokeWidth="1.6"
          />
          <path d="M 32 98 H 52" strokeWidth="1.5" />
          <path d="M 35 104 H 49" strokeWidth="1.5" />
          <path
            d="M 36 90 L 36 70 C 32 62, 42 58, 42 66 C 42 58, 52 62, 48 70 L 48 90"
            strokeWidth="1.2"
          />
          <path d="M 42 18 L 42 26" strokeWidth="1.5" />
          <path d="M 16 28 L 22 34" strokeWidth="1.5" />
          <path d="M 68 28 L 62 34" strokeWidth="1.5" />
          <path d="M 4 56 L 12 56" strokeWidth="1.5" />
          <path d="M 80 56 L 72 56" strokeWidth="1.5" />
        </g>

        {/* Bottom-Left / Inner-Left: Saturn Planet + Code Tag < / > */}
        <g transform="translate(185, 610)">
          <path
            d="M 52 20 C 72 18, 88 33, 86 54 C 84 74, 66 88, 46 86 C 26 84, 12 67, 14 46 C 16 28, 31 22, 52 20 Z"
            strokeWidth="1.6"
          />
          <path
            d="M 6 65 C -14 74, 18 78, 59 58 C 100 37, 118 22, 90 29"
            strokeWidth="1.6"
          />
          <g transform="translate(155, 32)">
            <path d="M 26 12 L 6 30 L 26 48" strokeWidth="1.7" />
            <path d="M 52 6 L 37 54" strokeWidth="1.6" />
            <path d="M 64 12 L 84 30 L 64 48" strokeWidth="1.7" />
          </g>
        </g>

        {/* Bottom-Center: Steaming Espresso Cup + Asterisk */}
        <g transform="translate(675, 635)">
          <path
            d="M 8 24 H 54 V 52 C 54 68, 42 74, 31 74 C 20 74, 8 68, 8 52 Z"
            strokeWidth="1.6"
          />
          <path d="M 54 30 C 68 30, 68 52, 54 52" strokeWidth="1.6" />
          <path d="M 0 76 Q 31 82 64 76" strokeWidth="1.5" />
          <path d="M 22 16 Q 18 8 24 2" strokeWidth="1.3" />
          <path d="M 34 14 Q 30 6 36 0" strokeWidth="1.3" />
          <path d="M 44 16 Q 40 8 46 2" strokeWidth="1.3" />

          <g transform="translate(95, 18)" strokeWidth="1.3">
            <path d="M 9 0 L 9 18" />
            <path d="M 0 9 L 18 9" />
            <path d="M 2.5 2.5 L 15.5 15.5" />
            <path d="M 15.5 2.5 L 2.5 15.5" />
          </g>
        </g>

        {/* Bottom-Right / Inner-Right: Cloud + Lightning + Spiral Squiggle */}
        <g transform="translate(1015, 595)">
          <path
            d="M 32 60 H 108 C 128 60, 136 38, 116 30 C 114 10, 84 6, 71 20 C 54 8, 26 15, 28 38 C 10 40, 12 60, 32 60 Z"
            strokeWidth="1.6"
          />
          <path d="M 73 70 L 56 92 L 73 92 L 60 116" strokeWidth="1.7" />
          <path
            d="M 178 48 C 191 38, 204 51, 195 62 C 184 73, 165 64, 170 46 C 176 25, 206 23, 213 48 C 220 72, 190 90, 165 75"
            strokeWidth="1.5"
          />
        </g>
      </svg>
    </div>
  );
}

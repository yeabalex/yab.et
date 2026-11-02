import { ImageResponse } from "next/og";

export const alt =
  "THE YAB.ET — Yeabsira A. | Full-Stack Software Engineer, AWS Cloud & AI/ML";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f3efe6",
          color: "#121211",
          padding: "56px 64px",
          fontFamily: "Georgia, serif",
          border: "16px solid #121211",
        }}
      >
        {/* Top Masthead */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "3px solid #121211",
            paddingBottom: "20px",
            fontSize: "20px",
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            fontFamily: "monospace",
          }}
        >
          <span style={{ fontWeight: 700 }}>THE YAB.ET</span>
          <span style={{ color: "#57534e" }}>ADDIS ABABA, ET</span>
          <span style={{ color: "#57534e" }}>MONOGRAPH EDITION</span>
        </div>

        {/* Center Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          <div
            style={{
              fontSize: "18px",
              letterSpacing: "0.24em",
              textTransform: "uppercase",
              color: "#57534e",
              fontFamily: "monospace",
              marginBottom: "8px",
            }}
          >
            FULL-STACK SOFTWARE ENGINEER · AWS CLOUD · AI/ML
          </div>
          <div
            style={{
              fontSize: "96px",
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: "-0.02em",
            }}
          >
            YEABSIRA A.
          </div>
          <div
            style={{
              fontSize: "68px",
              fontStyle: "italic",
              fontWeight: 400,
              lineHeight: 1.05,
              color: "#292524",
            }}
          >
            Systems &amp; Intelligence.
          </div>
        </div>

        {/* Bottom Ledger */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #121211",
            paddingTop: "20px",
            fontSize: "20px",
            color: "#44403c",
            fontFamily: "monospace",
          }}
        >
          <span>Next.js · NestJS · FastAPI · AWS · RAG &amp; LLM Systems</span>
          <span style={{ fontWeight: 700, color: "#121211" }}>yab.et ↗</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}


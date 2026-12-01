import { ImageResponse } from "next/og";

export const alt =
  "YAB.ET — Yeabsira A. | Full-Stack, AWS Cloud & AI/ML Software Engineer";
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
          backgroundColor: "#0B0A09",
          color: "#F2ECE1",
          padding: "64px 72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Top Meta */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: "18px",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            fontFamily: "monospace",
            color: "rgba(242, 236, 225, 0.45)",
          }}
        >
          <span style={{ color: "#F2ECE1" }}>YAB.ET</span>
          <span>ADDIS ABABA, ET</span>
          <span style={{ color: "#D97742" }}>SYSTEMS &amp; AI/ML</span>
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
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "rgba(242, 236, 225, 0.45)",
              fontFamily: "monospace",
              marginBottom: "8px",
            }}
          >
            YEABSIRA A. · SOFTWARE ENGINEER
          </div>
          <div
            style={{
              fontSize: "92px",
              fontWeight: 800,
              lineHeight: 0.94,
              letterSpacing: "-0.04em",
            }}
          >
            SHIPPING SCALABLE
          </div>
          <div
            style={{
              fontSize: "88px",
              fontFamily: "Georgia, serif",
              fontStyle: "italic",
              fontWeight: 400,
              lineHeight: 1.0,
              color: "#D97742",
            }}
          >
            systems &amp; production ai.
          </div>
        </div>

        {/* Bottom Ledger */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(242, 236, 225, 0.15)",
            paddingTop: "24px",
            fontSize: "18px",
            color: "rgba(242, 236, 225, 0.55)",
            fontFamily: "monospace",
          }}
        >
          <span>Next.js · NestJS · FastAPI · AWS · Terraform · RAG</span>
          <span style={{ color: "#F2ECE1" }}>yab.et ↗</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

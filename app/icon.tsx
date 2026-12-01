import { ImageResponse } from "next/og";

export const size = {
  width: 64,
  height: 64,
};
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#0B0A09",
          color: "#F2ECE1",
          fontFamily: "Georgia, serif",
          fontStyle: "italic",
          fontSize: "38px",
          fontWeight: 400,
        }}
      >
        y.
      </div>
    ),
    {
      ...size,
    }
  );
}

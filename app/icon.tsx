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
          backgroundColor: "#121211",
          color: "#f3efe6",
          fontFamily: "Georgia, serif",
          fontSize: "40px",
          fontWeight: 700,
          border: "3px solid #f3efe6",
        }}
      >
        Y.
      </div>
    ),
    {
      ...size,
    }
  );
}


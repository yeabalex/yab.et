import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "YAB.ET — Yeabsira A.",
    short_name: "YAB.ET",
    description:
      "Yeabsira A. (Yabsera) — Full-Stack Software Engineer specializing in scalable web & mobile architectures, AWS cloud infrastructure, and production AI/ML systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#0B0A09",
    theme_color: "#0B0A09",
    icons: [
      {
        src: "/icon",
        sizes: "64x64",
        type: "image/png",
      },
    ],
  };
}

import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "THE YAB.ET — Yeabsira A.",
    short_name: "YAB.ET",
    description:
      "Yeabsira A. (Yabsera) — Full-Stack Software Engineer specializing in scalable web & mobile architectures, AWS cloud infrastructure, and production AI/ML systems.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3efe6",
    theme_color: "#121211",
    icons: [
      {
        src: "/icon",
        sizes: "64x64",
        type: "image/png",
      },
    ],
  };
}


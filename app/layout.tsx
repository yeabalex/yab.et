import type { Metadata, Viewport } from "next";
import {
  Syne,
  Instrument_Serif,
  Space_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import "./globals.css";

const fontDisplay = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-display",
  display: "swap",
});

const fontSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: ["400"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const fontMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-mono",
  display: "swap",
});

const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B0A09",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yab.et"),
  applicationName: "yab.et",
  title: {
    default:
      "Yeabsira A. (Yabsera) — Full-Stack, Cloud & AI/ML Software Engineer | yab.et",
    template: "%s — yab.et",
  },
  description:
    "Yeabsira A. (Yabsera) — Full-Stack Software Engineer (yab.et) specializing in scalable web and mobile architectures (Next.js, NestJS, FastAPI, React Native), AWS cloud infrastructure, and production AI/ML & RAG systems.",
  keywords: [
    "yab.et",
    "yab",
    "Yeabsira A.",
    "Yeabsira",
    "Yeabsira Assefa",
    "Yabsera",
    "yeabalex",
    "Software Engineer Ethiopia",
    "Full-Stack Software Engineer",
    "AWS Cloud Engineer",
    "AI/ML Engineer",
    "Next.js Developer",
    "NestJS Backend Engineer",
    "FastAPI",
    "RAG Systems",
    "Zemene Tewahedo",
    "Calidar AI",
    "PAZA AI",
    "KSTM AI",
  ],
  authors: [{ name: "Yeabsira A.", url: "https://yab.et" }],
  creator: "Yeabsira A.",
  publisher: "Yeabsira A.",
  category: "technology",
  alternates: {
    canonical: "https://yab.et",
    languages: {
      "en-US": "https://yab.et",
      en: "https://yab.et",
      "x-default": "https://yab.et",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yab.et",
    siteName: "YAB.ET",
    title:
      "Yeabsira A. (Yabsera) — Full-Stack, Cloud & AI/ML Software Engineer",
    description:
      "Full-stack software engineer specializing in scalable web and mobile architectures, AWS cloud infrastructure, and production AI/ML systems.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "YAB.ET — Yeabsira A. | Full-Stack, AWS Cloud & AI/ML Engineer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Yeabsira A. (Yabsera) — Full-Stack, Cloud & AI/ML Software Engineer",
    description:
      "Full-stack software engineer specializing in scalable web and mobile architectures, AWS cloud infrastructure, and production AI/ML systems.",
    creator: "@yeab_a",
    images: ["/opengraph-image"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": "https://yab.et/#website",
      url: "https://yab.et",
      name: "YAB.ET — Yeabsira A.",
      description:
        "Engineering portfolio of Yeabsira A. (Yabsera), Full-Stack Software Engineer, AWS Cloud & AI/ML Engineer.",
      inLanguage: "en-US",
    },
    {
      "@type": "ProfilePage",
      "@id": "https://yab.et/#profilepage",
      url: "https://yab.et",
      name: "Yeabsira A. (Yabsera) — Software Engineer Portfolio",
      isPartOf: { "@id": "https://yab.et/#website" },
      mainEntity: { "@id": "https://yab.et/#person" },
    },
    {
      "@type": "Person",
      "@id": "https://yab.et/#person",
      name: "Yeabsira A.",
      alternateName: ["Yabsera", "yeabalex"],
      url: "https://yab.et",
      email: "mailto:yeabalex18@gmail.com",
      jobTitle: "Full-Stack Software Engineer — AWS Cloud & AI/ML",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Addis Ababa",
        addressCountry: "ET",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "HiLCoE School of Computer Science & Technology",
      },
      knowsAbout: [
        "Full-Stack Software Engineering",
        "Next.js",
        "React",
        "React Native",
        "TypeScript",
        "NestJS",
        "FastAPI",
        "Python",
        "PostgreSQL",
        "Neo4j",
        "Redis",
        "AWS Cloud Infrastructure",
        "Docker",
        "Terraform",
        "AI/ML Engineering",
        "Retrieval-Augmented Generation (RAG)",
        "LangChain",
      ],
      sameAs: [
        "https://github.com/yeabalex",
        "https://www.linkedin.com/in/yeabsiralex/",
        "https://x.com/yeab_a",
        "https://t.me/iamyeabsira",
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fontDisplay.variable} ${fontSerif.variable} ${fontMono.variable} ${fontSans.variable} dark`}
    >
      <body className="min-h-screen bg-[#0B0A09] text-[#F2ECE1] font-sans antialiased selection:bg-[#F2ECE1] selection:text-[#0B0A09] relative overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <div
          aria-hidden="true"
          className="film-grain pointer-events-none fixed inset-0 z-50 opacity-[0.04]"
        />
        {children}
      </body>
    </html>
  );
}

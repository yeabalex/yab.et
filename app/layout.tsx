import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const geistSans = localFont({
  src: "./fonts/geist-latin.woff2",
  variable: "--font-geist-sans",
});

const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f3efe6" },
    { media: "(prefers-color-scheme: dark)", color: "#0c0c0b" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://yab.et"),
  applicationName: "yab.et",
  title: {
    default:
      "Yeabsira A. (Yabsera) — Full-Stack, Cloud & AI/ML Software Engineer | yab.et",
    template: "%s | yab.et",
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
    "THE YAB.ET",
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
      "en": "https://yab.et",
      "x-default": "https://yab.et",
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yab.et",
    siteName: "THE YAB.ET",
    title:
      "Yeabsira A. (Yabsera) — Full-Stack, Cloud & AI/ML Software Engineer",
    description:
      "Full-stack software engineer specializing in scalable web and mobile architectures, AWS cloud infrastructure, and production AI/ML systems.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "THE YAB.ET — Yeabsira A. | Systems & Intelligence",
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
      name: "THE YAB.ET — Yeabsira A.",
      description:
        "Monograph and engineering portfolio of Yeabsira A. (Yabsera), Full-Stack Software Engineer, AWS Cloud & AI/ML Engineer.",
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
      email: "mailto:yeabalex12@gmail.com",
      jobTitle: "Full-Stack Software Engineer — AWS Cloud & AI/ML",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Addis Ababa",
        addressCountry: "ET",
      },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Addis Ababa Science and Technology University",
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
        "https://linkedin.com/in/yeabsira-a",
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&family=Courier+Prime:ital,wght@0,400;0,700;1,400&family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600;1,6..72,400&display=swap"
          rel="stylesheet"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full bg-[#f3efe6] text-[#121211] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}

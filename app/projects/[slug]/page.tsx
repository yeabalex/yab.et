import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PROJECTS, getProjectBySlug } from "../../data/projects";
import ProjectDetailClient from "./ProjectDetailClient";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const ogImage = project.screenshots?.[0]?.src ?? "/opengraph-image";

  return {
    title: `${project.title} — Architecture & Case Study`,
    description: project.architecture,
    keywords: [
      project.title,
      "Yeabsira A.",
      "Yabsera",
      "Software Architecture",
      "System Design",
      ...project.stack,
    ],
    alternates: {
      canonical: `https://yab.et/projects/${project.slug}`,
      languages: {
        "en-US": `https://yab.et/projects/${project.slug}`,
        "en": `https://yab.et/projects/${project.slug}`,
        "x-default": `https://yab.et/projects/${project.slug}`,
      },
    },
    openGraph: {
      title: `${project.title} — Yeabsira A. | THE YAB.ET`,
      description: project.architecture,
      url: `https://yab.et/projects/${project.slug}`,
      siteName: "THE YAB.ET",
      type: "article",
      images: [
        {
          url: ogImage,
          alt: `${project.title} — Architecture & System Design`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} — Yeabsira A.`,
      description: project.architecture,
      creator: "@yeab_a",
      images: [ogImage],
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.architecture,
    applicationCategory: "WebApplication",
    operatingSystem:
      project.screenshotLayout === "mobile" ? "iOS, Android" : "Web",
    url: project.liveUrl || `https://yab.et/projects/${project.slug}`,
    author: {
      "@type": "Person",
      name: "Yeabsira A.",
      alternateName: "Yabsera",
      url: "https://yab.et",
    },
    keywords: project.stack.join(", "),
    screenshot: project.screenshots?.map((s) => `https://yab.et${s.src}`) ?? [],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProjectDetailClient project={project} />
    </>
  );
}

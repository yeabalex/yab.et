export type ProjectScreenshot = {
  src: string;
  caption: string;
};

export type ProjectData = {
  slug: string;
  number: string;
  title: string;
  clientWork?: boolean;
  liveUrl?: string;
  stack: string[];
  architecture: string;
  screenshotLayout?: "desktop" | "mobile";
  screenshots?: ProjectScreenshot[];
};

export const PROJECTS: ProjectData[] = [
  {
    slug: "zemene-tewahedo",
    number: "01",
    title: "Zemene Tewahedo Marketplace",
    clientWork: true,
    liveUrl: "https://www.zemenetewahdo.com",
    stack: ["Next.js", "NestJS", "PostgreSQL", "Prisma", "Stripe", "AWS", "Terraform"],
    architecture:
      "Built with a Next.js App Router frontend and a modular NestJS + Prisma backend over PostgreSQL, deployed on AWS using Docker and Terraform. The system manages five user roles (Admin, Teacher, Parent, Student, and Child), uses QR mobile-handoff and OCR to verify teacher National IDs into private S3 buckets, hosts live Jitsi WebRTC classrooms with automated attendance logs, and handles package billing with Stripe 70/30 payout splits.",
    screenshots: [
      {
        src: "/projects/zemene-tewahedo/01-home.jpg",
        caption: "01 — Landing Page",
      },
      {
        src: "/projects/zemene-tewahedo/02-login.jpg",
        caption: "02 — Authentication",
      },
      {
        src: "/projects/zemene-tewahedo/03-teacher-onboarding.jpg",
        caption: "03 — Teacher Identity Verification (National ID / Passport)",
      },
      {
        src: "/projects/zemene-tewahedo/04-teacher-portal.jpg",
        caption: "04 — Teacher Portal & Notification Center",
      },
      {
        src: "/projects/zemene-tewahedo/05-booking-package.jpg",
        caption: "05 — Monthly Package Scheduling & Booking",
      },
    ],
  },
  {
    slug: "calidar-ai",
    number: "02",
    title: "Calidar AI — Nutrition & Fitness",
    clientWork: true,
    stack: ["React Native / iOS", "LiDAR", "Gemini 2.5", "RevenueCat", "HealthKit"],
    architecture:
      "An iOS application that captures 3D time-of-flight LiDAR depth meshes (with dual-camera stereo fallback) to measure physical meal volume in cubic centimeters before passing the spatial data and RGB frame to Google Gemini 2.5 for gram-weight and macronutrient estimation (~90% accuracy). It pairs the scanning pipeline with continuous Apple Watch / HealthKit workout sync, an adaptive 5-persona AI nutrition coach, and RevenueCat subscription gating.",
    screenshotLayout: "mobile",
    screenshots: [
      {
        src: "/projects/calidar-ai/01-welcome.jpg",
        caption: "01 — Onboarding & Auth",
      },
      {
        src: "/projects/calidar-ai/02-home.jpg",
        caption: "02 — Daily Target & Macro Tracker",
      },
      {
        src: "/projects/calidar-ai/03-meal-scan.jpg",
        caption: "03 — Scanned Meal Breakdown & Workouts",
      },
      {
        src: "/projects/calidar-ai/04-progress.jpg",
        caption: "04 — Weight Progress & Streak Tracking",
      },
      {
        src: "/projects/calidar-ai/05-nutrients-bmi.jpg",
        caption: "05 — Weekly Nutrients & BMI Analytics",
      },
    ],
  },
  {
    slug: "paza-ai",
    number: "03",
    title: "PAZA AI — Event & Ticketing Platform",
    liveUrl: "https://paza-bot.netlify.app/",
    stack: ["FastAPI", "React 19", "Whisper STT", "PostgreSQL", "Redis", "Chapa", "AWS"],
    architecture:
      "A three-part ecosystem combining an autonomous FastAPI ingestion backend, a React 19 Telegram Mini-App, and an Organizer Web Portal. Background workers scrape Telegram, TikTok, Instagram, and web sources with Redis deduplication, transcribe promotional video/audio reels via OpenAI Whisper STT, and extract structured event JSON across 22 bilingual categories using LLMs—powering personalized discovery feeds, Chapa ETB checkout, and cryptographic QR ticket passes.",
    screenshotLayout: "mobile",
    screenshots: [
      {
        src: "/projects/paza-ai/01-explore.jpg",
        caption: "01 — Explore Events Feed",
      },
      {
        src: "/projects/paza-ai/02-event-detail.jpg",
        caption: "02 — Event Details & Map",
      },
      {
        src: "/projects/paza-ai/03-confirm-rsvp.jpg",
        caption: "03 — Instant RSVP Flow",
      },
      {
        src: "/projects/paza-ai/04-attendees.jpg",
        caption: "04 — Social Attendees",
      },
      {
        src: "/projects/paza-ai/05-invite-artwork.jpg",
        caption: "05 — Shareable Invite Card",
      },
    ],
  },
  {
    slug: "kstm-ai",
    number: "04",
    title: "KSTM AI — Custom RAG SaaS",
    liveUrl: "https://kstm-ai.vercel.app/",
    stack: ["Next.js", "NestJS", "FastAPI", "LangChain", "Neo4j", "Redis", "Stripe"],
    architecture:
      "A three-service polyglot monorepo consisting of a Next.js studio, a NestJS + Prisma API gateway (handling JWT auth, credit metering, and Stripe webhooks), and a Python FastAPI RAG microservice. The ingestion pipeline parses PDFs, CSVs, JSON, and JS-rendered URLs (via headless Chrome + BeautifulSoup) with MD5 caching, embeds chunks into isolated per-bot Neo4j vector indexes (`text-embedding-004`), and synthesizes multi-turn responses with Redis chat memory and Gemini 2.0.",
    screenshots: [
      {
        src: "/projects/kstm-ai/01-landing.png",
        caption: "01 — Landing Page & Pipeline Overview",
      },
      {
        src: "/projects/kstm-ai/02-assistants-workspace.png",
        caption: "02 — Studio Workspace & Deployed RAG Assistants",
      },
      {
        src: "/projects/kstm-ai/03-configure-assistant.png",
        caption: "03 — Assistant Configuration, Knowledge Base Sources & Model Tuning",
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

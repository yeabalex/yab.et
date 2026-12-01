export type ProjectScreenshot = {
  src: string;
  caption: string;
};

export type ProjectCategory = "Full-Stack" | "AI / ML" | "Cloud / AWS" | "Mobile";

export type ProjectData = {
  slug: string;
  number: string;
  title: string;
  role: string;
  year: string;
  summary: string;
  categories: ProjectCategory[];
  clientWork?: boolean;
  liveUrl?: string;
  stack: string[];
  architecture: string;
  screenshotLayout?: "desktop" | "mobile";
  screenshots?: ProjectScreenshot[];
};

export const DEVELOPER = {
  brand: "yab.et",
  name: "Yeabsira A.",
  handle: "@yeabalex",
  title: "Full-Stack, Cloud & AI/ML Software Engineer",
  location: "Addis Ababa, ET",
  email: "yeabalex18@gmail.com",
  resumeUrl: "/yeabsira-resume.pdf",
  socials: [
    { name: "GitHub", url: "https://github.com/yeabalex" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/yeabsiralex/" },
    { name: "X", url: "https://x.com/yeab_a" },
    { name: "Resume", url: "/yeabsira-resume.pdf" },
  ],
};

export const PROJECTS: ProjectData[] = [
  {
    slug: "zemene-tewahedo",
    number: "01",
    title: "Zemene Tewahedo Marketplace",
    role: "Full-Stack & AWS",
    year: "2026",
    clientWork: true,
    liveUrl: "https://www.zemenetewahdo.com",
    categories: ["Full-Stack", "Cloud / AWS"],
    summary:
      "Online tutoring marketplace across 5 user roles with live Jitsi classrooms, OCR QR onboarding, and Stripe 70/30 payout splits on AWS.",
    stack: [
      "Next.js",
      "NestJS",
      "PostgreSQL",
      "Prisma",
      "Stripe",
      "AWS",
      "Terraform",
    ],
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
    role: "iOS & AI Backend",
    year: "2026",
    clientWork: true,
    categories: ["Mobile", "AI / ML"],
    summary:
      "iOS app combining 3D LiDAR depth sensing (~90% accuracy) and Gemini 2.5 to estimate meal portions, macros, and HealthKit fitness sync.",
    stack: [
      "React Native / iOS",
      "LiDAR",
      "Gemini 2.5",
      "RevenueCat",
      "HealthKit",
    ],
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
    role: "AI & Cloud",
    year: "2025",
    liveUrl: "https://paza-bot.netlify.app/",
    categories: ["AI / ML", "Full-Stack", "Cloud / AWS", "Mobile"],
    summary:
      "Event discovery and cryptographic QR ticketing platform powered by autonomous Whisper STT + LLM social ingestion workers on AWS.",
    stack: [
      "FastAPI",
      "React 19",
      "Whisper STT",
      "PostgreSQL",
      "Redis",
      "Chapa",
      "AWS",
    ],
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
    role: "AI & RAG Architecture",
    year: "2025",
    liveUrl: "https://kstm-ai.vercel.app/",
    categories: ["AI / ML", "Full-Stack"],
    summary:
      "Polyglot SaaS enabling users to spin up custom RAG assistants from PDFs, CSVs, JSON, and JS-rendered URLs backed by Neo4j vectors.",
    stack: [
      "Next.js",
      "NestJS",
      "FastAPI",
      "LangChain",
      "Neo4j",
      "Redis",
      "Stripe",
    ],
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
        caption:
          "03 — Assistant Configuration, Knowledge Base Sources & Model Tuning",
      },
    ],
  },
];

export const EXPERIENCE = [
  {
    period: "Mar 2026 — Present",
    role: "Freelance Full-Stack Developer",
    org: "Self-Employed",
    location: "Remote (US)",
    notes:
      "Delivering custom web and mobile applications for private clients from initial system design to AWS production deployment.",
  },
  {
    period: "Aug 2025 — Jan 2026",
    role: "AI/ML Engineer & Research Intern",
    org: "iCog Labs",
    location: "Addis Ababa, Ethiopia",
    notes:
      "Developed and deployed YOLO object detection, CNNs, RNNs, and RAG pipelines into production full-stack FastAPI and React applications.",
  },
  {
    period: "Apr 2025 — Jul 2025",
    role: "SWE Intern",
    org: "Crossroads Tech Solutions",
    location: "Addis Ababa, Ethiopia",
    notes:
      "Optimized backend systems for a high-traffic marketplace (improving API response times by 35%) and integrated Santim Pay payment gateways.",
  },
];

export const EDUCATION = {
  degree: "B.Sc. in Software Engineering",
  school: "HiLCoE School of Computer Science & Technology",
};

export const CERTIFICATIONS = [
  {
    title: "AWS Certified Cloud Practitioner",
    url: "https://www.credly.com/badges/ab91685e-9207-4256-bbb8-a768cd163081/public_url",
  },
  {
    title: "Advanced Learning Algorithms — DeepLearning.AI",
    url: "https://coursera.org/share/54fe6a002f2a244446684fdff02abc06",
  },
];

export const STACK_GROUPS = [
  {
    label: "frontend & mobile",
    items: ["Next.js", "React 19", "React Native", "TypeScript", "Tailwind CSS"],
  },
  {
    label: "backend & data",
    items: ["NestJS", "FastAPI", "Python", "PostgreSQL", "Prisma", "Neo4j", "Redis"],
  },
  {
    label: "cloud & ai/ml",
    items: ["AWS", "Terraform", "Docker", "LangChain", "RAG", "Gemini", "YOLO"],
  },
];

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}

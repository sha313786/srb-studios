export type ProjectCategory =
  | "Engineering & Corporate"
  | "Fintech & SaaS"
  | "Web Applications"
  | "Automation & Bots";

export interface Project {
  id: string;
  slug: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  category: ProjectCategory;
  typeLabel: string;
  isOurProduct?: boolean;
  year: string;
  sector: string;
  scope: string;
  clientName: string;
  location: string;
  whatWeDid: string[];
  builtWith: string[];
  challenge: string;
  approach: string;
  outcome: string;
  whatShipped: string[];
  description: string;
  tags: string[];
  image: string;
  gallery?: string[];
  demoUrl: string;
  externalUrl?: string;
  metrics: { label: string; value: string; detail?: string }[];
  executiveQuote?: {
    quote: string;
    author: string;
    role?: string;
  };
  featured: boolean;
  spanFull?: boolean;
}

export const projects: Project[] = [
  {
    id: "alhashimi",
    slug: "al-hashimi-llc",
    number: "01",
    title: "Al Hashimi LLC",
    tagline: "Corporate engineering portal for Dubai's DEWA Golden Category contractor",
    summary:
      "Authority web platform with a DEWA connected load & substation estimator, searchable 80+ consultant directory, and direct RFQ tender routing.",
    category: "Engineering & Corporate",
    typeLabel: "ENGINEERING PORTAL",
    year: "2026",
    sector: "MEP & Electrical Contracting",
    scope: "Corporate Portal & Estimator Tool",
    clientName: "Al Hashimi Electromechanical Contracting LLC",
    location: "Dubai, United Arab Emirates (Est. 1988)",
    whatWeDid: [
      "Information Architecture",
      "UI/UX Design",
      "Interactive Estimator",
      "Performance Engineering",
    ],
    builtWith: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "DEWA Circular 16/2017 Logic",
      "Static Edge Build",
    ],
    challenge:
      "Al Hashimi LLC needed a digital platform that matched its decades-long standing as a DEWA Golden Category 1st Place contractor in Dubai. Their previous web presence lacked interactive engineering utilities and made it difficult for developers and consultants to quickly verify approved partners or initiate substation RFQs.",
    approach:
      "We structured the portal around real engineering workflows instead of generic corporate brochures. We built an interactive DEWA connected load and substation estimator compliant with DEWA Circular 16/2017 rules, paired with a fast, filterable directory of 80+ approved MEP consultants and a direct tender RFQ intake path.",
    outcome:
      "Developers and consultants can now run preliminary load checks, verify approved firms in seconds, and submit structured RFQs directly from desktop or mobile—served statically from the global edge for near-instant load times across UAE and GCC networks.",
    whatShipped: [
      "Interactive DEWA connected load & substation estimator",
      "Searchable 80+ approved consultant directory",
      "Structured tender & RFQ inquiry pipeline",
      "Responsive, edge-optimized corporate website",
    ],
    description:
      "Corporate digital portal engineered for Dubai's DEWA Golden Category 1st Place MEP contractor (Est. 1988). Combines interactive substation capacity calculation, consultant indexing, and streamlined tender routing.",
    tags: ["DEWA 1st Place", "Connected Load Estimator", "80+ Directory", "RFQ Pipeline"],
    image: "/assets/images/alhashimi-poster.png",
    demoUrl: "https://alhashimillc.com/",
    externalUrl: "https://alhashimillc.com/",
    metrics: [
      { label: "DEWA Standing", value: "1st Place", detail: "Golden Category" },
      { label: "Directory", value: "80+ Firms", detail: "Searchable Index" },
      { label: "Established", value: "1988", detail: "Dubai, UAE" },
    ],
    featured: true,
    spanFull: true,
  },
  {
    id: "kachoras",
    slug: "kachoras",
    number: "02",
    title: "kachoras.com",
    tagline: "Digital brand platform for Dubai Municipality G+1 approved contractor",
    summary:
      "Clean architectural showcase for Kachoras Electromechanical Contracting LLC highlighting villa MEP capabilities, licensing, and direct bidding.",
    category: "Engineering & Corporate",
    typeLabel: "WEBSITE",
    year: "2026",
    sector: "Civil & MEP Contracting",
    scope: "Brand Website & RFQ Routing",
    clientName: "Kachoras Electromechanical Contracting LLC",
    location: "Dubai, United Arab Emirates (Est. 2006)",
    whatWeDid: [
      "Web Architecture",
      "Visual Identity System",
      "Responsive Layout",
      "Direct WhatsApp Routing",
    ],
    builtWith: [
      "React / Next.js",
      "Tailwind CSS",
      "Vercel Edge CDN",
      "SEO Structured Metadata",
    ],
    challenge:
      "With nearly two decades of villa and electromechanical contracting experience under Dubai Municipality G+1 License #578964, Kachoras needed a credible, modern website that clearly presents licensing credentials, technical capabilities, and completed work to property owners and project consultants.",
    approach:
      "We stripped away cluttered template sections and designed a crisp, high-contrast editorial layout that foregrounds license credentials, MEP and civil service lines, and project photography. Every page flows directly toward fast RFQ and WhatsApp consultation actions on mobile and desktop.",
    outcome:
      "A sharp, fast-loading corporate presence that reinforces municipal compliance and makes it effortless for prospective clients to review capabilities and reach the contracting team directly.",
    whatShipped: [
      "High-contrast editorial contracting website",
      "Dubai Municipality G+1 license & capability showcase",
      "Mobile-first villa & MEP services catalog",
      "Direct WhatsApp & tender RFQ contact flow",
    ],
    description:
      "Official digital presence for Kachoras Electromechanical Contracting LLC (Dubai Municipality G+1 License #578964, Est. 2006). Designed for instant credibility, clean capability discovery, and direct tender inquiries.",
    tags: ["Dubai G+1 #578964", "MEP & Civil", "Corporate Site", "Vercel Edge"],
    image: "/assets/images/kachoras-poster.jpg",
    demoUrl: "https://www.kachoras.com/",
    externalUrl: "https://www.kachoras.com/",
    metrics: [
      { label: "DM Licensing", value: "G+1", detail: "License #578964" },
      { label: "Established", value: "2006", detail: "Dubai, UAE" },
      { label: "Deployment", value: "Edge CDN", detail: "Global Fast Load" },
    ],
    featured: true,
  },
  {
    id: "denbooks",
    slug: "denbooks",
    number: "03",
    title: "DenBooks",
    tagline: "Cloud operating suite & POS engineered for Citizen Service Centers",
    summary:
      "Multi-wallet ledger, thermal ESC/POS receipt printing, cash drawer reconciliation, and WhatsApp khata billing reminders in one fast web suite.",
    category: "Fintech & SaaS",
    typeLabel: "SAAS PLATFORM · OUR PRODUCT",
    isOurProduct: true,
    year: "2026",
    sector: "Fintech & Retail Operations",
    scope: "Full-Stack SaaS & POS Engine",
    clientName: "SRB Studio / DenBooks",
    location: "India",
    whatWeDid: [
      "Product Architecture",
      "UI/UX Design",
      "POS & Ledger Engineering",
      "WhatsApp API Integration",
    ],
    builtWith: [
      "Next.js",
      "TypeScript",
      "Cloud Ledger Schema",
      "ESC/POS Thermal Printing",
      "WhatsApp Cloud API",
    ],
    challenge:
      "Citizen Service Centers (CSCs) and cyber cafés handle hundreds of daily transactions mixing service fees with pass-through government charges. Using spreadsheets or generic billing apps led to mixed wallets, cash drawer discrepancies, and missed credit follow-ups.",
    approach:
      "We engineered a dedicated cloud operating suite tailored specifically for CSC workflows—separating pass-through government fees from net revenue in every entry, integrating one-click thermal ESC/POS receipts, tracking daily cash drawer variance, and automating customer WhatsApp khata reminders.",
    outcome:
      "Operators get a single, keyboard-friendly workspace for billing, reconciliation, and customer follow-up with strict separation between agency revenue and pass-through funds.",
    whatShipped: [
      "Multi-wallet ledger with pass-through fee isolation",
      "ESC/POS thermal receipt printing workflow",
      "End-of-day cash drawer balance reconciliation",
      "Automated WhatsApp khata billing reminders",
    ],
    description:
      "Mission-critical financial ERP and cloud POS suite built for CSCs, cyber cafés, and citizen service points to replace manual ledgers with clean, auditable daily workflows.",
    tags: ["Next.js", "Cloud Ledger", "Thermal POS", "WhatsApp API"],
    image: "/assets/images/denbooks-poster.png",
    demoUrl: "https://denbooks.in",
    externalUrl: "https://denbooks.in",
    metrics: [
      { label: "Architecture", value: "Multi-Wallet", detail: "Pass-Through Safe" },
      { label: "Receipts", value: "ESC/POS", detail: "Thermal Ready" },
      { label: "Reminders", value: "WhatsApp", detail: "Automated Khata" },
    ],
    featured: true,
  },
  {
    id: "nexus",
    slug: "srb-nexus",
    number: "04",
    title: "SRB NEXUS",
    tagline: "All-in-one Discord automation, moderation & web dashboard",
    summary:
      "Fastify microservice engine, Discord.js v14 bot with 37 slash commands, invite analytics, anti-raid protection, and ticket transcripts.",
    category: "Automation & Bots",
    typeLabel: "AUTOMATION · OUR PRODUCT",
    isOurProduct: true,
    year: "2026",
    sector: "Community Infrastructure",
    scope: "Bot Engine & Web Dashboard",
    clientName: "SRB Studio Autonomous Lab",
    location: "Global Distributed",
    whatWeDid: [
      "Bot Architecture",
      "REST API Microservices",
      "Database Schema",
      "Web Dashboard UI",
    ],
    builtWith: [
      "Discord.js v14",
      "Fastify REST",
      "PostgreSQL",
      "@napi-rs/canvas",
      "TypeScript",
    ],
    challenge:
      "Growing Discord communities often juggle five separate bots for invites, anti-raid checks, welcome graphics, and support tickets—leading to conflicting permissions, inconsistent logs, and slow response during raids.",
    approach:
      "We consolidated core community infrastructure into one modular platform backed by Fastify REST microservices and indexed PostgreSQL. Dynamic welcome banners are rendered on the fly with `@napi-rs/canvas`, and support tickets automatically archive readable HTML transcripts.",
    outcome:
      "A unified moderation and automation stack with 37 production slash commands, real-time invite attribution with auto-roles, and centralized web-based control.",
    whatShipped: [
      "37 production-ready Discord.js v14 slash commands",
      "Real-time invite analytics & auto-role rules",
      "Dynamic canvas welcome card generator",
      "Ticket support desk with archived HTML transcripts",
    ],
    description:
      "Scalable community automation platform and web dashboard powered by Discord.js v14, Fastify REST microservices, and PostgreSQL.",
    tags: ["Discord.js v14", "Fastify REST", "PostgreSQL", "37 Commands"],
    image: "/assets/images/nexus-poster.png",
    demoUrl: "https://srb-nexus-ycjs.onrender.com/",
    externalUrl: "https://srb-nexus-ycjs.onrender.com/",
    metrics: [
      { label: "Commands", value: "37 Ready", detail: "Slash Commands" },
      { label: "Backend", value: "Fastify", detail: "PostgreSQL Indexed" },
      { label: "Graphics", value: "Canvas", detail: "Dynamic Banners" },
    ],
    featured: false,
  },
  {
    id: "digitalden",
    slug: "digital-den",
    number: "05",
    title: "Digital Den",
    tagline: "Citizen document solutions hub & 3-step booking engine",
    summary:
      "Streamlined service portal with a 3-step reservation funnel, live request status tracking, and mobile-first support routing.",
    category: "Web Applications",
    typeLabel: "WEB APPLICATION",
    year: "2026",
    sector: "Citizen Digital Services",
    scope: "Booking Portal & Status Tracker",
    clientName: "Digital Den Services Hub",
    location: "Kerala, India",
    whatWeDid: [
      "User Flow Design",
      "Booking Funnel Build",
      "Status Tracking View",
      "Mobile Optimization",
    ],
    builtWith: [
      "Next.js",
      "Vercel Edge",
      "Status Lookup Route",
      "Tailwind CSS",
    ],
    challenge:
      "Local document and online registration services often rely on long phone calls and confusing multi-page forms, leaving customers unsure about required documents or the status of submitted applications.",
    approach:
      "We redesigned the journey around a clean 3-step booking flow—pick service, confirm documents, submit request—paired with a dedicated `/request-status` tracking view so customers can check progress anytime from their phone.",
    outcome:
      "A clear, lightweight portal hosted on Vercel Edge that guides citizens from service selection to confirmation in seconds and reduces repetitive status-check calls.",
    whatShipped: [
      "3-step guided service reservation funnel",
      "Dedicated live request status tracker route",
      "Mobile-first document checklist presentation",
      "Automated client support routing",
    ],
    description:
      "Modern digital services portal facilitating citizen document processing and online registrations with live status lookup.",
    tags: ["Next.js", "Vercel Edge", "Status Tracking", "3-Step Funnel"],
    image: "/assets/images/digital-den-logo-clean.jpg",
    demoUrl: "https://digitalden.denbooks.in",
    externalUrl: "https://digitalden.denbooks.in",
    metrics: [
      { label: "Flow", value: "3 Steps", detail: "Guided Booking" },
      { label: "Tracking", value: "Live Route", detail: "/request-status" },
      { label: "Hosting", value: "Vercel Edge", detail: "Mobile First" },
    ],
    featured: false,
  },
];

export const projectCategories = [
  "ALL",
  "Engineering & Corporate",
  "Fintech & SaaS",
  "Web Applications",
  "Automation & Bots",
] as const;

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getNextProject(slug: string): Project {
  const idx = projects.findIndex((p) => p.slug === slug);
  if (idx === -1) return projects[0];
  return projects[(idx + 1) % projects.length];
}
